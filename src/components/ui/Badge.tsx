import clsx from 'clsx';
import type { ReactNode } from 'react';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-harbor-border text-harbor-text',
  success: 'bg-state-running/20 text-state-running',
  warning: 'bg-state-pending/20 text-state-pending',
  error: 'bg-state-failed/20 text-state-failed',
  info: 'bg-k8s-blue/20 text-k8s-light-blue',
};

export function Badge({
  children,
  variant = 'default',
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
