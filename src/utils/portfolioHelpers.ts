/**
 * Pure utility functions for Aymen Elbachar's portfolio.
 * Decoupled from React components for deterministic testing and clarity.
 */

export type LanguageCode = 'en' | 'fr' | 'ar';
export type ThemeMode = 'dark' | 'light';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationMessages {
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  subjectRequired: string;
  messageRequired: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

/**
 * Returns text direction for the selected language.
 */
export function getLanguageDirection(lang: LanguageCode): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

/**
 * Validates the contact form fields. Returns an object of field errors;
 * an empty object means the form is valid.
 */
export function validateContactForm(
  values: ContactFormValues,
  messages: ContactValidationMessages
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = messages.nameRequired;
  }

  if (!trimmedEmail) {
    errors.email = messages.emailRequired;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = messages.emailInvalid;
  }

  if (!trimmedSubject) {
    errors.subject = messages.subjectRequired;
  }

  if (!trimmedMessage) {
    errors.message = messages.messageRequired;
  }

  return errors;
}

/**
 * Builds an RFC-compliant mailto: URI from validated contact form values.
 */
export function buildMailtoHref(recipientEmail: string, values: ContactFormValues): string {
  const subject = encodeURIComponent(values.subject.trim());
  const bodyLines = [
    values.message.trim(),
    '',
    '---',
    `From: ${values.name.trim()} (${values.email.trim()})`,
  ];
  const body = encodeURIComponent(bodyLines.join('\n'));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export interface FullAdderStage {
  bitIndex: number;
  a: 0 | 1;
  b: 0 | 1;
  carryIn: 0 | 1;
  sum: 0 | 1;
  carryOut: 0 | 1;
}

export interface EightBitAdditionResult {
  sumBits: (0 | 1)[];
  carryOut: 0 | 1;
  aDecimal: number;
  bDecimal: number;
  sumDecimal: number;
  stages: FullAdderStage[];
}

/**
 * Single 1-bit Full Adder gate logic:
 * sum = A XOR B XOR Cin
 * carryOut = (A AND B) OR (Cin AND (A XOR B))
 */
export function computeFullAdder(
  aBit: 0 | 1,
  bBit: 0 | 1,
  carryIn: 0 | 1
): { sum: 0 | 1; carryOut: 0 | 1 } {
  const xorAB = (aBit ^ bBit) as 0 | 1;
  const sum = (xorAB ^ carryIn) as 0 | 1;
  const carryOut = ((aBit & bBit) | (carryIn & xorAB)) as 0 | 1;
  return { sum, carryOut };
}

/**
 * Computes 8-bit ripple-carry addition using 8 chained full adders.
 * Bit index 0 is MSB (2^7) and index 7 is LSB (2^0) for natural display order.
 */
export function computeEightBitAddition(
  aBits: readonly (0 | 1)[],
  bBits: readonly (0 | 1)[]
): EightBitAdditionResult {
  if (aBits.length !== 8 || bBits.length !== 8) {
    throw new Error('Both operands must contain exactly 8 bits.');
  }

  const sumBits: (0 | 1)[] = new Array(8).fill(0);
  const stages: FullAdderStage[] = new Array(8);
  let carry: 0 | 1 = 0;

  // Ripple carry from LSB (index 7) to MSB (index 0)
  for (let i = 7; i >= 0; i--) {
    const a = aBits[i];
    const b = bBits[i];
    const { sum, carryOut } = computeFullAdder(a, b, carry);
    sumBits[i] = sum;
    stages[i] = {
      bitIndex: 7 - i,
      a,
      b,
      carryIn: carry,
      sum,
      carryOut,
    };
    carry = carryOut;
  }

  const bitsToNumber = (bits: readonly (0 | 1)[]) =>
    bits.reduce<number>((acc, bit) => (acc << 1) | bit, 0);

  const aDecimal = bitsToNumber(aBits);
  const bDecimal = bitsToNumber(bBits);
  const sumDecimal = bitsToNumber(sumBits) + (carry === 1 ? 256 : 0);

  return {
    sumBits,
    carryOut: carry,
    aDecimal,
    bDecimal,
    sumDecimal,
    stages,
  };
}

/**
 * Converts a byte (0..255) into an 8-element MSB-first bit array.
 */
export function numberToEightBits(value: number): (0 | 1)[] {
  const clamped = Math.max(0, Math.min(255, Math.floor(value)));
  const bits: (0 | 1)[] = [];
  for (let shift = 7; shift >= 0; shift--) {
    bits.push(((clamped >> shift) & 1) as 0 | 1);
  }
  return bits;
}
