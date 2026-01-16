// se composant c'est pour les bouton de l'aplication
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost' | 'sm';
}

export function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  let baseClass = 'btn ';
  if (variant === 'primary') baseClass += 'btn-primary';
  else if (variant === 'outline') baseClass += 'btn-outline';
  else if (variant === 'ghost') baseClass += 'btn-ghost';
  else if (variant === 'sm') baseClass += 'btn-sm';

  return (
    <button className={`${baseClass} ${className}`} {...props}>
      {children}
    </button>
  );
}
