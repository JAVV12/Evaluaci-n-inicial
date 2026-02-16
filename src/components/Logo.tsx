import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...props}
    >
      <path d="M50,5 L95,50 L50,95 L5,50 Z M25,25 L75,75 M25,75 L75,25" stroke="currentColor" strokeWidth="5" />
    </svg>
  );
}
