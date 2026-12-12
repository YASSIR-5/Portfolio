import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";

const root = resolve("out");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp",
  ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2",
  ".glb": "model/gltf-binary", ".mp4": "video/mp4", ".webm": "video/webm",
  ".pdf": "application/pdf", ".vtt": "text/vtt", ".txt": "text/plain"
};

createServer((req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    let path = resolve(root, "." + pathname);
    if (path !== root && !path.startsWith(root + sep)) return res.writeHead(404).end();
    if (statSync(path).isDirectory()) path = resolve(path, "index.html");
    const { size } = statSync(path);
    const requested = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? "");
    const type = types[extname(path)] ?? "application/octet-stream";
    if (requested) {
      const start = requested[1] ? Number(requested[1]) : Math.max(0, size - Number(requested[2]));
      const end = requested[1] && requested[2] ? Math.min(Number(requested[2]), size - 1) : size - 1;
      if (start > end || start >= size) return res.writeHead(416, { "Content-Range": "bytes */" + size }).end();
      res.writeHead(206, { "Content-Type": type, "Content-Length": end - start + 1, "Content-Range": "bytes " + start + "-" + end + "/" + size, "Accept-Ranges": "bytes" });
      return req.method === "HEAD" ? res.end() : createReadStream(path, { start, end }).pipe(res);
    }
    res.writeHead(200, { "Content-Type": type, "Content-Length": size, "Accept-Ranges": "bytes" });
    return req.method === "HEAD" ? res.end() : createReadStream(path).pipe(res);
  } catch {
    return res.writeHead(404, { "Content-Type": "text/plain" }).end("Page unavailable");
  }
}).listen(port, "127.0.0.1", () => console.log("Portfolio preview at http://127.0.0.1:" + port));
