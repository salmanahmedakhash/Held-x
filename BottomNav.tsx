import React, { useState, useEffect } from 'react';
import { Home, MessageCircle, Plus, Film, User } from 'lucide-react';

interface BottomNavProps {
  currentView: 'home' | 'profile';
  onNavigate: (view: 'home' | 'profile') => void;
  onCreate?: () => void;
  forceHide?: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate, onCreate, forceHide = false }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Always show if at the very top
      if (currentScrollY < 10) {
        setIsVisible(true);
        setLastScrollY(currentScrollY);
        return;
      }

      // Hide when scrolling down, Show when scrolling up
      if (Math.abs(currentScrollY - lastScrollY) > 5) {
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Determine if the nav should be shown based on both scroll and force hide
  const shouldShow = !forceHide && isVisible;

  const navItemClass = (isActive: boolean) => 
    `flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300 ${
      isActive 
        ? 'text-black' 
        : 'text-gray-400 hover:text-gray-600 active:scale-95'
    }`;

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-[100] transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
        shouldShow ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      {/* Floating Gradient Backdrop */}
      <div className="absolute inset-0 bg-white/90 backdrop-blur-lg border-t border-gray-100/50 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]"></div>

      <div className="relative max-w-md mx-auto px-6 py-3 pb-6 md:pb-4 flex items-center justify-between">
        
        {/* Home */}
        <button 
          onClick={() => onNavigate('home')}
          className={navItemClass(currentView === 'home')}
        >
          <div className="relative">
            <Home 
              size={26} 
              strokeWidth={currentView === 'home' ? 2.5 : 2} 
              className={`transition-colors ${currentView === 'home' ? 'fill-black/5' : ''}`}
            />
            {currentView === 'home' && (
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-atomic-dark rounded-full shadow-[0_0_8px_rgba(223,255,0,0.8)]"></span>
            )}
          </div>
        </button>
        
        {/* Chat */}
        <button className={navItemClass(false)}>
          <MessageCircle size={26} strokeWidth={2} />
        </button>

        {/* Create Post (Inline) */}
        <div className="flex items-center justify-center">
           <button 
             onClick={onCreate}
             className="w-12 h-12 bg-atomic rounded-2xl shadow-md shadow-atomic/30 border border-white/50 flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all duration-300 group"
           >
             <Plus size={24} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-300" />
           </button>
        </div>

        {/* Video */}
        <button className={navItemClass(false)}>
          <Film size={26} strokeWidth={2} />
        </button>
        
        {/* Profile */}
        <button 
          onClick={() => onNavigate('profile')}
          className={navItemClass(currentView === 'profile')}
        >
          <div className="relative">
             <User 
              size={26} 
              strokeWidth={currentView === 'profile' ? 2.5 : 2} 
              className={`transition-colors ${currentView === 'profile' ? 'fill-black/5' : ''}`}
            />
            {currentView === 'profile' && (
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-atomic-dark rounded-full shadow-[0_0_8px_rgba(223,255,0,0.8)]"></span>
            )}
          </div>
        </button>

      </div>
    </div>
  );
};

export default BottomNav;
