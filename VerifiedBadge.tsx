
import React from 'react';
import { BadgeCheck, Zap } from 'lucide-react';

interface VerifiedBadgeProps {
  type?: 'blue' | 'gold';
  size?: number;
  className?: string;
}

const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({ type = 'blue', size = 16, className = '' }) => {
  // PREMIUM GOLD BADGE
  if (type === 'gold') {
    return (
      <div 
        className={`relative flex items-center justify-center rounded-full bg-yellow-400 text-black animate-pulse-ring ${className}`}
        style={{ width: size, height: size }}
        title="Premium Verified"
      >
        {/* Shine Effect Container */}
        <div className="absolute inset-0 rounded-full badge-shine z-10 pointer-events-none"></div>
        
        <div className="bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full w-full h-full flex items-center justify-center border border-yellow-200 shadow-sm overflow-hidden relative">
           {/* Inner glow */}
           <div className="absolute inset-0 bg-white/20"></div>
           <Zap size={size * 0.65} strokeWidth={3} fill="black" className="z-20 relative drop-shadow-sm" />
        </div>
      </div>
    );
  }

  // STANDARD BLUE BADGE
  return (
    <div 
      className={`relative inline-flex items-center justify-center rounded-full animate-pulse-ring-blue transition-transform duration-300 hover:scale-110 ${className}`}
       style={{ width: size, height: size }}
       title="Verified"
    >
       <div className="relative z-10 drop-shadow-sm">
         <BadgeCheck 
            size={size} 
            className="text-blue-500" 
            fill="currentColor" 
            stroke="white" 
            strokeWidth={2.5} 
         />
       </div>
       {/* White background behind the checkmark to ensure it pops */}
       <div className="absolute inset-2 bg-white rounded-full -z-0"></div>
    </div>
  );
};

export default VerifiedBadge;
