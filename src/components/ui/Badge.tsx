import React from 'react';
import { BloodGroup, ProjectStatus } from '../../types';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger' | 'neutral' | 'blood';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  className = '',
}) => {
  const sizeStyles = {
    sm: "px-2 py-0.5 text-xs font-medium rounded-md",
    md: "px-2.5 py-1 text-xs font-semibold rounded-lg",
  };

  const variantStyles = {
    primary: "bg-[#087F5B]/10 text-[#087F5B] border border-[#087F5B]/20",
    secondary: "bg-[#D8F3DC] text-[#087F5B] border border-[#b7e4c7]",
    accent: "bg-[#F4A261]/15 text-[#E76F51] border border-[#F4A261]/30",
    success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    warning: "bg-amber-50 text-amber-800 border border-amber-200",
    danger: "bg-rose-50 text-rose-700 border border-rose-200",
    neutral: "bg-gray-100 text-gray-700 border border-gray-200",
    blood: "bg-red-50 text-red-700 border border-red-200 font-bold",
  };

  return (
    <span className={`inline-flex items-center gap-1 ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
};

export const BloodGroupBadge: React.FC<{ group: BloodGroup; size?: 'sm' | 'md' }> = ({ group, size = 'md' }) => {
  return (
    <Badge variant="blood" size={size} className="tracking-wide">
      <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
      {group}
    </Badge>
  );
};

export const ProjectStatusBadge: React.FC<{ status: ProjectStatus; isBangla?: boolean }> = ({ status, isBangla }) => {
  switch (status) {
    case 'ongoing':
      return (
        <Badge variant="success">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          {isBangla ? 'চলমান' : 'Ongoing'}
        </Badge>
      );
    case 'upcoming':
      return (
        <Badge variant="accent">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E76F51]"></span>
          {isBangla ? 'আসন্ন' : 'Upcoming'}
        </Badge>
      );
    case 'completed':
      return (
        <Badge variant="neutral">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
          {isBangla ? 'সম্পন্ন' : 'Completed'}
        </Badge>
      );
  }
};
