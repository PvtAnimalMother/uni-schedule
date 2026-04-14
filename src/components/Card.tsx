import type { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  clickable?: boolean;
}

export function Card({
  clickable = false,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-xl bg-card border border-border p-4 ${
        clickable
          ? 'cursor-pointer hover:bg-card-hover transition-colors'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
