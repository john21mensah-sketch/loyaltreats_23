import { Router } from 'express';
import { v4 as uuid } from 'uuid';

const router = Router();

let rewards = [
  { id: 'r1', title: 'Free Drink', costPoints: 100 },
  { id: 'r2', title: '10% Off Meal', costPoints: 250 },
];

router.get('/', (req, res) => {
  res.json({ ok: true, rewards });
});

router.post('/redeem', (req, res) => {
  const { userId, rewardId, currentPoints } = req.body;
  if (!userId || !rewardId) return res.status(400).json({ ok: false, error: 'userId and rewardId required' });
  const reward = rewards.find(r => r.id === rewardId);
  if (!reward) return res.status(404).json({ ok: false, error: 'Reward not found' });
  // In real app: verify from DB. Here accept currentPoints but enforce check.
  if ((currentPoints || 0) < reward.costPoints) return res.status(400).json({ ok: false, error: 'Insufficient points' });
  const redemption = { id: uuid(), userId, rewardId, redeemedAt: new Date().toISOString() };
  return res.json({ ok: true, redemption, remainingPoints: (currentPoints || 0) - reward.costPoints });
});

export default router;
