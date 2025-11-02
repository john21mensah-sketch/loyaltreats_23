import React from 'react';

type Props = {
  isFollowing: boolean;
  onToggle: () => void;
  disabled?: boolean;
};

export default function FollowButton({ isFollowing, onToggle, disabled }: Props) {
  return (
    <button
      aria-pressed={isFollowing}
      onClick={onToggle}
      disabled={disabled}
      style={{
        padding: '8px 12px',
        borderRadius: 8,
        border: '1px solid #ddd',
        background: isFollowing ? '#e6f7ff' : '#fff',
        cursor: disabled ? 'not-allowed' : 'pointer'
      }}
    >
      {isFollowing ? 'Following' : 'Follow'}
    </button>
  );
}
