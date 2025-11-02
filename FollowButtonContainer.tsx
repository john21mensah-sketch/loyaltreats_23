import React from 'react';
import FollowButton from '../components/FollowButton';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

export default function FollowButtonContainer({ restaurantId, userId, initialFollowing }: { restaurantId: string; userId: string; initialFollowing?: boolean; }) {
  const qc = useQueryClient();
  const mutation = useMutation(() => api.post(`/restaurants/${restaurantId}/toggle-follow`, { userId }), {
    onMutate: async () => {
      const key = ['restaurant', restaurantId, 'isFollowing', userId];
      const prev = qc.getQueryData(key);
      qc.setQueryData(key, (v: any) => !v);
      return { key, prev };
    },
    onError: (err, vars, ctx: any) => {
      if (ctx?.key) qc.setQueryData(ctx.key, ctx.prev);
    },
    onSettled: () => {
      qc.invalidateQueries(['restaurant', restaurantId]);
    }
  });

  const onToggle = () => mutation.mutate();

  const isFollowing = initialFollowing ?? false;

  return <FollowButton isFollowing={isFollowing} onToggle={onToggle} disabled={mutation.isLoading} />;
}
