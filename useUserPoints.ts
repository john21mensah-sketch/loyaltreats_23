import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';
import type { Action } from '../types';

export function useUserPoints(userId?: string) {
  return useQuery(['userPoints', userId], async () => {
    if (!userId) return 0;
    const r = await api.get(`/users/${userId}/points`);
    return r.data.points as number;
  }, { enabled: !!userId });
}

export function useAwardPoints(userId: string) {
  const qc = useQueryClient();
  return useMutation(
    async (action: Action) => {
      const r = await api.post(`/users/${userId}/award`, { action });
      return r.data;
    },
    {
      onSuccess(data) {
        qc.setQueryData(['userPoints', userId], data.points);
      }
    }
  );
}

export function useRedeemReward() {
  const qc = useQueryClient();
  return useMutation(
    async ({ userId, rewardId, currentPoints }: any) => {
      const r = await api.post('/rewards/redeem', { userId, rewardId, currentPoints });
      return r.data;
    },
    {
      onSuccess(data, vars) {
        qc.setQueryData(['userPoints', vars.userId], data.remainingPoints);
      }
    }
  );
}
