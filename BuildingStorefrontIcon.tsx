import React from 'react';

interface BuildingStorefrontIconProps extends React.SVGProps<SVGSVGElement> {}

export const BuildingStorefrontIcon: React.FC<BuildingStorefrontIconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5A.75.75 0 0 1 14.25 12h.75c.414 0 .75.336.75.75v7.5m0 0H18M15 21h-3.75M15 21v-7.5A.75.75 0 0 0 14.25 12h-3.75c-.414 0-.75.336-.75.75v7.5m0 0H6.75m0 0H6m12 0a.75.75 0 0 0 .75-.75v-7.5a.75.75 0 0 0-.75-.75h-12a.75.75 0 0 0-.75.75v7.5a.75.75 0 0 0 .75.75M3 12h18M3 12a.75.75 0 0 0-.75.75v.006c0 .414.336.75.75.75h18a.75.75 0 0 0 .75-.75v-.006a.75.75 0 0 0-.75-.75H3Z" />
  </svg>
);
