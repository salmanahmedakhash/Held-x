
import React, { memo } from 'react';
import { User, Story } from '../types';
import { Plus } from 'lucide-react';

interface StoriesProps {
  currentUser: User;
  stories: Story[];
}

const Stories: React.FC<StoriesProps> = ({ currentUser, stories }) => {
  return (
    <div className="w-full overflow-x-auto no-scrollbar pt-2 pb-4">
      <div className="flex gap-4 px-5 min-w-max">
        
        {/* Current User Add Story */}
        <div className="flex flex-col items-center gap-2">
          <div className="relative group cursor-pointer">
            {/* Soft rounded corners and larger size */}
            <div className="w-[76px] h-[76px] rounded-[28px] p-[2px] border-2 border-white/60 shadow-lg shadow-gray-200/50 transition-transform duration-300 group-hover:scale-105">
              <img 
                src={currentUser.avatar} 
                alt="You" 
                loading="lazy"
                className="w-full h-full rounded-[24px] object-cover"
              />
            </div>
            {/* Add button position and shape */}
            <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-atomic rounded-xl border-2 border-white flex items-center justify-center text-black shadow-sm transform group-hover:scale-110 transition-transform group-hover:rotate-90">
              <Plus size={14} strokeWidth={4} />
            </button>
          </div>
          <span className="text-xs font-bold text-gray-700">You</span>
        </div>

        {/* Other Users */}
        {stories.map((story) => (
          <div key={story.id} className="flex flex-col items-center gap-2 cursor-pointer group">
             {/* Soft rounded corners and larger size */}
            <div className={`w-[76px] h-[76px] rounded-[28px] p-[2px] border-2 ${story.hasUnseen ? 'border-atomic' : 'border-white/60'} shadow-lg shadow-gray-200/50 transition-all duration-300 group-hover:scale-105`}>
              <div className="w-full h-full rounded-[24px] p-[2px] bg-white">
                <img 
                  src={story.user.avatar} 
                  alt={story.user.name} 
                  loading="lazy"
                  className="w-full h-full rounded-[20px] object-cover"
                />
              </div>
            </div>
            <span className="text-xs font-semibold text-gray-700 max-w-[70px] truncate text-center">
              {story.user.name.split(' ')[0]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(Stories);
