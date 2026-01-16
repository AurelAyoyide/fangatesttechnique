// ici c'est pour les input text, on peu lutiliser pour la recherche
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <div className="form-control w-full max-w-xs">
      {label && (
        <label className="label">
          <span className="label-text">{label}</span>
        </label>
      )}
      <input 
        className={`input input-bordered w-full ${className}`} 
        {...props} 
      />
    </div>
  );
}
