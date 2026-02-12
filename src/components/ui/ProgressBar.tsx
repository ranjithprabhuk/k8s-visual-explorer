import clsx from 'clsx';

interface ProgressBarProps {
  value: number;
  color?: string;
  size?: 'sm' | 'md';
  showLabel?: boolean;
  className?: string;
}

export function ProgressBar({
  value,
  color = '#326CE5',
  size = 'sm',
  showLabel = false,
  className,
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <div
        className={clsx(
          'flex-1 rounded-full bg-harbor-border overflow-hidden',
          size === 'sm' ? 'h-1.5' : 'h-3'
        )}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${clampedValue}%`, backgroundColor: color }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-harbor-muted shrink-0">
          {clampedValue}%
        </span>
      )}
    </div>
  );
}
