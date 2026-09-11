import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'brand' | 'dc' | 'ac' | 'ink' | 'neutral';
  size?: 'sm' | 'md';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'brand',
  size = 'md',
  className = '',
  icon,
}) => {
  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 font-medium rounded-full gap-1',
    md: 'text-xs px-2.5 py-1 font-medium rounded-full gap-1.5',
  };

  const variantStyles = {
    brand: 'bg-brand-soft text-brand-dark border border-brand/20',
    dc: 'bg-dc-soft text-dc font-semibold border border-dc/20',
    ac: 'bg-ac-soft text-ac font-semibold border border-ac/20',
    ink: 'bg-ink text-white',
    neutral: 'bg-[#F1F4F6] text-ink-soft border border-line',
  };

  return (
    <span
      className={`inline-flex items-center justify-center select-none ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
