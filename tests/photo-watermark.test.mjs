// Photo preparation (src/utils/imageRepetitionDetector.ts) with a stubbed browser Image/canvas.
// Runs with plain Node 22.18+ (built-in TypeScript type stripping), no extra packages.
import test from 'node:test'; import assert from 'node:assert/strict';
let mode = 'error';
globalThis.Image = class { set src(v){ this._s=v; queueMicrotask(()=> mode==='error' ? this.onerror() : (this.naturalWidth=4000,this.naturalHeight=3000,this.onload())); } };
globalThis.document = { createElement: () => ({ getContext: () => { throw new Error('canvas out of memory'); } }) };
const { applyAgozaWatermark } = await import('../src/utils/imageRepetitionDetector.ts');
test('undecodable photo is rejected, not stored full size', async () => {
  mode='error'; await assert.rejects(applyAgozaWatermark('data:image/heic;base64,' + 'A'.repeat(5_000_000)));
});
test('canvas failure: small original kept, big one rejected', async () => {
  mode='load';
  assert.equal(await applyAgozaWatermark('data:image/jpeg;base64,AAAA'), 'data:image/jpeg;base64,AAAA');
  await assert.rejects(applyAgozaWatermark('data:image/jpeg;base64,' + 'A'.repeat(2_000_000)));
});

test('canvas failure: an SVG or a canvas-less browser never keeps a risky original', async () => {
  mode='load';
  await assert.rejects(applyAgozaWatermark('data:image/svg+xml;base64,PHN2Zz48L3N2Zz4='));
  const realCreate = globalThis.document.createElement;
  globalThis.document.createElement = () => ({ getContext: () => null });
  try {
    assert.equal(await applyAgozaWatermark('data:image/png;base64,AAAA'), 'data:image/png;base64,AAAA');
    await assert.rejects(applyAgozaWatermark('data:image/jpeg;base64,' + 'A'.repeat(2_000_000)));
  } finally {
    globalThis.document.createElement = realCreate;
  }
});
