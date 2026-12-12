"""Turn every prerendered page in dist/ into one self-contained HTML file.

CSS, fonts and images are embedded as data URIs, so each file opens on its own
(double-click, email, design tools) without a server. The JS bundle is left out:
pages are prerendered, so all content is already in the HTML.

Usage: npm run build && python3 scripts/export-standalone.py [--gpt]
Output: export/html/<lang>-<page>.html, or with --gpt only the German pages
that need generated photos, every slot labelled, in export/gpt-de/
"""
import base64
import mimetypes
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
OUT = ROOT / "export" / "html"

mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("font/woff", ".woff")

_cache: dict[str, str] = {}


def data_uri(url_path: str) -> str | None:
    if url_path in _cache:
        return _cache[url_path]
    f = DIST / url_path.lstrip("/").split("?")[0].split("#")[0]
    if not f.is_file():
        return None
    mime = mimetypes.guess_type(f.name)[0] or "application/octet-stream"
    uri = f"data:{mime};base64,{base64.b64encode(f.read_bytes()).decode()}"
    _cache[url_path] = uri
    return uri


def page_name(route: str) -> str:
    """'/en/blog/matcha-heidenheim/' -> 'en-blog-matcha-heidenheim.html'."""
    parts = [p for p in route.strip("/").split("/") if p]
    if not parts or parts[0] not in ("en", "vi"):
        parts = ["de", *parts]
    if len(parts) == 1:
        parts.append("home")
    return "-".join(parts) + ".html"


def pick_candidate(srcset: str, sizes: str) -> str:
    """Pick one srcset entry: ~1200w for full-width images, ~800w otherwise."""
    cands = []
    for item in srcset.split(","):
        bits = item.strip().split()
        if len(bits) == 2 and bits[1].endswith("w"):
            cands.append((int(bits[1][:-1]), bits[0]))
    if not cands:
        return srcset.strip().split()[0]
    target = 1200 if sizes.strip() in ("", "100vw") else 800
    cands.sort()
    best = cands[0]
    for w, url in cands:
        if w <= target:
            best = (w, url)
    return best[1]


def inline_css(css: str) -> str:
    # Keep woff2 only: every current browser reads it, and it halves the size.
    css = re.sub(r",\s*url\([^)]*\.woff\)\s*format\([\"']woff[\"']\)", "", css)

    def repl(m: re.Match) -> str:
        uri = data_uri(m.group(1).strip("'\""))
        return f"url({uri})" if uri else m.group(0)

    return re.sub(r"url\(([^)]+)\)", repl, css)


STANDALONE_JS = """
(function(){
  var t=document.querySelector('.menu-toggle'), d=document.getElementById('drawer');
  function setDrawer(open){ if(!d||!t) return; d.classList.toggle('is-open',open);
    if(open) d.removeAttribute('inert'); else d.setAttribute('inert','');
    t.setAttribute('aria-expanded',open); }
  if(t) t.addEventListener('click',function(){ setDrawer(!d.classList.contains('is-open')); });
  if(d) d.addEventListener('click',function(e){ if(e.target.classList.contains('drawer__backdrop')||e.target.closest('a')) setDrawer(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') setDrawer(false); });
  document.querySelectorAll('.faq-q').forEach(function(b){
    b.addEventListener('click',function(){
      var p=document.getElementById(b.getAttribute('aria-controls')), open=b.getAttribute('aria-expanded')!=='true';
      b.setAttribute('aria-expanded',open);
      if(!p) return;
      if(open){ p.removeAttribute('inert'); p.style.height='auto'; p.style.opacity='1'; }
      else { p.setAttribute('inert',''); p.style.height='0px'; p.style.opacity='0'; }
    });
  });
})();
"""

# --gpt: label every photo slot with its file name and frame ratio, so the page
# can be handed to an image model and the results saved under the right names.
LABEL_JS = r"""
(function(){
  var KEEP=/^(IMG_\d+|monocha-schloss-arkaden|visit-map|menu-foto-)/, SKIP=/^brand-/;
  var RATIOS=[[16,9],[4,3],[3,2],[1,1],[4,5],[3,4],[2,3],[12,7],[9,16]];
  function ratio(w,h){ var r=w/h, best=RATIOS[0];
    RATIOS.forEach(function(x){ if(Math.abs(x[0]/x[1]-r)<Math.abs(best[0]/best[1]-r)) best=x; });
    return best[0]+':'+best[1]; }
  // Full-bleed hero and blog covers change shape with the window: use the brief's 16:9.
  var WIDE=/^(page-|blog-)/;
  var PX={'16:9':'2400×1350','4:3':'1600×1200','3:2':'1800×1200','1:1':'1600×1600','4:5':'1280×1600','3:4':'1200×1600','2:3':'1200×1800','12:7':'1200×700','9:16':'1350×2400'};
  function label(){
    document.querySelectorAll('.gpt-label').forEach(function(l){ l.remove(); });
    document.querySelectorAll('img[data-file]').forEach(function(img){
      var f=img.dataset.file; if(SKIP.test(f)) return;
      var box=img.parentElement, w=img.clientWidth, h=img.clientHeight; if(!w||!h) return;
      if(getComputedStyle(box).position==='static') box.style.position='relative';
      var keep=KEEP.test(f), l=document.createElement('div');
      l.className='gpt-label';
      var r=WIDE.test(f)?'16:9':ratio(w,h);
      var top=img.getBoundingClientRect().top+scrollY<90?96:8;
      l.textContent=f+' · '+r+(keep?' · ảnh thật, giữ':' · '+PX[r]+' px');
      l.style.cssText='position:absolute;left:8px;top:'+top+'px;z-index:5;padding:4px 8px;border-radius:6px;font:600 12px/1.3 ui-monospace,Menlo,monospace;letter-spacing:0;text-transform:none;color:#fff;background:'+(keep?'rgba(40,40,40,.75)':'rgba(176,32,120,.9)')+';pointer-events:none;max-width:calc(100% - 16px);word-break:break-all';
      box.appendChild(l);
    });
  }
  window.addEventListener('load',label); window.addEventListener('resize',label);
})();
"""

