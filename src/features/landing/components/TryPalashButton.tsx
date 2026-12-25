import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useAuth } from '@/features/auth/AuthContext';

interface TryPalashButtonProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function TryPalashButton({ className = '', size = 'md' }: TryPalashButtonProps) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-xs'
      : size === 'lg'
        ? 'px-7 py-3.5 text-base'
        : 'px-5 py-2.5 text-sm';

  return (
    <button
      type="button"
      onClick={() => navigate(isAuthenticated ? '/dashboard' : '/login')}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-[#E87836] font-semibold text-[#101713] shadow-sm transition-all duration-200 hover:bg-[#F2A16D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2A16D] ${sizeClasses} ${className}`}
    >
      <span>Try PALASH AI</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
}
