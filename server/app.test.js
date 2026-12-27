const { test } = require('node:test')
const assert = require('node:assert/strict')
const app = require('./server')

test('a missing file does not reuse a previous upload', async t => {
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await require('node:events').once(server, 'listening')
  const url = `http://127.0.0.1:${server.address().port}`
  const response = await fetch(url + '/add', { method: 'POST' })
  assert.equal(response.status, 400)
})
