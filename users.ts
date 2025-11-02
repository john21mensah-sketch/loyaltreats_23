import { Router } from 'express';
import { computePointsForAction } from '../services/points';
const router = Router();

// simple in-memory user points store
const userPoints: Record<string, number> = {
  'user-1': 500
};

router.get('/:userId/points', (req, res) => {
  const { userId } = req.params;
  const points = userPoints[userId] || 0;
  res.json({ ok: true, points });
});

router.post('/:userId/award', (req, res) => {
  const { userId } = req.params;
  const { action } = req.body;
  if (!action || !action.type) return res.status(400).json({ ok: false, error: 'action required' });
  const add = computePointsForAction(action);
  userPoints[userId] = (userPoints[userId] || 0) + add;
  res.json({ ok: true, points: userPoints[userId], added: add });
});

export default router;
