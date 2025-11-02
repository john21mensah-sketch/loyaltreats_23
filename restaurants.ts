import { Router } from 'express';
const router = Router();

let follows: Record<string, Set<string>> = {}; // restaurantId -> set of userIds

router.post('/:id/toggle-follow', (req, res) => {
  const { id } = req.params;
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ ok: false, error: 'userId required' });
  follows[id] = follows[id] || new Set();
  if (follows[id].has(userId)) {
    follows[id].delete(userId);
    return res.json({ ok: true, following: false });
  } else {
    follows[id].add(userId);
    return res.json({ ok: true, following: true });
  }
});

router.get('/:id/followers', (req, res) => {
  const { id } = req.params;
  res.json({ ok: true, count: follows[id] ? follows[id].size : 0 });
});

export default router;
