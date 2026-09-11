'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'glass' | 'outline' | 'ghost' | 'dc';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-2 gap-1.5 rounded-sm',
    md: 'text-sm px-5 py-2.5 gap-2 rounded-md',
    lg: 'text-base px-6 py-3.5 gap-2.5 rounded-lg shadow-floating',
  };

  const variantStyles = {
    primary:
      'bg-brand text-white hover:bg-brand-pressed active:bg-brand-dark shadow-floating border border-brand/20',
    secondary:
      'bg-ink text-white hover:bg-ink-pressed active:bg-black shadow-floating border border-ink/20',
    glass:
      'glass-surface text-ink hover:bg-white/90 active:bg-surface-sunken border border-white/60 shadow-resting backdrop-blur-md',
    outline:
      'border border-line text-ink hover:bg-white hover:border-ink/20 active:bg-surface-sunken',
    ghost:
      'text-ink-soft hover:text-ink hover:bg-black/5 active:bg-black/10',
    dc:
      'bg-dc text-white hover:bg-[#CA4D0B] active:bg-[#B24208] shadow-floating border border-dc/20',
  };

  return (
    <motion.button
      whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
      whileHover={{ y: disabled || isLoading ? 0 : -1 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-current" />
          <span>{children}</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </>
      )}
    </motion.button>
  );
};
