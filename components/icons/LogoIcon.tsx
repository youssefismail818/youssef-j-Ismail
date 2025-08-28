import React from 'react';

export const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    >
    <path
      d="M4 19.5A2.5 2.5 0 016.5 17H20v2.5A2.5 2.5 0 0117.5 22h-11A2.5 2.5 0 014 19.5zM4 6.5v11A2.5 2.5 0 006.5 20H20V4H6.5A2.5 2.5 0 004 6.5z"
      fill="currentColor"
      fillOpacity="0.2"
    />
    <path
      d="M9.5 9.5l1.25 2.55L13.3 12.5l-2.55 1.25L9.5 16.3l-1.25-2.55L5.7 12.5l2.55-1.25L9.5 9.5z"
      fill="currentColor"
    />
     <path
      d="M4 4.5A2.5 2.5 0 016.5 2h11A2.5 2.5 0 0120 4.5v15A2.5 2.5 0 0117.5 22h-11A2.5 2.5 0 014 19.5V4.5z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);