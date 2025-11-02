import React from 'react';

interface UsersIconProps extends React.SVGProps<SVGSVGElement> {}

export const UsersIcon: React.FC<UsersIconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m-7.5-2.962a3.75 3.75 0 1 0-5.21-2.062 3.75 3.75 0 0 0 5.21 2.062m-7.5 0a4.5 4.5 0 0 1 6.375-3.24m-6.375 3.24a4.5 4.5 0 0 0 6.375 3.24m-6.375-3.24h6.375m-6.375 3.24v6.375" />
    </svg>
);