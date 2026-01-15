import React from 'react';
import { Crown } from 'lucide-react';

const Logo = ({ className = "" }) => {
  return (
    <div className={`flex flex-col items-center justify-center leading-none ${className}`}>
      <Crown className="w-8 h-8 text-primary mb-1" strokeWidth={2.5} />
      <span className="text-xl font-bold text-primary tracking-widest">PRIME</span>
      <span className="text-[10px] font-medium text-gray-400 tracking-[0.3em] uppercase">Tech</span>
    </div>
  );
};

export default Logo;