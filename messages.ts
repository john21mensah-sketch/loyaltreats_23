import { Router } from 'express';
import { v4 as uuid } from 'uuid';
const router = Router();

let messages: any[] = [];

router.post('/send', (req, res) => {
  const { fromUserId, toUserId, body } = req.body;
  if (!fromUserId || !toUserId || !body) return res.status(400).json({ ok: false, error: 'fromUserId, toUserId and body required' });
  const msg = { id: uuid(), fromUserId, toUserId, body, createdAt: new Date().toISOString() };
  messages.push(msg);
  res.json({ ok: true, message: msg });
});

router.get('/thread/:userA/:userB', (req, res) => {
  const { userA, userB } = req.params;
  const thread = messages.filter(m => (m.fromUserId === userA && m.toUserId === userB) || (m.fromUserId === userB && m.toUserId === userA));
  res.json({ ok: true, messages: thread });
});

export default router;
