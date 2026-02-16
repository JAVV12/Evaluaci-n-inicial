import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...props}
    >
      <path d="M22 85 L 40 56 L 48 68 L 58 54 L 78 25 C 90 28, 95 60, 88 85 L 68 85 L 58 69 L 48 78 L 40 66 Z" />
    </svg>
  );
}
