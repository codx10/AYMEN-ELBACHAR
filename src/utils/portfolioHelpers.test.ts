import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeScrollProgress,
  formatFilenameCaption,
  getLanguageDirection,
  stepLightboxIndex,
  stepTypewriter,
} from './portfolioHelpers';

test('getLanguageDirection returns rtl only for Arabic', () => {
  assert.equal(getLanguageDirection('en'), 'ltr');
  assert.equal(getLanguageDirection('fr'), 'ltr');
  assert.equal(getLanguageDirection('ar'), 'rtl');
});

test('stepTypewriter types, reverses, and cycles phrases cleanly', () => {
  const phrases = ['Hi', 'Ok'];
  let state = { phraseIndex: 0, charCount: 0, deleting: false };
  state = stepTypewriter(state, phrases);
  assert.deepEqual(state, { phraseIndex: 0, charCount: 1, deleting: false });
  state = stepTypewriter(state, phrases);
  assert.deepEqual(state, { phraseIndex: 0, charCount: 2, deleting: false });
  state = stepTypewriter(state, phrases);
  assert.deepEqual(state, { phraseIndex: 0, charCount: 2, deleting: true });
  state = stepTypewriter(state, phrases);
  state = stepTypewriter(state, phrases);
  state = stepTypewriter(state, phrases);
  assert.deepEqual(state, { phraseIndex: 1, charCount: 0, deleting: false });
});

test('computeScrollProgress clamps between 0 and 1', () => {
  assert.equal(computeScrollProgress(0, 1000), 0);
  assert.equal(computeScrollProgress(500, 1000), 0.5);
  assert.equal(computeScrollProgress(1500, 1000), 1);
  assert.equal(computeScrollProgress(100, 0), 0);
});

test('stepLightboxIndex wraps forward and backward seamlessly', () => {
  assert.equal(stepLightboxIndex(0, -1, 8), 7);
  assert.equal(stepLightboxIndex(7, 1, 8), 0);
  assert.equal(stepLightboxIndex(3, 1, 8), 4);
  assert.equal(stepLightboxIndex(0, 1, 0), 0);
});

test('formatFilenameCaption produces readable captions for newly dropped gallery files', () => {
  assert.equal(formatFilenameCaption('03-atlas-climb.webp'), 'Atlas Climb');
  assert.equal(formatFilenameCaption('generated-toubkal-sunrise.webp'), 'Toubkal Sunrise');
  assert.equal(formatFilenameCaption('night_ride.jpg'), 'Night Ride');
});
