import React from 'react';

interface TrophyIconProps extends React.SVGProps<SVGSVGElement> {}

export const TrophyIcon: React.FC<TrophyIconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9a9.75 9.75 0 0 1-4.874-1.971 2.25 2.25 0 0 1-.504-1.639V7.5a2.25 2.25 0 0 1 .504-1.639 9.75 9.75 0 0 1 4.874-1.971h9a9.75 9.75 0 0 1 4.874 1.971 2.25 2.25 0 0 1 .504 1.639v7.682a2.25 2.25 0 0 1-.504 1.639A9.75 9.75 0 0 1 16.5 18.75Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 13.5a3 3 0 0 1 3-3h.008v.008H12a3 3 0 0 1 0 6H9V9Z" />
    </svg>
);