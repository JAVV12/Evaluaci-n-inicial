import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M8.8,11.5L3,21h18c-0.6-3.8-1.8-7.5-4.4-10.2c-1.6-1.7-3.8-2.6-6.1-2.6c-0.9,0-1.8,0.1-2.6,0.4l2.8,5.3l-2.2,2.4L8.8,11.5z M10.8,15.9L8,21h6.5L10.8,15.9z" />
    </svg>
  );
}
