import React from 'react';

export const Badge = ({ children, variant = 'forest', size = 'md', className = '' }) => {
  const variantStyles = {
    forest: 'bg-forest-50 text-forest-800 border-forest-200/80',
    emerald: 'bg-forest-50 text-forest-800 border-forest-200/80',
    amber: 'bg-honey-50 text-honey-800 border-honey-200/80',
    honey: 'bg-honey-50 text-honey-800 border-honey-200/80',
    terracotta: 'bg-terracotta-50 text-terracotta-800 border-terracotta-200/80',
    teal: 'bg-forest-50 text-forest-700 border-forest-200/80',
    rose: 'bg-rose-50 text-rose-700 border-rose-200/80',
    indigo: 'bg-forest-50 text-forest-800 border-forest-200/80',
    slate: 'bg-sand-100 text-sand-800 border-sand-200',
    sand: 'bg-sand-100 text-sand-800 border-sand-200',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-bold rounded-full border shadow-2xs ${variantStyles[variant] || variantStyles.forest} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
};
