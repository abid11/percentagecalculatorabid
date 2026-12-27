export const SITE_URL = 'https://percentagecalculatorabid.vercel.app';
export const SITE_NAME = 'Percentage Calculator';
export const SITE_FULL_TITLE = 'Percentage Calculator — Calculate Percentages Online Free';
export const CONTACT_EMAIL = 'contact@percentagecalculatorabid.vercel.app';
export const LAST_UPDATED = '2026-12-27';

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How do I calculate a percentage of a number?',
    answer:
      'Convert the percentage to a decimal by dividing it by 100, then multiply by the number. For example, to find 15% of 200, calculate (15 ÷ 100) × 200 = 0.15 × 200 = 30.',
  },
  {
    question: 'How do I find what percentage one number is of another?',
    answer:
      'Divide the part (X) by the whole (Y) and multiply the result by 100. For example, 30 divided by 200 is 0.15, and 0.15 × 100 equals 15%. So 30 is 15% of 200.',
  },
  {
    question: 'How do I calculate percentage increase or decrease?',
    answer:
      'Subtract the starting value from the ending value, divide that difference by the starting value (using its absolute value for negative baselines), and multiply by 100. Moving from 50 to 75 gives (75 − 50) ÷ 50 × 100 = +50%.',
  },
  {
    question: 'What is the difference between percentage change and percentage difference?',
    answer:
      'Percentage change measures direction from an old value to a new value, dividing by the starting value. Percentage difference compares two equal-status values without a "before" or "after," dividing the absolute gap by their average.',
  },
  {
    question: 'Why does percentage change fail when the starting value is zero?',
    answer:
      'Because the percentage change formula divides by the starting value, a baseline of zero requires division by zero, which is mathematically undefined. In that situation, report the absolute unit change instead.',
  },
  {
    question: 'How do I increase or decrease a number by a percentage?',
    answer:
      'To increase Y by X%, multiply Y by (1 + X ÷ 100). To decrease Y by X%, multiply Y by (1 − X ÷ 100). For instance, decreasing $80 by 25% is 80 × 0.75 = $60.',
  },
  {
    question: 'Is my calculation history sent to a server?',
    answer:
      'No. All calculations run strictly inside your web browser using JavaScript. Your saved history and cookie preference are stored only in your device’s localStorage and can be deleted at any time.',
  },
  {
    question: 'If a price rises by 20% and then falls by 20%, does it return to the original price?',
    answer:
      'No. The 20% decrease applies to the larger post-increase price. Starting from 100, a 20% increase gives 120. A 20% decrease from 120 removes 24, leaving 96—which is 4% lower than where you began.',
  },
];

export const COMMON_PERCENTAGE_TABLE = [
  { percent: '1%', fraction: '1/100', decimal: '0.01', example200: '2', mentalTrick: 'Move the decimal point two places left.' },
  { percent: '5%', fraction: '1/20', decimal: '0.05', example200: '10', mentalTrick: 'Find 10%, then divide by 2.' },
  { percent: '10%', fraction: '1/10', decimal: '0.1', example200: '20', mentalTrick: 'Move the decimal point one place left.' },
  { percent: '12.5%', fraction: '1/8', decimal: '0.125', example200: '25', mentalTrick: 'Divide the number by 8 (or halve it 3 times).' },
  { percent: '15%', fraction: '3/20', decimal: '0.15', example200: '30', mentalTrick: 'Add 10% and half of that (5%).' },
  { percent: '20%', fraction: '1/5', decimal: '0.2', example200: '40', mentalTrick: 'Divide by 5 (or double 10%).' },
  { percent: '25%', fraction: '1/4', decimal: '0.25', example200: '50', mentalTrick: 'Divide by 4 (halve it twice).' },
  { percent: '33.33%', fraction: '1/3', decimal: '0.3333', example200: '66.67', mentalTrick: 'Divide the number by 3.' },
  { percent: '50%', fraction: '1/2', decimal: '0.5', example200: '100', mentalTrick: 'Divide the number by 2.' },
  { percent: '66.67%', fraction: '2/3', decimal: '0.6667', example200: '133.33', mentalTrick: 'Divide by 3, then multiply by 2.' },
  { percent: '75%', fraction: '3/4', decimal: '0.75', example200: '150', mentalTrick: 'Subtract 25% from the whole (or 3 × 25%).' },
  { percent: '80%', fraction: '4/5', decimal: '0.8', example200: '160', mentalTrick: 'Subtract 20% from the whole.' },
  { percent: '90%', fraction: '9/10', decimal: '0.9', example200: '180', mentalTrick: 'Subtract 10% from the whole.' },
  { percent: '100%', fraction: '1/1', decimal: '1', example200: '200', mentalTrick: 'The entire value unchanged.' },
];

export function buildCanonicalUrl(path: string): string {
  const clean = path === '/' ? '/' : path.replace(/\/+$/, '');
  return `${SITE_URL}${clean}`;
}
