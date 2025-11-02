import React from 'react';

interface MtnIconProps extends React.SVGProps<SVGSVGElement> {}

export const MtnIcon: React.FC<MtnIconProps> = (props) => (
  <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g fillRule="evenodd">
      <path d="M0 0h256v256H0z" fill="#ffcc00" />
      <path
        d="m61.733 103.8-32.333-32.267V224h42.667v-87.8l26.8 26.8 26.8-26.8V224h42.666V71.533l-32.333 32.267-37.133-37.066L61.733 103.8Z"
        fill="#004f9f"
      />
      <path d="M226.333 32.067 189.2 69.133V32h-42.667v122.667l-26.8-26.8-26.8 26.8V32H50.267v40.333l-21.6-21.6L0 79.2v49.467l44.467-44.4 37.133 37.066 37.133-37.066 37.134 37.066L200 77.067l56 55.933V32h-29.667Z"
        fill="#fff"
      />
      <path
        d="m150.8 132.867-4.267-4.267-26.8 26.8-26.8-26.8-4.266 4.267L128 165.6l22.8-22.866Z"
        fill="#e60000"
      />
    </g>
  </svg>
);
