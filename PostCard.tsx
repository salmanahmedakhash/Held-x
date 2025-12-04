
import React, { useState, useRef, useEffect, memo } from 'react';
import { Post, Comment, User } from '../types';
import { Heart, MessageCircle, Share2, MoreVertical, EyeOff, CornerUpLeft, Flag, Maximize2, Lock, Users, Crown, Copy, Check, Eye } from 'lucide-react';
import CommentsModal from './CommentsModal';
import ImageViewer from './ImageViewer';
import VerifiedBadge from './VerifiedBadge';

interface PostCardProps {
  post: Post;
  comments?: Comment[];
  onAddComment?: (text: string, stickerUrl?: string) => void;
  onHide?: () => void;
  onReply?: () => void;
  onInteractionChange?: (isActive: boolean) => void;
  onUserClick?: (user: User) => void;
  isFollowing?: boolean;
  isMe?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({ 
  post, 
  comments = [], 
  onAddComment, 
  onHide, 
  onReply, 
  onInteractionChange,
  onUserClick,
  isFollowing = false,
  isMe = false
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);
  const [triggerHeartAnim, setTriggerHeartAnim] = useState(false);
  const [showComments, setShowComments] = useState(false);
  
  // Menu & Animation States
  const [showMenu, setShowMenu] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Full Screen Viewer State
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Premium / Visibility Logic
  const [isRevealed, setIsRevealed] = useState(false);
  
  const isLockedFollowers = post.visibility === 'followers' && !isFollowing && !isMe;
  
  // PREMIUM PREVIEW LOGIC
  const isPremium = post.visibility === 'premium';
  // If defined, use it, otherwise default to 0 (locked immediately) if not provided
  const previewDuration = post.previewDuration || 0; 
  
  // State to track if the video is currently in "Free Preview" mode
  // It's active if it's premium, not revealed, and time hasn't run out.
  const [isPreviewActive, setIsPreviewActive] = useState(isPremium && !isRevealed);
  const [timeLeft, setTimeLeft] = useState(previewDuration);

  // Determine if we show the overlay (banner/blur).
  // Show if: (It's Premium AND Not Revealed AND Preview has ended) OR (It's Premium AND previewDuration is 0 AND not revealed)
  const showPremiumOverlay = isPremium && !isRevealed && !isPreviewActive;
  
  // This state monitors video time
  const handleTimeUpdate = () => {
    if (!videoRef.current || isRevealed || !isPremium) return;
    
    const current = videoRef.current.currentTime;
    
    // Update countdown for UI
    if (isPreviewActive) {
       const remaining = Math.ceil(previewDuration - current);
       setTimeLeft(remaining > 0 ? remaining : 0);
    }

    // Check if free preview time is over
    if (current >= previewDuration && isPreviewActive) {
       setIsPreviewActive(false);
       videoRef.current.pause();
       setIsPlaying(false);
    }
  };

  useEffect(() => {
    if (onInteractionChange) {
      onInteractionChange(showComments || isViewerOpen);
    }
  }, [showComments, isViewerOpen, onInteractionChange]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLike = () => {
    if (!isLiked) {
      setLikes(prev => prev + 1);
      setTriggerHeartAnim(true);
      setTimeout(() => setTriggerHeartAnim(false), 800);
    } else {
      setLikes(prev => prev - 1);
    }
    setIsLiked(!isLiked);
  };

  const toggleVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLockedFollowers || showPremiumOverlay) return;
    
    if (post.type !== 'video' || !videoRef.current) return;
    
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleHideClick = () => {
    setShowMenu(false);
    setIsExiting(true);
    setTimeout(() => {
      if (onHide) onHide();
    }, 500); 
  };

  const handleReplyClick = () => {
    setShowMenu(false);
    if (onReply) onReply();
  };
  
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const highlightContent = (text: string) => {
    // Split by code blocks first
    const parts = text.split(/(```[\s\S]*?```)/g);
    
    return parts.map((part, i) => {
      // If it's a code block
      if (part.startsWith('```') && part.endsWith('```')) {
        const content = part.slice(3, -3).replace(/^(?:javascript|js|typescript|ts|css|html|python)?\n/, ''); // Remove simple lang tag if present
        
        return (
          <div key={i} className="my-3 relative group">
            <div className="absolute right-2 top-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
               <button 
                 onClick={() => handleCopyCode(content)}
                 className="p-1.5 bg-gray-700 hover:bg-gray-600 rounded-lg text-white/80 hover:text-white transition-colors flex items-center gap-1"
               >
                 {copiedCode === content ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                 <span className="text-[10px] font-mono font-bold">{copiedCode === content ? 'Copied' : 'Copy'}</span>
               </button>
            </div>
            <pre className="bg-[#1e1e1e] text-gray-300 p-4 rounded-xl overflow-x-auto font-mono text-sm leading-relaxed border border-gray-800 shadow-inner">
               <code>{content}</code>
            </pre>
          </div>
        );
      }
      
      // If regular text, split by newlines for paragraph spacing, then highlight hashtags
      return part.split('\n').map((line, lineIdx) => {
         if (line === '') return <br key={`${i}-${lineIdx}`} />;
         
         // Split line by hashtags/mentions
         const words = line.split(/((?:#|@)\w+)/g);
         return (
            <span key={`${i}-${lineIdx}`}>
               {words.map((word, wIdx) => {
                  if (word.startsWith('#') || word.startsWith('@')) {
                    return <span key={wIdx} className="text-atomic-dark font-bold cursor-pointer hover:underline">{word}</span>;
                  }
                  // Check for emojis to apply 3D class (Simple regex for common emojis range)
                  if (/\p{Emoji}/u.test(word) && !word.match(/[a-zA-Z0-9]/)) {
                      return <span key={wIdx} className="emoji-3d">{word}</span>
                  }
                  return word;
               })}
               {lineIdx < part.split('\n').length - 1 && <br />}
            </span>
         );
      });
    });
  };

  const handleContentClick = () => {
    if (!isLockedFollowers && !showPremiumOverlay) {
        setIsViewerOpen(true);
    }
  };

  const handleUnlock = (e: React.MouseEvent) => {
     e.stopPropagation();
     setIsRevealed(true);
     // Stop autoplay if it was playing as a preview
     if (videoRef.current) {
        videoRef.current.pause();
        setIsPlaying(false);
     }
  };

  return (
    <>
      <div 
        className={`glass-panel mb-6 rounded-[36px] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] origin-center shadow-premium ${
          isExiting 
            ? 'opacity-0 scale-90 h-0 mb-0 overflow-hidden translate-y-10' 
            : 'opacity-100 scale-100'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3 px-5 pt-5 relative z-10">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onUserClick && onUserClick(post.user)}
          >
            <div className="relative">
              <div className="p-0.5 bg-white/60 backdrop-blur rounded-[22px] border border-white group-hover:border-atomic transition-colors shadow-sm">
                <img 
                  src={post.user.avatar} 
                  alt={post.user.name} 
                  loading="lazy"
                  className="w-12 h-12 rounded-[20px] object-cover"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                 <h3 className="font-bold text-atomic-text text-base leading-tight mb-0.5 group-hover:text-atomic-dark transition-colors">{post.user.name}</h3>
                 {post.user.isVerified && <VerifiedBadge type={post.user.badgeType} size={18} />}
              </div>
              <div className="flex items-center gap-1.5">
                 <p className="text-gray-400 text-xs font-medium">{post.timeAgo}</p>
                 {isPremium && (
                   <span className="px-1.5 py-0.5 bg-yellow-100 text-yellow-700 text-[10px] font-bold rounded-md border border-yellow-200 flex items-center gap-0.5">
                     <Crown size={10} /> Premium
                   </span>
                 )}
              </div>
            </div>
          </div>
          
          <div className="relative self-start" ref={menuRef}>
            <button 
              onClick={() => setShowMenu(!showMenu)}
              className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-atomic-text hover:bg-white/50 transition-colors"
            >
              <MoreVertical size={20} />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-10 w-48 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl shadow-gray-200/50 border border-white/60 overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-right z-50">
                <div className="p-1.5 flex flex-col gap-0.5">
                  <button 
                    onClick={handleReplyClick}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-atomic/10 flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-black transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-atomic flex items-center justify-center transition-colors text-gray-500 group-hover:text-black">
                         <CornerUpLeft size={16} strokeWidth={2.5} />
                    </div>
                    Replies
                  </button>

                  <button 
                    onClick={handleHideClick}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-gray-50 flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-black transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-gray-200 flex items-center justify-center transition-colors text-gray-500 group-hover:text-black">
                        <EyeOff size={16} strokeWidth={2.5} />
                    </div>
                    Hide
                  </button>

                  <button 
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-red-50 flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors group"
                  >
                     <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-red-100 flex items-center justify-center transition-colors text-gray-500 group-hover:text-red-500">
                        <Flag size={16} strokeWidth={2.5} />
                    </div>
                    Report
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Caption */}
        <div className="px-5 mb-4">
          <div className="text-gray-600 leading-relaxed text-[15px] break-words">
            {highlightContent(post.caption)}
          </div>
        </div>

        {/* Content */}
        <div className="px-1 mb-4">
          <div 
            className="w-full bg-gray-50/50 rounded-[24px] overflow-hidden border border-white/50 flex justify-center items-center relative group cursor-pointer"
            onClick={handleContentClick}
          >
             {post.type === 'image' ? (
              <img 
                src={post.url} 
                alt="Post content" 
                loading="lazy"
                className={`w-full h-auto max-h-[500px] object-contain transition-all duration-700 ${
                  (isLockedFollowers || showPremiumOverlay) ? 'blur-lg scale-105 opacity-90' : 'hover:scale-[1.01]'
                }`} 
              />
            ) : (
              <div className="w-full flex justify-center bg-black/5 relative">
                 <video 
                    ref={videoRef}
                    src={post.url}
                    className={`w-full h-auto max-h-[500px] object-contain transition-all duration-700 ${
                       // If overlay is shown (lock), strong blur. If previewing, clear.
                       (isLockedFollowers || showPremiumOverlay) ? 'blur-lg scale-105 opacity-90' : ''
                    }`}
                    poster={post.thumbnail}
                    loop
                    playsInline
                    muted={isLockedFollowers} // Mute if follower locked
                    autoPlay={isPreviewActive} // Auto-play if preview is active
                    onTimeUpdate={handleTimeUpdate} // Track time for preview
                 />
                 
                 {/* Free Preview Countdown */}
                 {isPreviewActive && !isRevealed && (
                    <div className="absolute top-4 right-4 z-20 bg-atomic/90 text-black px-3 py-1.5 rounded-full text-xs font-bold border-2 border-white/20 shadow-lg animate-pulse">
                       Free Preview: {timeLeft}s
                    </div>
                 )}
                 
                 {!isLockedFollowers && !showPremiumOverlay && (
                   <div 
                     className={`absolute inset-0 flex items-center justify-center bg-black/10 z-10 transition-opacity duration-300 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}
                     onClick={toggleVideo}
                   >
                      <div className="w-16 h-16 rounded-full bg-atomic/90 flex items-center justify-center pl-1 backdrop-blur-sm shadow-xl transition-transform hover:scale-110">
                         <div className={`w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-black border-b-[10px] border-b-transparent ml-1 ${isPlaying ? 'hidden' : 'block'}`}></div>
                         <div className={`flex gap-1.5 ${isPlaying ? 'block' : 'hidden'}`}>
                           <div className="w-1.5 h-5 bg-black rounded-full"></div>
                           <div className="w-1.5 h-5 bg-black rounded-full"></div>
                         </div>
                      </div>
                   </div>
                 )}
                 
                 {!isLockedFollowers && !showPremiumOverlay && (
                   <button className="absolute bottom-3 right-3 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={16} />
                   </button>
                 )}
              </div>
            )}

            {showPremiumOverlay && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center overflow-hidden animate-in fade-in duration-500">
                 {/* Reduced overlay opacity so video is clearer */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/5 opacity-30 animate-pulse"></div>

                 <div className="bg-black/80 backdrop-blur-md p-6 rounded-[32px] flex flex-col items-center text-center shadow-2xl border border-white/10 relative overflow-hidden max-w-[80%]">
                    <div className="absolute inset-0 badge-shine opacity-20"></div>
                    <Crown size={40} className="text-atomic mb-3 animate-bounce" strokeWidth={2} />
                    
                    <h3 className="text-white font-bold text-lg mb-1">
                      {isMe ? "Your Premium Post" : "Premium Content"}
                    </h3>
                    
                    <p className="text-white/60 text-xs font-medium mb-4">
                      {isMe ? "This is how users see your content after preview." : "Preview ended. Unlock to continue watching."}
                    </p>
                    
                    <button 
                      onClick={handleUnlock}
                      className="bg-atomic text-black px-6 py-2.5 rounded-full text-sm font-bold hover:scale-105 active:scale-95 transition-transform flex items-center gap-2"
                    >
                       {isMe ? (
                         <><Eye size={16} /> Reveal Content</>
                       ) : (
                         "Unlock Full Video"
                       )}
                    </button>
                 </div>
              </div>
            )}

            {isLockedFollowers && !showPremiumOverlay && (
               <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm">
                  <div className="bg-white p-6 rounded-[32px] flex flex-col items-center text-center shadow-xl">
                    <Users size={40} className="text-gray-900 mb-3" />
                    <h3 className="text-gray-900 font-bold text-lg mb-1">Followers Only</h3>
                    <p className="text-gray-500 text-xs font-medium mb-4">Follow @{post.user.username} to see this post</p>
                    <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-gray-800 transition-colors">
                       Follow
                    </button>
                  </div>
               </div>
            )}

          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mb-3 px-5">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleLike}
              className="flex items-center gap-2 group -ml-1 rounded-full hover:bg-gray-50 transition-colors"
            >
              <div className={`${triggerHeartAnim ? 'animate-like-burst' : ''} transition-transform duration-200 ${isLiked ? 'text-red-500' : 'text-gray-900'}`}>
                <Heart 
                  size={28} 
                  fill={isLiked ? "currentColor" : "none"} 
                  strokeWidth={isLiked ? 0 : 2}
                />
              </div>
              <span className="font-bold text-base text-atomic-text min-w-[20px]">
                {likes}
              </span>
            </button>

            <button 
              onClick={() => setShowComments(true)}
              className="flex items-center gap-2 group rounded-full hover:bg-gray-50 transition-colors"
            >
              <MessageCircle size={28} className="text-gray-900 group-hover:text-atomic-dark transition-colors" />
              <span className="font-bold text-base text-atomic-text">{post.comments}</span>
            </button>
          </div>

          <button className="flex items-center gap-2 bg-gray-100/80 px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">
              <Share2 size={20} className="text-gray-900" />
              <span className="font-bold text-xs uppercase tracking-wide">Share</span>
          </button>
        </div>
      </div>

      <CommentsModal 
        isOpen={showComments} 
        onClose={() => setShowComments(false)} 
        post={post}
        comments={comments}
        onAddComment={onAddComment}
        onUserClick={onUserClick}
      />

      {isViewerOpen && (
        <ImageViewer 
          url={post.url} 
          type={post.type} 
          onClose={() => setIsViewerOpen(false)} 
        />
      )}
    </>
  );
};

export default memo(PostCard);
