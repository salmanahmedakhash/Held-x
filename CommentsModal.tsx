
import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Heart, Smile, MessageSquare, Sticker as StickerIcon } from 'lucide-react';
import { Post, Comment, User, Sticker } from '../types';
import VerifiedBadge from './VerifiedBadge';
import { STICKERS } from '../constants';

interface CommentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post;
  comments: Comment[];
  onAddComment?: (text: string, stickerUrl?: string) => void;
  onUserClick?: (user: User) => void;
}

const CommentsModal: React.FC<CommentsModalProps> = ({ isOpen, onClose, post, comments, onAddComment, onUserClick }) => {
  const [newComment, setNewComment] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set());
  const [showStickerPicker, setShowStickerPicker] = useState(false);
  const commentsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
      // Initialize liked set based on props
      const initialLiked = new Set<string>();
      comments.forEach(c => { if(c.isLiked) initialLiked.add(c.id); });
      setLikedComments(initialLiked);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 350); // Fast exit
      document.body.style.overflow = 'unset';
      setShowStickerPicker(false);
      return () => clearTimeout(timer);
    }
  }, [isOpen, comments]);

  const handleLikeComment = (commentId: string) => {
    setLikedComments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(commentId)) {
        newSet.delete(commentId);
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });
  };

  const handlePostComment = (e?: React.FormEvent) => {
    if(e) e.preventDefault();
    if (!newComment.trim() || !onAddComment) return;

    onAddComment(newComment);
    setNewComment('');
    setShowStickerPicker(false);
    
    // Scroll to bottom
    setTimeout(() => {
      commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSendSticker = (stickerUrl: string) => {
    if (!onAddComment) return;
    onAddComment('', stickerUrl);
    setShowStickerPicker(false);
     setTimeout(() => {
      commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleAvatarClick = (user: User) => {
    onClose(); // Close modal first
    if (onUserClick) {
      setTimeout(() => onUserClick(user), 300); // Wait for modal animation
    }
  };

  if (!isVisible && !isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-end justify-center sm:items-center pointer-events-none`}>
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 pointer-events-auto ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />

      {/* Modal Sheet */}
      <div 
        className={`bg-white/95 backdrop-blur-xl w-full sm:w-[450px] h-[85vh] sm:h-[750px] sm:rounded-3xl rounded-t-[36px] shadow-2xl flex flex-col pointer-events-auto transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] transform ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}
      >
        {/* Drag Handle */}
        <div className="w-full flex justify-center pt-4 pb-2" onClick={onClose}>
            <div className="w-12 h-1.5 bg-gray-300/50 rounded-full cursor-pointer hover:bg-gray-400 transition-colors"></div>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-6 pb-4 border-b border-gray-100/50">
          <div className="flex flex-col">
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">Comments</h2>
            <p className="text-xs text-gray-500 font-medium">{comments.length} comments</p>
          </div>
          <button onClick={onClose} className="p-2 -mr-2 text-gray-400 hover:text-black bg-gray-50 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {comments.length > 0 ? (
            comments.map((comment) => {
              const isLiked = likedComments.has(comment.id) || comment.isLiked;
              const likeCount = comment.likes + (likedComments.has(comment.id) && !comment.isLiked ? 1 : 0) - (!likedComments.has(comment.id) && comment.isLiked ? 1 : 0);
              
              return (
                <div key={comment.id} className="flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {/* Avatar */}
                  <img 
                    src={comment.user.avatar} 
                    alt={comment.user.name} 
                    onClick={() => handleAvatarClick(comment.user)}
                    className="w-10 h-10 rounded-[14px] object-cover border border-white shadow-sm flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                  />
                  
                  <div className="flex-1 group">
                    {/* Bubble */}
                    <div className={`${comment.stickerUrl ? 'bg-transparent' : 'bg-white/60'} rounded-2xl rounded-tl-none px-4 py-3 relative border ${comment.stickerUrl ? 'border-transparent' : 'border-gray-100'} shadow-sm`}>
                        <div className="flex justify-between items-start mb-1">
                            <div 
                              className="flex items-center gap-1 cursor-pointer hover:underline"
                              onClick={() => handleAvatarClick(comment.user)}
                            >
                                <span className="text-sm font-bold text-gray-900">{comment.user.name}</span>
                                {comment.user.isVerified && <VerifiedBadge type={comment.user.badgeType} size={12} />}
                            </div>
                            <span className="text-[10px] text-gray-400 font-medium">{comment.timeAgo}</span>
                        </div>
                        
                        {comment.stickerUrl ? (
                          <div className="mt-1 sticker-enter">
                             <img src={comment.stickerUrl} alt="Sticker" className="w-24 h-24 object-contain drop-shadow-md hover:scale-110 transition-transform duration-300" />
                          </div>
                        ) : (
                          <p className="text-sm text-gray-700 leading-snug font-medium emoji-3d-text">
                            {/* Simple text processing to find emojis and wrap them would ideally happen here, relying on global CSS for now */}
                            {comment.text}
                          </p>
                        )}
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-4 mt-1.5 ml-2">
                         <button className="text-xs font-bold text-gray-400 hover:text-atomic-dark transition-colors">Reply</button>
                         <div className="flex items-center gap-1">
                            <button 
                                onClick={() => handleLikeComment(comment.id)}
                                className={`p-1 transition-transform active:scale-75 flex items-center gap-1 ${isLiked ? 'text-red-500' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <Heart size={14} fill={isLiked ? "currentColor" : "none"} strokeWidth={isLiked ? 0 : 2} />
                            </button>
                            {likeCount > 0 && (
                                <span className="text-[10px] text-gray-400 font-bold">{likeCount}</span>
                            )}
                         </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50 pb-20">
              <MessageSquare size={48} className="text-gray-300 mb-4" />
              <p className="text-gray-900 font-bold">No comments yet</p>
              <p className="text-sm text-gray-500">Be the first to start the conversation.</p>
            </div>
          )}
          <div ref={commentsEndRef} />
        </div>

        {/* Sticker Picker */}
        {showStickerPicker && (
          <div className="h-48 overflow-y-auto bg-gray-50/80 border-t border-gray-100 p-4 grid grid-cols-4 gap-4 animate-in slide-in-from-bottom duration-300">
            {STICKERS.map(sticker => (
              <button 
                key={sticker.id}
                onClick={() => handleSendSticker(sticker.url)}
                className="aspect-square flex items-center justify-center hover:bg-white hover:scale-110 rounded-xl transition-all cursor-pointer"
              >
                <img src={sticker.url} alt={sticker.name} className="w-16 h-16 object-contain drop-shadow-sm" />
              </button>
            ))}
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 border-t border-gray-100 bg-white/80 backdrop-blur-xl pb-8 sm:pb-4 relative z-10 shadow-[0_-5px_30px_rgba(0,0,0,0.02)]">
            <form onSubmit={handlePostComment} className="relative flex items-center gap-2">
                <div className="flex-1 relative bg-gray-50/80 border border-transparent hover:border-gray-200 focus-within:bg-white focus-within:border-atomic-dark/50 focus-within:ring-4 focus-within:ring-atomic/10 rounded-[28px] transition-all duration-300 flex items-center pr-1 shadow-inner-light">
                    
                    {/* Emoji Button */}
                    <button 
                        type="button" 
                        className="p-3 text-gray-400 hover:text-yellow-500 hover:bg-yellow-50 rounded-full transition-colors ml-1"
                    >
                      <Smile size={22} strokeWidth={2} />
                    </button>

                    {/* Sticker Button */}
                    <button 
                        type="button" 
                        onClick={() => setShowStickerPicker(!showStickerPicker)}
                        className={`p-2 rounded-full transition-colors ${showStickerPicker ? 'bg-atomic/20 text-atomic-dark' : 'text-gray-400 hover:text-atomic-dark hover:bg-atomic/5'}`}
                    >
                      <StickerIcon size={22} strokeWidth={2} />
                    </button>
                    
                    <input
                        type="text"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Add a comment..."
                        className="w-full bg-transparent text-[15px] border-none focus:ring-0 py-3.5 px-2 placeholder:text-gray-400 text-gray-900 font-medium leading-relaxed"
                    />
                    
                    {/* Send Button */}
                     <button 
                        type="submit"
                        disabled={!newComment.trim()}
                        className={`p-2.5 rounded-full mb-0.5 mr-0.5 transition-all duration-300 flex items-center justify-center ${
                            newComment.trim() 
                            ? 'bg-atomic text-black shadow-lg shadow-atomic/20 hover:scale-110 active:scale-90 rotate-0' 
                            : 'bg-transparent text-gray-300 scale-90 rotate-45'
                        }`}
                    >
                        <Send size={20} strokeWidth={2.5} className={newComment.trim() ? "ml-0.5" : ""} />
                    </button>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default CommentsModal;
