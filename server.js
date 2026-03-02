const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 4173;
const SRC_DIR = path.join(__dirname, 'src');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8'
};

function sendFile(res, filePath) {
  const ext = path.extname(filePath);
  const type = MIME_TYPES[ext] || 'text/plain; charset=utf-8';

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    res.writeHead(200, { 'Content-Type': type });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const requestPath = req.url === '/' ? '/index.html' : req.url;
  const cleanPath = path.normalize(requestPath).replace(/^([.][.][/\\])+/, '');
  const filePath = path.join(SRC_DIR, cleanPath);

  sendFile(res, filePath);
});

server.listen(PORT, () => {
  console.log(`死了么 app server running at http://localhost:${PORT}`);
});
