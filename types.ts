export type User = {
  id: string;
  email: string;
  name?: string;
};

export type Reward = {
  id: string;
  title: string;
  costPoints: number;
};

export type Action =
  | { type: 'visit'; restaurantId: string }
  | { type: 'order'; amountCents: number }
  | { type: 'review'; rating: number };
