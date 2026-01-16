// se composant sert a afficher un badge de couleur pour les statu ou autre
import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'success' | 'error' | 'neutral';
}

export function Badge({ children, variant = 'neutral' }: BadgeProps) {
  // on applique les couleurs custom pour coller au design apple minimaliste
  let badgeClass = '';
  if (variant === 'success') {
    badgeClass = 'bg-green-50 text-green-700';
  } else if (variant === 'error') {
    badgeClass = 'bg-orange-50 text-orange-700';
  } else {
    badgeClass = 'bg-gray-100 text-gray-500';
  }
  return (
    <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${badgeClass}`}>
      {children}
    </span>
  );
}
