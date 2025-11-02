import React from 'react';

interface ChatBubbleLeftRightIconProps extends React.SVGProps<SVGSVGElement> {}

export const ChatBubbleLeftRightIcon: React.FC<ChatBubbleLeftRightIconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.722.537a59.731 59.731 0 0 1-1.04-.497l-3.592-3.592a1.125 1.125 0 0 0-1.591 0L5.42 16.57a59.698 59.698 0 0 1-1.04-.497L1.5 15.536a2.175 2.175 0 0 1-1.98-2.193v-4.286c0-.97.616-1.813 1.5-2.097L6.6 6.491a59.604 59.604 0 0 1 1.04.497l3.592 3.592a1.125 1.125 0 0 0 1.591 0l3.592-3.592a59.697 59.697 0 0 1 1.04-.497l2.852-1.018Zm-8.25-3.028a1.125 1.125 0 0 0-1.591 0L6.6 9.06a1.125 1.125 0 0 0 0 1.591l3.592 3.592a1.125 1.125 0 0 0 1.591 0l3.592-3.592a1.125 1.125 0 0 0 0-1.591l-3.592-3.592Z" />
    </svg>
);