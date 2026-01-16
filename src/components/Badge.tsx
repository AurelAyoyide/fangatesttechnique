// se composant sert a afficher un badge de couleur pour les statu ou autre
import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'success' | 'error' | 'neutral';
}

export function Badge({ children, variant = 'neutral' }: BadgeProps) {
  const badgeClass = variant === 'success' ? 'badge-success' : variant === 'error' ? 'badge-error' : 'badge-ghost';
  
  return (
    <span className={`badge ${badgeClass}`}>
      {children}
    </span>
  );
}
