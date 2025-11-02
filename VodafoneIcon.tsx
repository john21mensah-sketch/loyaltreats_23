import React from 'react';

interface VodafoneIconProps extends React.SVGProps<SVGSVGElement> {}

export const VodafoneIcon: React.FC<VodafoneIconProps> = (props) => (
  <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M256 512c141.385 0 256-114.615 256-256S397.385 0 256 0 0 114.615 0 256s114.615 256 256 256z"
      fill="#e60000"
    />
    <path
      d="m256 295.45-85.333 85.333a181.02 181.02 0 0 1-52.01-63.45L256 295.451zM256 216.549l-137.344-137.344a255.891 255.891 0 0 0 137.344 42.126v95.218z"
      fill="#fff"
    />
    <path
      d="M256 216.549V121.33l137.344-137.344a255.891 255.891 0 0 1-137.344 42.126zM256 295.45l118.344 118.343a255.891 255.891 0 0 0-33.01-140.23L256 295.451z"
      fill="#fff"
    />
  </svg>
);
