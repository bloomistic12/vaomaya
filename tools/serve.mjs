import http from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../dist/', import.meta.url));
const port = Number(process.env.PORT || 4173);
const mime = {
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
};
const files = new Map();
export async function refresh() {
  const paths = await readdir(root, { recursive: true });
  files.clear();
  for (const name of paths)
    if (mime[extname(name)]) files.set('/' + name.replaceAll('\\', '/'), join(root, name));
}
await refresh();
http
  .createServer(async (req, res) => {
    if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end();
    const url = req.url.split('?')[0];
    const file = files.get(url === '/' ? '/index.html' : url);
    if (!file) return res.writeHead(404).end();
    try {
      const data = await readFile(file);
      res.writeHead(200, {
        'Content-Type': mime[extname(file)],
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(req.method === 'HEAD' ? undefined : data);
    } catch {
      res.writeHead(503).end();
    }
  })
  .listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port));
