import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-6 py-3 text-base gap-2.5 shadow-sm",
  };

  const variantStyles = {
    primary: "bg-[#087F5B] hover:bg-[#066549] text-white shadow-sm hover:shadow focus:ring-[#087F5B]/50",
    secondary: "bg-[#D8F3DC] hover:bg-[#b7e4c7] text-[#087F5B] font-semibold focus:ring-[#087F5B]/30",
    accent: "bg-[#F4A261] hover:bg-[#E76F51] text-white shadow-sm hover:shadow focus:ring-[#F4A261]/50",
    outline: "border border-gray-300 hover:border-[#087F5B] text-gray-700 hover:text-[#087F5B] bg-white hover:bg-[#F8FAFC]",
    ghost: "text-gray-600 hover:text-[#087F5B] hover:bg-[#F8FAFC]",
    danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500/50",
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
