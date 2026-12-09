"""Upload production dist only; preserve existing remote files and back up pages."""
import ftplib, os, pathlib, datetime, ssl, time
from urllib.parse import urlparse

root = pathlib.Path(__file__).resolve().parent.parent
dist = root / 'dist'
backup = root / 'artifacts' / ('hostinger-backup-' + datetime.datetime.now().strftime('%Y%m%d-%H%M%S'))
def connect():
    ftp = ftplib.FTP_TLS(context=ssl.create_default_context(), timeout=180)
    ftp.connect(os.environ['HOSTINGER_FTP_HOST'], int(os.environ.get('HOSTINGER_FTP_PORT', '21')))
    # Hostinger IP endpoints present their provider certificate for hstgr.io.
    # Authenticate that provider identity with the normal CA and hostname checks.
    if os.environ['HOSTINGER_FTP_HOST'] == '46.202.156.193':
        ftp.host = 'hstgr.io'
    ftp.login(os.environ['HOSTINGER_FTP_USER'], os.environ['HOSTINGER_FTP_PASSWORD'])
    ftp.prot_p()
    try:
        ftp.cwd(os.environ.get('HOSTINGER_REMOTE_DIR', '/public_html'))
    except ftplib.error_perm:
        ftp.cwd('/domains/' + urlparse(os.environ['SITE_URL']).hostname + '/public_html')
    return ftp, ftp.pwd()

# Gentle mode: pause between uploads so Hostinger's firewall does not block the IP.
UPLOAD_DELAY = float(os.environ.get('HOSTINGER_UPLOAD_DELAY', '1.0'))
CHECK_DELAY = float(os.environ.get('HOSTINGER_CHECK_DELAY', '0.5'))
def connect_with_backoff():
    for wait in (0, 60, 120, 180):
        if wait:
            print(f'Connection failed; waiting {wait}s before retry', flush=True)
            time.sleep(wait)
        try:
            return connect()
        except (OSError, EOFError, ftplib.error_temp) as error:
            last = error
    raise last
ftp, base = connect_with_backoff()
files = sorted((p for p in dist.rglob('*') if p.is_file()), key=lambda p: (p.suffix == '.html', p.name == '.htaccess'))
uploaded = skipped = 0
def upload_file(path):
    global uploaded, skipped
    relative = path.relative_to(dist)
    ftp.cwd(base)
    for part in relative.parts[:-1]:
        try:
            ftp.cwd(part)
        except ftplib.error_perm:
            ftp.mkd(part)
            ftp.cwd(part)
    name = path.name
    if path.suffix == '.html' or name == '.htaccess':
        target = backup / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        try:
            with target.open('wb') as stream:
                ftp.retrbinary('RETR ' + name, stream.write)
        except ftplib.error_perm:
            target.unlink(missing_ok=True)
    else:
        try:
            ftp.voidcmd('TYPE I')
            if ftp.size(name) == path.stat().st_size:
                skipped += 1
                time.sleep(CHECK_DELAY)
                return
        except ftplib.error_perm:
            pass
    temporary = name + '.uploading'
    with path.open('rb') as stream:
        ftp.storbinary('STOR ' + temporary, stream, blocksize=262144)
    ftp.rename(temporary, name)
    uploaded += 1
    time.sleep(UPLOAD_DELAY)
    if uploaded % 25 == 0:
        print(f'Uploaded {uploaded} files', flush=True)
for index, path in enumerate(files):
    for attempt in range(4):
        try:
            upload_file(path)
            break
        except (EOFError, OSError, ftplib.error_temp):
            try: ftp.close()
            except Exception: pass
            if attempt == 3: raise
            print(f'Reconnecting; retrying {path.relative_to(dist)}', flush=True)
            time.sleep(60 * (attempt + 1))
            ftp, base = connect_with_backoff()
    if (index + 1) % 60 == 0:
        print(f'Checked {index + 1}/{len(files)} files', flush=True)
ftp.quit()
print(f'Deployed: {uploaded} uploaded, {skipped} unchanged. Page backup: {backup}', flush=True)
