import React from 'react';
import { useUserPoints, useAwardPoints, useRedeemReward } from '../hooks/useUserPoints';

export default function Home({ user }: { user: any }) {
  const userId = user?.id;
  const pointsQuery = useUserPoints(userId);
  const award = useAwardPoints(userId || 'user-1');
  const redeem = useRedeemReward();

  return (
    <div style={{ padding: 16 }}>
      <h2>Welcome{user?.name ? `, ${user.name}` : ''}</h2>
      <p>Your points: {pointsQuery.data ?? '—'}</p>

      <div style={{ marginTop: 12 }}>
        <button onClick={() => award.mutate({ type: 'visit', restaurantId: 'r-1' })}>Simulate Visit (+10)</button>
        <button onClick={() => award.mutate({ type: 'order', amountCents: 2500 })} style={{ marginLeft: 8 }}>Simulate Order (+10)</button>
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={() => redeem.mutate({ userId: userId || 'user-1', rewardId: 'r1', currentPoints: pointsQuery.data ?? 0 })}>Redeem Free Drink (100)</button>
      </div>
    </div>
  );
}