GPT_ROUTES = ["/bubble-tea/", "/matcha/", "/kaffee/", "/sushi/", "/banh-mi/", "/ueber-monocha/", "/blog/"]

IMG_TAG = re.compile(r"<img\b[^>]*>", re.I)
ATTR = lambda name: re.compile(rf'\s{name}="([^"]*)"', re.I)


def fix_img(tag: str) -> str:
    srcset = ATTR("srcset").search(tag)
    sizes = ATTR("sizes").search(tag)
    src = ATTR("src").search(tag)
    url = pick_candidate(srcset.group(1), sizes.group(1) if sizes else "") if srcset else (src.group(1) if src else None)
    tag = ATTR("srcset").sub("", tag)
    tag = ATTR("sizes").sub("", tag)
    tag = ATTR("loading").sub("", tag)
    if src:
        name = src.group(1).rsplit("/", 1)[-1]
        tag = tag.replace("<img", f'<img data-file="{name}"', 1)
    uri = data_uri(url) if url else None
    if uri is None and src:
        uri = data_uri(src.group(1))
    if uri:
        if src:
            tag = ATTR("src").sub(f' src="{uri}"', tag, count=1)
        else:
            tag = tag.replace("<img", f'<img src="{uri}"', 1)
    return tag


def convert(html: str, routes: set[str], gpt: bool = False) -> str:
    # Stylesheet -> inline <style>
    def css_repl(m: re.Match) -> str:
        f = DIST / m.group(1).lstrip("/")
        return f"<style>{inline_css(f.read_text())}</style>"

    html = re.sub(r'<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>', css_repl, html)
    # Drop JS bundle, image preloads and extra icon links; inline one favicon.
    html = re.sub(r"<script\b[^>]*\bsrc=\"[^\"]*\"[^>]*>\s*</script>", "", html)
    html = re.sub(r'<link rel="modulepreload"[^>]*>', "", html)
    html = re.sub(r'<link rel="preload"[^>]*>', "", html)
    html = re.sub(r'<link rel="(icon|apple-touch-icon)"[^>]*>', "", html)
    fav = data_uri("/favicon.png")
    if fav:
        html = html.replace("</head>", f'<link rel="icon" type="image/png" href="{fav}"/></head>', 1)

    html = IMG_TAG.sub(lambda m: fix_img(m.group(0)), html)

    # Without the React bundle: show every product (no "show all" button) and
    # keep the menu drawer and FAQ working with a few lines of plain JS.
    html = html.replace(" is-collapsed", "")
    html = re.sub(r'<div class="grid-actions"><button class="btn btn--line" type="button" aria-expanded="false">[^<]*</button></div>', "", html)
    html = html.replace("</body>", f"<script>{STANDALONE_JS}</script></body>", 1)
    if gpt:
        html = html.replace("</body>", f"<script>{LABEL_JS}</script></body>", 1)

    # Any remaining root-relative image refs (e.g. inline style backgrounds, og tags excluded)
    def bg_repl(m: re.Match) -> str:
        uri = data_uri(m.group(2))
        return f"{m.group(1)}{uri}{m.group(3)}" if uri else m.group(0)

    html = re.sub(r"(url\((?:&quot;|['\"])?)(/[^)'\"&]+\.(?:jpg|jpeg|png|webp|svg))((?:&quot;|['\"])?\))", bg_repl, html)

    # Internal page links -> sibling exported files; other root links -> leave as is.
    def link_repl(m: re.Match) -> str:
        path, frag = m.group(1), m.group(2) or ""
        if path in routes:
            return f'href="{page_name(path)}{frag}"'
        return m.group(0)

    html = re.sub(r'href="(/[^"#]*)(#[^"]*)?"', link_repl, html)
    return html


def main() -> None:
    if not (DIST / "index.html").exists():
        sys.exit("dist/ is missing: run `npm run build` first.")
    pages = sorted(p for p in DIST.rglob("index.html"))
    routes = {"/" + str(p.parent.relative_to(DIST)).replace(".", "").strip("/") + "/" for p in pages}
    routes = {r.replace("//", "/") for r in routes}
    gpt = "--gpt" in sys.argv
    out_dir = ROOT / "export" / "gpt-de" if gpt else OUT
    if gpt:
        pages = [DIST / r.strip("/") / "index.html" for r in GPT_ROUTES]
    out_dir.mkdir(parents=True, exist_ok=True)
    for old in out_dir.glob("*.html"):
        old.unlink()
    total = 0
    for p in pages:
        rel = str(p.parent.relative_to(DIST))
        route = "/" if rel == "." else f"/{rel}/"
        out = out_dir / page_name(route)
        out.write_text(convert(p.read_text(), routes, gpt))
        size = out.stat().st_size
        total += size
        print(f"{out.relative_to(ROOT)}  {size / 1e6:.1f} MB")
    print(f"{len(pages)} pages, {total / 1e6:.0f} MB total")


if __name__ == "__main__":
    main()
