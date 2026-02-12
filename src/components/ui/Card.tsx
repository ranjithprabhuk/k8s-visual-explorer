import type { ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  accentColor?: string;
}

export function Card({
  children,
  className,
  onClick,
  hoverable = false,
  accentColor,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'glass-panel p-4',
        hoverable &&
          'cursor-pointer hover:border-harbor-muted transition-colors',
        onClick && 'cursor-pointer',
        className
      )}
      style={
        accentColor
          ? { borderTopColor: accentColor, borderTopWidth: '2px' }
          : undefined
      }
    >
      {children}
    </div>
  );
}
