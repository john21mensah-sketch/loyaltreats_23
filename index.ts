import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import authRoutes from './routes/auth';
import rewardsRoutes from './routes/rewards';
import usersRoutes from './routes/users';
import restaurantsRoutes from './routes/restaurants';
import messagesRoutes from './routes/messages';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: true, credentials: true }));
app.use(bodyParser.json());

app.use('/auth', authRoutes);
app.use('/rewards', rewardsRoutes);
app.use('/users', usersRoutes);
app.use('/restaurants', restaurantsRoutes);
app.use('/messages', messagesRoutes);

app.get('/', (req, res) => res.json({ ok: true, message: 'LoyaltyEats backend running' }));

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
