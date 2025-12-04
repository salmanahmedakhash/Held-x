
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  MoreVertical, 
  QrCode, 
  ExternalLink, 
  ImageOff, 
  Plus,
  BadgeCheck,
  MessageSquare,
  Settings,
  LogOut,
  User as UserIcon,
  UserPlus,
  Check,
  X,
  Mail
} from 'lucide-react';
import { User, Post, Comment } from '../types';
import PostCard from './PostCard';
import EditProfile from './EditProfile';
import { USERS } from '../constants'; // For displaying list of users
import VerifiedBadge from './VerifiedBadge';

interface ProfilePageProps {
  user: User; // The user profile being viewed
  currentUser: User; // The currently logged-in user
  posts: Post[];
  repliedPosts?: Post[];
  allComments: Record<string, Comment[]>;
  onAddComment: (postId: string, text: string) => void;
  onBack: () => void;
  onInteractionChange?: (isActive: boolean) => void;
  onUpdateUser: (updatedFields: Partial<User>) => void;
  onUserClick?: (user: User) => void;
  isFollowing?: boolean;
  onFollow?: () => void;
  followingList?: string[]; // IDs of users the current user follows
  onVerifyClick?: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ 
  user: propUser, 
  currentUser,
  posts, 
  repliedPosts = [], 
  allComments, 
  onAddComment, 
  onBack, 
  onInteractionChange,
  onUpdateUser,
  onUserClick,
  isFollowing = false,
  onFollow,
  followingList = [],
  onVerifyClick
}) => {
  // Local user state for immediate UI feedback, but syncs with props
  const [user, setUser] = useState(propUser);
  const [activeTab, setActiveTab] = useState<'posts' | 'replies' | 'articles' | 'media'>('posts');
  const [bio, setBio] = useState('');
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [editValue, setEditValue] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  
  const [showFollowingModal, setShowFollowingModal] = useState(false);

  // Sync with prop when user changes (e.g. searching someone else)
  useEffect(() => {
    setUser(propUser);
    setActiveTab('posts'); // Reset tab when viewing new user
  }, [propUser]);

  // Hide Bottom Navigation when any overlay (Menu, Editing, Following) is active
  useEffect(() => {
    if (onInteractionChange) {
      onInteractionChange(isMenuOpen || showFollowingModal || isEditingProfile);
    }
  }, [isMenuOpen, showFollowingModal, isEditingProfile, onInteractionChange]);

  // Check if we are viewing our own profile
  const isMe = user.id === currentUser.id;

  // Filter posts for the specific user
  const userPosts = posts.filter(p => p.user.id === user.id);
  const hasPosts = userPosts.length > 0;
  const hasReplies = repliedPosts.length > 0;

  const handleEditBio = () => {
    if (isMe) {
      setEditValue(bio);
      setIsEditingBio(true);
    }
  };

  const handleSaveBio = () => {
    setBio(editValue);
    setIsEditingBio(false);
  };

  const handleProfileUpdate = (updatedFields: Partial<User>) => {
    // Update local state immediately
    setUser(prev => ({ ...prev, ...updatedFields }));
    // Update Global State in App.tsx
    onUpdateUser(updatedFields);
    setIsEditingProfile(false);
  };

  // Get list of actual user objects for following list
  const getFollowingUsers = () => {
    if (!followingList) return [];
    return USERS.filter(u => followingList.includes(u.id));
  };

  if (isEditingProfile) {
    return (
      <EditProfile 
        user={user} 
        onBack={() => setIsEditingProfile(false)} 
        onSave={handleProfileUpdate}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white pb-24 font-sans relative animate-in slide-in-from-right duration-300">
      {/* 1. Header / Cover */}
      <div className="relative h-44 bg-gray-100 overflow-hidden">
        {user.coverPhoto ? (
          <img src={user.coverPhoto} alt="Cover" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-emerald-400 to-teal-500" />
        )}
        
        <div className="absolute top-0 left-0 right-0 p-4 pt-4 flex justify-between items-center z-10">
          <button 
            onClick={onBack}
            className="w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/30 transition-colors shadow-sm"
          >
            <ArrowLeft size={20} />
          </button>
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/30 transition-colors shadow-sm"
          >
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* 2. Profile Info Section */}
      <div className="px-5 relative">
        
        {/* === LAYOUT FOR OTHER USERS (Structure match) === */}
        {!isMe ? (
           <>
              <div className="flex items-end -mt-10 mb-3">
                 {/* Avatar */}
                 <div className="relative z-10">
                    <div className="w-24 h-24 rounded-[32px] bg-white p-1.5 shadow-sm">
                       <img 
                          src={user.avatar} 
                          alt={user.name} 
                          className="w-full h-full rounded-[24px] object-cover border border-gray-100" 
                       />
                    </div>
                 </div>
                 
                 {/* Stats next to avatar */}
                 <div className="ml-4 mb-3 flex items-center gap-4 text-sm font-bold text-gray-900">
                    <span>
                       <span className="font-extrabold text-black">1.2k</span> Followers
                    </span>
                    <span className="text-gray-300">|</span>
                    <span>
                       <span className="font-extrabold text-black">450</span> Following
                    </span>
                 </div>
              </div>

              {/* Name & Bio Block */}
              <div className="flex justify-between items-start mb-6">
                 <div className="flex-1 pr-2">
                    <h1 className="text-2xl font-extrabold text-black leading-tight tracking-tight mb-1">
                      {user.name}
                    </h1>
                    <div className="flex items-center gap-2 mb-2">
                       <p className="text-gray-500 font-semibold text-sm">@{user.username}</p>
                       <span className="text-gray-300">|</span>
                       <span className="text-emerald-600 font-bold text-[11px] uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100/50">Public</span>
                       {user.isVerified && <VerifiedBadge type={user.badgeType} size={16} />}
                    </div>
                    
                    {/* Bio */}
                    {bio ? (
                       <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap font-medium">{bio}</p>
                    ) : (
                       <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap font-medium">
                          Design enthusiast & creative mind. Exploring the atomic world of AI. 🎨✨
                       </p>
                    )}
                 </div>

                 {/* QR Button Floating Right */}
                 <button className="w-10 h-10 rounded-[16px] bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-all flex-shrink-0">
                    <QrCode size={20} strokeWidth={2} />
                 </button>
              </div>

              {/* Two Buttons Row */}
              <div className="flex gap-3 mb-8">
                 <button 
                   onClick={(e) => { e.stopPropagation(); onFollow && onFollow(); }}
                   className={`flex-1 py-3 rounded-[20px] font-bold text-sm shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${
                     isFollowing 
                       ? 'bg-white border-2 border-gray-200 text-black hover:bg-red-50 hover:border-red-100 hover:text-red-500' 
                       : 'bg-atomic text-black hover:bg-atomic-dark shadow-atomic/20'
                   }`}
                 >
                   {isFollowing ? 'Following' : 'Follow'}
                 </button>
                 
                 <button className="flex-1 py-3 rounded-[20px] font-bold text-sm border-2 border-gray-200 text-black bg-white hover:bg-gray-50 active:scale-95 transition-all flex items-center justify-center gap-2">
                    Message
                 </button>
              </div>
           </>
        ) : (
           /* === LAYOUT FOR CURRENT USER (Original Optimized) === */
           <>
              {/* Row: Avatar + Verify + Stats */}
              <div className="flex justify-between items-end -mt-10 mb-4">
                {/* Avatar (Left) */}
                <div className="relative">
                  <div className="w-28 h-28 rounded-[32px] bg-white p-1.5 shadow-sm">
                    <img 
                      src={user.avatar} 
                      alt={user.name} 
                      className="w-full h-full rounded-[24px] object-cover border border-gray-100" 
                    />
                  </div>
                </div>
                
                {/* Right Side Info */}
                <div className="flex flex-col items-end gap-2 mb-2">
                  <button 
                    onClick={onVerifyClick}
                    className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm hover:bg-emerald-100 transition-colors"
                  >
                    <VerifiedBadge type="blue" size={14} />
                    <span>Verify Now</span>
                  </button>

                  <div className="flex items-center gap-3 text-sm text-gray-500 font-medium bg-white/80 px-2 py-1 rounded-lg">
                    <span><strong className="text-black text-base font-bold">1.2k</strong> Followers</span>
                    <span className="w-[1px] h-3 bg-gray-300"></span>
                    <span 
                      onClick={() => setShowFollowingModal(true)}
                      className="cursor-pointer hover:opacity-70"
                    >
                      <strong className="text-black text-base font-bold">
                         {followingList.length}
                      </strong> Following
                    </span>
                  </div>
                </div>
              </div>

              {/* Name/Bio + Action Buttons */}
              <div className="flex justify-between items-start mb-8">
                <div className="flex-1 pr-4">
                  <div className="flex items-center gap-2">
                    <h1 className="text-3xl font-extrabold text-black leading-tight tracking-tight">{user.name}</h1>
                    {user.isVerified && <VerifiedBadge type={user.badgeType} size={24} className="mt-1" />}
                  </div>
                  <div className="flex items-center gap-2 mt-1.5 mb-3">
                    <p className="text-gray-500 font-semibold text-sm">@{user.username}</p>
                    <span className="text-gray-300">|</span>
                    <span className="text-emerald-600 font-bold text-[11px] uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100/50">Public</span>
                  </div>
                  
                  {isEditingBio ? (
                    <div className="mt-2 animate-in fade-in duration-200">
                      <textarea
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        placeholder="Write something about yourself..."
                        className="w-full text-sm p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-atomic-dark focus:ring-2 focus:ring-atomic/20 bg-gray-50 resize-none transition-all font-medium"
                        rows={3}
                        autoFocus
                      />
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={handleSaveBio}
                          className="flex-1 bg-atomic text-black py-2 rounded-lg text-xs font-bold hover:brightness-95 transition-colors shadow-sm"
                        >
                          Save Bio
                        </button>
                        <button
                          onClick={() => setIsEditingBio(false)}
                          className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-lg text-xs font-bold hover:bg-gray-200 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div 
                      onClick={handleEditBio}
                      className="group rounded-lg -ml-2 p-2 transition-colors cursor-pointer hover:bg-gray-50"
                    >
                      {bio ? (
                        <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap font-medium">{bio}</p>
                      ) : (
                        <p className="text-gray-400 text-sm font-semibold group-hover:text-atomic-dark transition-colors flex items-center gap-1">
                          <Plus size={14} /> Add Bio...
                        </p>
                      )}
                    </div>
                  )}
                </div>
                
                {/* Action Buttons (QR/Share) */}
                <div className="flex flex-col gap-3 mt-1.5">
                   <button className="w-12 h-12 rounded-[18px] bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-100 hover:scale-105 transition-all">
                     <QrCode size={22} strokeWidth={2} />
                   </button>
                   <button className="w-12 h-12 rounded-[18px] bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-100 hover:scale-105 transition-all">
                     <ExternalLink size={22} strokeWidth={2} />
                   </button>
                </div>
              </div>
           </>
        )}

        {/* 3. Tabs */}
        <div className="flex items-center justify-between border-b border-gray-100 mb-8 z-20 pt-2">
          {[
            { id: 'posts', label: 'Posts' },
            { id: 'replies', label: 'Replies' },
            { id: 'articles', label: 'Articles' },
            { id: 'media', label: 'Media' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 px-2 text-sm font-bold relative transition-colors ${
                activeTab === tab.id ? 'text-black' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-atomic rounded-t-full shadow-[0_-2px_8px_rgba(223,255,0,0.5)]" />
              )}
            </button>
          ))}
        </div>

        {/* 4. Content / Empty State */}
        <div className="min-h-[300px]">
          {activeTab === 'posts' && (
            <>
              {hasPosts ? (
                <div className="space-y-4">
                  {userPosts.map(post => (
                    <PostCard 
                      key={post.id} 
                      post={post} 
                      comments={allComments[post.id] || []}
                      onAddComment={(text) => onAddComment(post.id, text)}
                      onInteractionChange={onInteractionChange} 
                      onUserClick={onUserClick}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="w-28 h-28 bg-gray-50 rounded-[36px] flex items-center justify-center mb-6 shadow-inner">
                    <ImageOff size={48} className="text-gray-300" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-black mb-2">No Post Available</h3>
                  <p className="text-gray-400 text-base max-w-[240px] mb-8 leading-relaxed font-medium">
                    {isMe ? "When you share photos and videos, they'll appear here." : "This user hasn't posted anything yet."}
                  </p>
                  
                  {isMe && (
                    <button className="flex items-center gap-2 bg-atomic text-black px-8 py-4 rounded-[20px] font-bold text-sm shadow-lg shadow-atomic/20 hover:scale-105 active:scale-95 transition-all duration-300">
                      <Plus size={20} strokeWidth={3} />
                      Create a Post
                    </button>
                  )}
                </div>
              )}
            </>
          )}

          {activeTab === 'replies' && (
             <>
               {isMe && hasReplies ? (
                  <div className="space-y-4">
                     <p className="text-xs text-gray-400 font-bold uppercase tracking-wider px-2 mb-3">Posts replied to or saved</p>
                     {repliedPosts.map(post => (
                        <PostCard 
                          key={post.id} 
                          post={post} 
                          comments={allComments[post.id] || []}
                          onAddComment={(text) => onAddComment(post.id, text)}
                          onInteractionChange={onInteractionChange}
                          onUserClick={onUserClick}
                        />
                     ))}
                  </div>
               ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="w-24 h-24 bg-gray-50 rounded-[30px] flex items-center justify-center mb-5">
                          <MessageSquare size={40} className="text-gray-300" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-lg font-bold text-black mb-2">No Replies Yet</h3>
                      <p className="text-gray-400 text-sm max-w-[220px] mb-8 leading-relaxed font-medium">
                         Nothing to see here.
                      </p>
                  </div>
               )}
             </>
          )}
          
          {(activeTab !== 'posts' && activeTab !== 'replies') && (
             <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400">
                <p className="font-medium">No {activeTab} yet.</p>
             </div>
          )}
        </div>
      </div>

      {/* Menu Modal (Only show edit for current user, otherwise simplified menu) */}
      {isMenuOpen && (
        <>
          <div 
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-[32px] p-6 pb-10 shadow-2xl animate-in slide-in-from-bottom duration-300 md:absolute md:bottom-0 md:w-full">
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-8" />
            
            <div className="flex flex-col gap-2">
              {isMe ? (
                // Current User Menu
                <>
                  <button 
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsEditingProfile(true);
                    }}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors w-full text-left group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-white group-hover:shadow-md transition-all">
                      <UserIcon size={24} className="text-gray-900" />
                    </div>
                    <span className="text-lg font-bold text-gray-900">Edit Profile</span>
                  </button>

                  <button className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors w-full text-left group">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-white group-hover:shadow-md transition-all">
                      <Settings size={24} className="text-gray-900" />
                    </div>
                    <span className="text-lg font-bold text-gray-900">Settings</span>
                  </button>

                  <div className="h-[1px] bg-gray-100 my-2" />

                  <button className="flex items-center gap-4 p-4 rounded-2xl hover:bg-red-50 transition-colors w-full text-left group">
                    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-white group-hover:shadow-md transition-all">
                      <LogOut size={24} className="text-red-500" />
                    </div>
                    <span className="text-lg font-bold text-red-500">Log Out</span>
                  </button>
                </>
              ) : (
                 // Other User Menu
                 <>
                   <button className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors w-full text-left group">
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-white group-hover:shadow-md transition-all">
                        <ExternalLink size={24} className="text-gray-900" />
                      </div>
                      <span className="text-lg font-bold text-gray-900">Share Profile</span>
                   </button>
                   <button className="flex items-center gap-4 p-4 rounded-2xl hover:bg-red-50 transition-colors w-full text-left group">
                      <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-white group-hover:shadow-md transition-all">
                        <ImageOff size={24} className="text-red-500" />
                      </div>
                      <span className="text-lg font-bold text-red-500">Block User</span>
                   </button>
                 </>
              )}
            </div>
          </div>
        </>
      )}

      {/* Following List Modal */}
      {showFollowingModal && (
        <>
           <div 
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setShowFollowingModal(false)}
          />
          <div className="fixed inset-x-0 bottom-0 top-20 z-[60] bg-white rounded-t-[32px] p-0 shadow-2xl animate-in slide-in-from-bottom duration-300 flex flex-col">
             {/* Header */}
             <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-xl font-bold">Following</h3>
                <button onClick={() => setShowFollowingModal(false)} className="p-2 bg-gray-50 rounded-full hover:bg-gray-100">
                   <X size={20} />
                </button>
             </div>
             
             {/* List */}
             <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {getFollowingUsers().length > 0 ? (
                  getFollowingUsers().map(u => (
                    <div key={u.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-2xl cursor-pointer" onClick={() => { setShowFollowingModal(false); onUserClick && onUserClick(u); }}>
                       <div className="flex items-center gap-3">
                          <img src={u.avatar} className="w-12 h-12 rounded-[16px] object-cover bg-gray-100" />
                          <div>
                             <div className="flex items-center gap-1">
                                <span className="font-bold">{u.name}</span>
                                {u.isVerified && <VerifiedBadge type={u.badgeType} size={14} />}
                             </div>
                             <p className="text-xs text-gray-500 font-medium">@{u.username}</p>
                          </div>
                       </div>
                       <button className="px-4 py-1.5 bg-gray-100 rounded-full text-xs font-bold hover:bg-gray-200">Following</button>
                    </div>
                  ))
                ) : (
                   <div className="text-center py-20 text-gray-400">
                      <p>You aren't following anyone yet.</p>
                   </div>
                )}
             </div>
          </div>
        </>
      )}

    </div>
  );
};

export default ProfilePage;
