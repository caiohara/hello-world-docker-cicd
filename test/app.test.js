const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { createApp } = require('../src/app');

test('GET / retorna Hello World!', async () => {
  const server = createApp().listen(0); 
  await once(server, 'listening');
  const { port } = server.address();

  const res = await fetch(`http://localhost:${port}/`);

  assert.equal(res.status, 200);
  assert.equal(await res.text(), 'Hello World!');

  server.close();
});
