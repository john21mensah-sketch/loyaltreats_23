import { Router } from 'express';
import { v4 as uuid } from 'uuid';
const router = Router();

let users: any = {};

router.post('/login', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ ok: false, error: 'Email required' });
  const id = 'user-' + (Object.keys(users).length + 1);
  const user = { id, email, name: email.split('@')[0] };
  users[id] = user;
  return res.json({ ok: true, token: 'demo-token-' + id, user });
});

export default router;
