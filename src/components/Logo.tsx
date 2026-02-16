import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g>
        <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="4" fill="none" />
        <text 
          x="50%" 
          y="50%" 
          dy=".3em" 
          textAnchor="middle" 
          fontSize="28" 
          fontWeight="bold" 
          fill="currentColor"
          fontFamily="sans-serif">
          JAVV
        </text>
      </g>
    </svg>
  );
}
