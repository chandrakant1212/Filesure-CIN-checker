import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'purple' | 'brand' | 'light' | 'dark';
  size?: 'sm' | 'md';
  children: ReactNode;
}

export function GlassButton({
  variant = 'light',
  size = 'sm',
  className = '',
  type = 'button',
  children,
  ...rest
}: GlassButtonProps) {
  const sizeClasses = size === 'md' ? 'button-md px-5 py-2.5' : 'button-sm px-3.5 py-2';
  return (
    <button
      type={type}
      className={`glass-button glass-button--${variant} ${sizeClasses} ${className}`}
      {...rest}
    >
      <span className="inline-flex items-center gap-2 whitespace-nowrap">{children}</span>
    </button>
  );
}
