
import React from 'react';

interface GiftIconProps extends React.SVGProps<SVGSVGElement> {}

export const GiftIcon: React.FC<GiftIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
    {...props}
  >
    <path d="M12.0001 1.5C12.3537 1.5 12.6938 1.60538 12.9763 1.8L14.4326 2.82857C15.0118 3.23333 15.7667 3.23333 16.3459 2.82857L17.8021 1.8C18.5292 1.28571 19.5 1.76667 19.5 2.65714V7.5H4.5V2.65714C4.5 1.76667 5.47083 1.28571 6.19791 1.8L7.65415 2.82857C8.23333 3.23333 8.98816 3.23333 9.56734 2.82857L11.0236 1.8C11.3061 1.60538 11.6462 1.5 12.0001 1.5Z"/>
    <path d="M21 9H3V19.5C3 20.3284 3.67157 21 4.5 21H19.5C20.3284 21 21 20.3284 21 19.5V9ZM12 9V21"/>
  </svg>
);
