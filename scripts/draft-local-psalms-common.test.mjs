import assert from 'node:assert/strict';
import test from 'node:test';
import { emojiFor } from './draft-local-psalms-common.mjs';

test('emoji meanings follow whole words rather than accidental substrings', () => {
  for (const token of ['sing', 'single', 'toward', 'forward', 'reward', 'away', 'always', 'making', 'taking', 'speaking', 'looking', 'seeking', 'business', 'warum', 'unamsingizia', 'gidigidi', 'flaw', 'religion', 'understand']) {
    assert.equal(emojiFor(token), '✨', `${token} must not inherit a substring's meaning`);
  }
  assert.equal(emojiFor('blessing'), '❤️');
  for (const token of ['sin', 'sinner', 'sinning', 'war', 'warriors', 'arrows', 'bows']) assert.equal(emojiFor(token), '🔥');
  for (const token of ['way', 'roads', 'standing']) assert.equal(emojiFor(token), '🌍');
  for (const token of ['king', 'kingdom', 'kings']) assert.equal(emojiFor(token), '💯');
  assert.equal(emojiFor('law'), '👀');
  assert.equal(emojiFor('igi'), '🕊️');
});
