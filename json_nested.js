const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/file') {
    const stream = fs.createReadStream('data.txt');

    res.writeHead(200, { 'Content-Type': 'text/plain' });

    stream.pipe(res);

    stream.on('error', () => {
      res.writeHead(500);
      res.end('File error');
    });
  } 
  else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(3000);