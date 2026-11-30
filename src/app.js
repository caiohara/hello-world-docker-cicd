const http = require('node:http');

function createApp() {
  return http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Hello World!');
  });
}

module.exports = { createApp };
