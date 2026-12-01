
import test from 'node:test';
import assert from 'node:assert/strict';

// यदि आपका Express app अलग फ़ाइल (जैसे src/app.js या app.js) में export है,
// तो नीचे import पाथ अपने प्रोजेक्ट के अनुसार बदल लें:
// import app from '../src/app.js';

test('basic test runner check', () => {
  assert.equal(1 + 1, 2);
});

test('recipe backend environment sanity check', () => {
  const defaultPort = Number(process.env.PORT) || 5000;
  assert.equal(typeof defaultPort, 'number');
  assert.ok(defaultPort > 0);
});

// वैकल्पिक: यदि आप अपना Express app (बिना MongoDB listen किए) import करते हैं,
// तो इस तरह HTTP route भी टेस्ट कर सकते हैं:
// test('GET / returns healthy response', async () => {
//   const server = app.listen(0); // random free port
//   try {
//     const { port } = server.address();
//     const res = await fetch(`http://127.0.0.1:${port}/`);
//     assert.ok(res.status === 200 || res.status === 404);
//   } finally {
//     server.close();
//   }
// });