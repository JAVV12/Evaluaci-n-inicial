import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...props}
    >
      <path d="M20 85 L40 45 L50 65 L60 45 L80 15 C 90 20, 95 55, 88 85 L 70 85 L 60 70 L 50 85 L 40 70 Z" />
    </svg>
  );
}
