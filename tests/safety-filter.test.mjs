// The keyword filter that blocks prohibited ads. Plain Node 22.18+.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkSafetyCompliance } from '../src/utils/safetyFilter.ts';

test('ordinary words that contain a banned word are allowed', () => {
  for (const text of ['Something special', 'New cooking method', 'Burgundy leather sofa', 'Tweed jacket', 'Mammoth toy', 'Bombay sapphire glass set', 'Trifle bowls']) {
    assert.equal(checkSafetyCompliance(text, '').isSafe, true, text);
  }
});

test('banned items are still blocked, in English and Amharic', () => {
  for (const [title, desc] of [['Selling a gun', ''], ['Pistol, like new', ''], ['Phone', 'comes with ammo'], ['meth', ''], ['ጥይት አለ', ''], ['ለሽያጭ', 'ቦምብ']]) {
    assert.equal(checkSafetyCompliance(title, desc).isSafe, false, `${title} ${desc}`);
  }
});
