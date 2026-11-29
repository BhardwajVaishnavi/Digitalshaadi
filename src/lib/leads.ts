import type { Product } from './pricing';
import { daysUntil, primaryCity, primaryWeddingDate, type WeddingData } from './schema';

/** Cities where print and production upsells are most likely to close. */
const HOT_CITIES = [
  'delhi', 'new delhi', 'gurgaon', 'gurugram', 'noida', 'ghaziabad', 'faridabad',
  'mumbai', 'navi mumbai', 'thane', 'pune',
  'jaipur', 'udaipur', 'jodhpur', 'goa',
  'chandigarh', 'mohali', 'ludhiana', 'amritsar',
  'bangalore', 'bengaluru', 'hyderabad', 'ahmedabad', 'surat', 'kolkata', 'chennai', 'lucknow', 'indore',
];

export type LeadScore = { score: number; hot: boolean; reasons: string[] };

/**
 * 0–100 score telling sales who to call first.
 * Premium buyer +30, four or more functions +25, big-wedding city +20,
 * wedding 45–180 days away +25 (enough time left to sell print and production).
 */
export function scoreLead(wedding: WeddingData, product: Product | null, now: Date = new Date()): LeadScore {
  let score = 0;
  const reasons: string[] = [];

  if (product === 'PREMIUM') {
    score += 30;
    reasons.push('Premium buyer');
  } else if (product === 'BUNDLE') {
    score += 10;
    reasons.push('Bundle buyer');
  }

  if (wedding.events.length >= 4) {
    score += 25;
    reasons.push(`${wedding.events.length} functions`);
  }

  const city = primaryCity(wedding);
  if (city && HOT_CITIES.includes(city.trim().toLowerCase())) {
    score += 20;
    reasons.push(`City: ${city}`);
  }

  const days = daysUntil(primaryWeddingDate(wedding), now);
  if (days !== null && days >= 45 && days <= 180) {
    score += 25;
    reasons.push(`Wedding in ${days} days`);
  } else if (days !== null && days >= 15 && days < 45) {
    score += 10;
    reasons.push(`Wedding in ${days} days (print still possible)`);
  }

  return { score, hot: score >= 50, reasons };
}
