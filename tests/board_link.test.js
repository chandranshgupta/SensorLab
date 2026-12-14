// Board link: "AI {json}" lines se nateeje, tukdon mein aayi line, purana ho jaye toh null (values labelled test fixtures)
const test = require('node:test');
const assert = require('node:assert');
const { EventEmitter } = require('node:events');
const { createBoardLink } = require('../server/board_link.js');

test('AI line parse hoti hai, status line alag rehti hai, 10 s baad basi', () => {
  let t = 0;
  const child = Object.assign(new EventEmitter(), { stdout: new EventEmitter(), stderr: new EventEmitter(), kill() {} });
  const link = createBoardLink({ spawn: () => child, now: () => t });
  link.set(true);
  child.stdout.emit('data', 'board got 1/1 intact\nAI {"see":{"top":[{"label":"cup",');
  child.stdout.emit('data', '"score":0.9}],"ms":40},"hear":null}\n');
  const s = link.status();
  assert.strictEqual(s.last, 'board got 1/1 intact');
  assert.strictEqual(s.ai.see.top[0].label, 'cup');
  assert.strictEqual(s.ai.hear, null);
  t = 11000;
  assert.strictEqual(link.status().ai, null);
  link.set(false);
  assert.strictEqual(link.status().running, false);
});
