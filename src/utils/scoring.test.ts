import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAssignment2Total,
  calculateWeightedTotal,
  formatElapsedTime,
  getRubricLevel,
  getVideoPacingStatus,
  isValidImageDataUrl,
  sanitizeExternalUrl,
} from './scoring';

test('getRubricLevel maps scores 1-15 to official UMK 5-tier scale', () => {
  assert.equal(getRubricLevel(1, 15), 1);
  assert.equal(getRubricLevel(3, 15), 1);
  assert.equal(getRubricLevel(5, 15), 2);
  assert.equal(getRubricLevel(8, 15), 3);
  assert.equal(getRubricLevel(11, 15), 4);
  assert.equal(getRubricLevel(14, 15), 5);
  assert.equal(getRubricLevel(15, 15), 5);
});

test('calculateAssignment2Total computes totals and grade bands accurately', () => {
  const full = calculateAssignment2Total(14, 14);
  assert.equal(full.total, 28);
  assert.equal(full.max, 30);
  assert.equal(full.percentage, 93);
  assert.equal(full.complete, true);
  assert.equal(full.gradeBand, 'Very Good / Sangat Baik');

  const partial = calculateAssignment2Total(12, null);
  assert.equal(partial.total, 12);
  assert.equal(partial.complete, false);
  assert.equal(partial.gradeBand, 'Incomplete');
});

test('calculateWeightedTotal clamps out-of-range marks and flags incomplete forms', () => {
  const criteria = [
    { id: 'a', maxScale: 5, weightage: 2 },
    { id: 'b', maxScale: 10, weightage: 1 },
  ];
  const scored = calculateWeightedTotal({ a: 8, b: 7 }, criteria);
  assert.equal(scored.total, 17); // a clamped to 5 * 2 = 10 + 7
  assert.equal(scored.max, 20);
  assert.equal(scored.percentage, 85);
  assert.equal(scored.complete, true);

  const missing = calculateWeightedTotal({ a: 4, b: null }, criteria);
  assert.equal(missing.complete, false);
  assert.equal(missing.total, 8);
});

test('sanitizeExternalUrl accepts http/https URLs and blocks unsafe protocols', () => {
  assert.equal(
    sanitizeExternalUrl('https://youtu.be/example123'),
    'https://youtu.be/example123',
  );
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeExternalUrl('not-a-url'), null);
  assert.equal(sanitizeExternalUrl('   '), null);
});

test('formatElapsedTime and getVideoPacingStatus enforce 5-7 min window', () => {
  assert.equal(formatElapsedTime(0), '00:00');
  assert.equal(formatElapsedTime(305), '05:05');
  assert.equal(formatElapsedTime(420), '07:00');

  assert.equal(getVideoPacingStatus(120).tone, 'under');
  assert.equal(getVideoPacingStatus(360).tone, 'target');
  assert.equal(getVideoPacingStatus(421).tone, 'over');
});

test('isValidImageDataUrl accepts raster image data URLs only', () => {
  assert.equal(isValidImageDataUrl('data:image/png;base64,iVBORw0KGgo='), true);
  assert.equal(isValidImageDataUrl('data:image/svg+xml;base64,PHN2Zz4='), false);
  assert.equal(isValidImageDataUrl('https://example.com/a.png'), false);
});
