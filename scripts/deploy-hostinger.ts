import { loadEnv } from 'vite';
import { spawn } from 'node:child_process';
const config = loadEnv('production', process.cwd(), 'HOSTINGER_');
const site = loadEnv('production', process.cwd(), 'SITE_URL');
for (const key of ['HOSTINGER_FTP_HOST','HOSTINGER_FTP_USER','HOSTINGER_FTP_PASSWORD']) {
  if (!config[key]) throw new Error(`Missing ${key}`);
}
const child = spawn('python', ['scripts/deploy-hostinger.py'], { env: {...process.env, ...config, ...site}, stdio: 'inherit' });
child.on('exit', code => process.exit(code ?? 1));
