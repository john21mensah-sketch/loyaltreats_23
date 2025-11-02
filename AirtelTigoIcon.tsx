import React from 'react';

interface AirtelTigoIconProps extends React.SVGProps<SVGSVGElement> {}

export const AirtelTigoIcon: React.FC<AirtelTigoIconProps> = (props) => (
  <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect width="400" height="200" fill="#00a8e1" rx="20" />
    <path
      d="M 60,50 L 140,50 C 180,50 180,150 140,150 L 60,150"
      stroke="#ffffff"
      strokeWidth="20"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M 230,50 L 230,150 M 200,100 L 260,100"
      stroke="#ffffff"
      strokeWidth="20"
      fill="none"
      strokeLinecap="round"
    />
     <text x="320" y="125" fontFamily="Arial, sans-serif" fontSize="80" fill="#ffffff" fontWeight="bold">go</text>
  </svg>
);
