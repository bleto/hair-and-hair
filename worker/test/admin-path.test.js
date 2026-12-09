import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';

const get = (path, ADMIN_PATH) => worker.fetch(new Request(`https://w.example${path}`), { ADMIN_PATH, ADMIN_PASSWORD: 'x' });

test('panel: adres działa mimo braku „/”, spacji i „/” na końcu; za krótki = wyłączony', async () => {
  for (const secret of ['/panel-abc12345', 'panel-abc12345', ' /panel-abc12345/ \n']) {
    assert.equal((await get('/panel-abc12345', secret)).status, 401, JSON.stringify(secret)); // 401 = okno z hasłem
    assert.equal((await get('/panel-abc12345/', secret)).status, 401);
  }
  assert.equal((await get('/panel', '/panel')).status, 404);
  assert.equal((await get('/inny', '/panel-abc12345')).status, 404);
});
