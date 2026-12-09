const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const ROOT = "d:\\JavaScript";

const mime = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json"
};

const server = http.createServer((req, res) => {
  let filePath = path.join(ROOT, req.url === "/" ? "/index.html" : req.url);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mime[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
