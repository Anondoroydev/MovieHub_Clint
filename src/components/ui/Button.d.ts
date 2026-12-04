import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { To } from 'react-router-dom';

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'> & {
  variant?: 'primary' | 'light' | 'glass' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  to?: To;
  href?: string;
  loading?: boolean;
  icon?: ReactNode;
};

declare const Button: (props: ButtonProps) => ReactNode;

export default Button;
