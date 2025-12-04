
import React, { useState, useEffect } from 'react';
import { Search, X, ChevronRight, User as UserIcon, TrendingUp } from 'lucide-react';
import { User } from '../types';
import { USERS, CURRENT_USER } from '../constants';
import VerifiedBadge from './VerifiedBadge';

interface SearchPageProps {
  onBack: () => void;
  onProfileClick: (user: User) => void;
}

const SearchPage: React.FC<SearchPageProps> = ({ onBack, onProfileClick }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<User[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  // Filter users based on query
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    const lowerQuery = query.toLowerCase();
    const filtered = USERS.filter(user => 
      user.name.toLowerCase().includes(lowerQuery) || 
      user.username.toLowerCase().includes(lowerQuery)
    );
    setResults(filtered);
  }, [query]);

  return (
    <div className="min-h-screen bg-white text-atomic-text animate-in slide-in-from-right duration-300">
      
      {/* 1. Sticky Search Header */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-30 px-5 py-4 border-b border-gray-50">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors">
              <Search size={20} strokeWidth={2.5} />
            </div>
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search people..."
              autoFocus
              className="w-full bg-gray-50 border border-gray-100 rounded-[24px] py-3.5 pl-12 pr-10 text-base font-semibold focus:outline-none focus:bg-white focus:border-atomic-dark/30 focus:ring-4 focus:ring-atomic/10 transition-all placeholder:text-gray-400"
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full bg-gray-200 text-gray-500 hover:bg-gray-300 transition-colors"
              >
                <X size={14} strokeWidth={3} />
              </button>
            )}
          </div>
          <button 
            onClick={onBack}
            className="p-3 font-bold text-sm hover:bg-gray-50 rounded-xl transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>

      <div className="p-2 pb-20">
        {/* 2. Results List */}
        {query ? (
          <div className="space-y-1 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {results.length > 0 ? (
              results.map((user) => (
                <div 
                  key={user.id} 
                  onClick={() => onProfileClick(user)}
                  className="flex items-center justify-between p-3 rounded-[24px] hover:bg-gray-50 active:scale-[0.99] transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                       <img 
                        src={user.avatar} 
                        alt={user.name} 
                        className="w-14 h-14 rounded-[20px] object-cover border border-gray-100 bg-gray-50"
                      />
                      {/* Random online status for demo */}
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                         <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white"></div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base font-bold text-gray-900">{user.name}</span>
                        {user.isVerified && <VerifiedBadge type={user.badgeType} size={16} />}
                      </div>
                      <span className="text-sm text-gray-500 font-medium">@{user.username}</span>
                    </div>
                  </div>

                  <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-atomic group-hover:text-black transition-all">
                    <ChevronRight size={20} strokeWidth={2.5} />
                  </button>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center text-gray-400">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <UserIcon size={32} className="opacity-20" />
                </div>
                <p className="font-bold text-gray-500">No users found</p>
                <p className="text-xs mt-1">Try searching for "Nacho" or "Taylor"</p>
              </div>
            )}
          </div>
        ) : (
          /* 3. Empty State / Suggestions */
          <div className="px-4 py-4 space-y-8 animate-in fade-in duration-500">
            
            {/* Trending Section */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp size={20} className="text-atomic-dark" />
                Suggested for you
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                 {USERS.slice(0, 4).map(user => (
                   <div 
                      key={user.id}
                      onClick={() => onProfileClick(user)}
                      className="bg-gray-50 p-4 rounded-[28px] flex flex-col items-center text-center gap-2 border border-gray-100 hover:border-atomic hover:shadow-lg hover:shadow-atomic/10 transition-all cursor-pointer"
                   >
                      <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-[24px] object-cover" />
                      <div>
                         <div className="flex items-center justify-center gap-1">
                            <p className="font-bold text-sm truncate max-w-[100px]">{user.name}</p>
                            {user.isVerified && <VerifiedBadge type={user.badgeType} size={14} />}
                         </div>
                        <p className="text-xs text-gray-400 font-medium">@{user.username}</p>
                      </div>
                      <button className="mt-1 w-full py-2 bg-white rounded-xl text-xs font-bold text-gray-700 hover:bg-atomic hover:text-black transition-colors">
                        View
                      </button>
                   </div>
                 ))}
              </div>
            </div>

            {/* Recent Searches (Mock) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Recent</h3>
                <button className="text-xs font-bold text-atomic-dark hover:underline">Clear All</button>
              </div>
              <div className="space-y-1">
                 {[USERS[4], USERS[5]].map(user => (
                    <div key={`recent_${user.id}`} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 cursor-pointer" onClick={() => onProfileClick(user)}>
                       <div className="flex items-center gap-3">
                          <img src={user.avatar} className="w-10 h-10 rounded-full object-cover opacity-80" />
                          <div className="flex flex-col">
                             <div className="flex items-center gap-1">
                                <span className="font-semibold text-gray-700">{user.name}</span>
                                {user.isVerified && <VerifiedBadge type={user.badgeType} size={14} />}
                             </div>
                          </div>
                       </div>
                       <X size={14} className="text-gray-300" />
                    </div>
                 ))}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
