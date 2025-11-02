import { Action } from '../types';

export function pointsForAction(a: Action): number {
  switch (a.type) {
    case 'visit': return 10;
    case 'order': return Math.max(0, Math.floor((a.amountCents || 0) / 1000) * 5);
    case 'review': return a.rating >= 4 ? 20 : 5;
    default: return 0;
  }
}
