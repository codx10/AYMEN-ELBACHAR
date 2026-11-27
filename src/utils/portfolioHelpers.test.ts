import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  computeEightBitAddition,
  computeFullAdder,
  getLanguageDirection,
  numberToEightBits,
  validateContactForm,
} from './portfolioHelpers';

const sampleMessages = {
  nameRequired: 'Name is required',
  emailRequired: 'Email is required',
  emailInvalid: 'Invalid email',
  subjectRequired: 'Subject is required',
  messageRequired: 'Message is required',
};

test('getLanguageDirection returns rtl only for Arabic', () => {
  assert.equal(getLanguageDirection('en'), 'ltr');
  assert.equal(getLanguageDirection('fr'), 'ltr');
  assert.equal(getLanguageDirection('ar'), 'rtl');
});

test('validateContactForm flags empty and malformed fields', () => {
  const emptyErrors = validateContactForm(
    { name: ' ', email: '', subject: '', message: '' },
    sampleMessages
  );
  assert.deepEqual(emptyErrors, {
    name: 'Name is required',
    email: 'Email is required',
    subject: 'Subject is required',
    message: 'Message is required',
  });

  const invalidEmailErrors = validateContactForm(
    { name: 'Sara', email: 'not-an-email', subject: 'Hi', message: 'Hello' },
    sampleMessages
  );
  assert.deepEqual(invalidEmailErrors, {
    email: 'Invalid email',
  });

  const validErrors = validateContactForm(
    { name: 'Sara', email: 'sara@example.com', subject: 'Internship', message: 'Let us talk.' },
    sampleMessages
  );
  assert.deepEqual(validErrors, {});
});

test('buildMailtoHref produces encoded mailto link with sender details', () => {
  const href = buildMailtoHref('aymanoff0@gmail.com', {
    name: 'Karim Benali',
    email: 'karim@ensa.ma',
    subject: 'PFE & Internship',
    message: 'Hello Aymen!',
  });

  assert.ok(href.startsWith('mailto:aymanoff0@gmail.com?subject=PFE%20%26%20Internship&body='));
  assert.ok(decodeURIComponent(href).includes('Karim Benali (karim@ensa.ma)'));
});

test('computeFullAdder obeys truth table for all 8 input combinations', () => {
  assert.deepEqual(computeFullAdder(0, 0, 0), { sum: 0, carryOut: 0 });
  assert.deepEqual(computeFullAdder(0, 0, 1), { sum: 1, carryOut: 0 });
  assert.deepEqual(computeFullAdder(0, 1, 0), { sum: 1, carryOut: 0 });
  assert.deepEqual(computeFullAdder(0, 1, 1), { sum: 0, carryOut: 1 });
  assert.deepEqual(computeFullAdder(1, 0, 0), { sum: 1, carryOut: 0 });
  assert.deepEqual(computeFullAdder(1, 0, 1), { sum: 0, carryOut: 1 });
  assert.deepEqual(computeFullAdder(1, 1, 0), { sum: 0, carryOut: 1 });
  assert.deepEqual(computeFullAdder(1, 1, 1), { sum: 1, carryOut: 1 });
});

test('computeEightBitAddition chains 8 full adders accurately including overflow', () => {
  // 42 + 27 = 69
  const a = numberToEightBits(42);
  const b = numberToEightBits(27);
  const res = computeEightBitAddition(a, b);
  assert.equal(res.aDecimal, 42);
  assert.equal(res.bDecimal, 27);
  assert.equal(res.carryOut, 0);
  assert.equal(res.sumDecimal, 69);
  assert.deepEqual(res.sumBits, numberToEightBits(69));

  // 200 + 100 = 300 (overflow carryOut = 1, 8-bit sum = 44)
  const overflowRes = computeEightBitAddition(numberToEightBits(200), numberToEightBits(100));
  assert.equal(overflowRes.carryOut, 1);
  assert.equal(overflowRes.sumDecimal, 300);
  assert.deepEqual(overflowRes.sumBits, numberToEightBits(44));
});
