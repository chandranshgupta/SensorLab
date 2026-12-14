// Shared protocol vectors ko hub ke asli validator (server/protocol.js) par chalata hai.
// Wahi tests/protocol_vectors.json Python tests (tests/test_protocol.py) bhi use karte hain.

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const protocol = require('../server/protocol.js');

const { vectors } = JSON.parse(fs.readFileSync(path.join(__dirname, 'protocol_vectors.json'), 'utf8'));

for (const vector of vectors) {
  test(`protocol vector: ${vector.name} -> ${vector.valid ? 'valid' : 'invalid'}`, () => {
    assert.strictEqual(protocol.validateSensorMessage(vector.frame), vector.valid);
  });
}

test('protocol: NaN/Infinity (JSON mein na-mumkin lekin in-process frames mein possible) reject', () => {
  const base = { source: 'phone', sensor: 'accel', time: 1 };
  assert.strictEqual(protocol.validateSensorMessage({ ...base, values: [NaN] }), false);
  assert.strictEqual(protocol.validateSensorMessage({ ...base, values: [Infinity] }), false);
  assert.strictEqual(protocol.validateSensorMessage({ ...base, values: [1], time: Infinity }), false);
  assert.strictEqual(protocol.validateSensorMessage(null), false);
  assert.strictEqual(protocol.validateSensorMessage('frame'), false);
});

test('protocol: PROTOCOL.md mein documented regex asli code se match karta hai', () => {
  const doc = fs.readFileSync(path.join(__dirname, '..', 'PROTOCOL.md'), 'utf8');
  assert.ok(doc.includes('{1,32}'), 'PROTOCOL.md mein bounded suffix {1,32} documented hona chahiye');
  assert.ok(doc.includes(String(protocol.MAX_SENSOR_VALUES)), 'max values PROTOCOL.md mein documented hona chahiye');
  assert.ok(protocol.SOURCE_REGEX.source.includes('{1,32}'));
});
