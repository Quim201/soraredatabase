// Local preview: page HTML from the edited worker, API calls proxied to the live site.
import http from 'node:http';
import { pathToFileURL } from 'node:url';
const LIVE = 'https://soraredb.joaquim201pedro.workers.dev';
const src = process.argv[2];
http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost:8799');
    if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/favicon')) {
      const r = await fetch(LIVE + url.pathname + url.search);
      res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'application/json' });
      return res.end(Buffer.from(await r.arrayBuffer()));
    }
    const copy = new URL('./.preview-worker.mjs', import.meta.url);
    (await import('node:fs')).copyFileSync(src, copy);
    const mod = await import(copy.href + '?t=' + Date.now());
    const r = await mod.default.fetch(new Request('http://localhost:8799' + url.pathname + url.search), {}, { waitUntil() {} });
    res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'text/html' });
    res.end(Buffer.from(await r.arrayBuffer()));
  } catch (e) { res.writeHead(500); res.end(String(e.stack || e)); }
}).listen(8799, () => console.log('preview on 8799'));
