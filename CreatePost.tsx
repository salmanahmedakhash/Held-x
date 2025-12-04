
import React, { useState, useRef } from 'react';
import { 
  X, 
  Image as ImageIcon, 
  Link as LinkIcon, 
  Camera, 
  Video, 
  ArrowRight,
  Loader2,
  Hash,
  Globe,
  Users,
  Crown,
  ChevronDown,
  Check,
  Code,
  Clock
} from 'lucide-react';
import { User, Post } from '../types';

interface CreatePostProps {
  currentUser: User;
  onBack: () => void;
  onSubmit: (postData: { caption: string; url: string; type: 'image' | 'video'; visibility: 'public' | 'followers' | 'premium'; previewDuration?: number }) => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ currentUser, onBack, onSubmit }) => {
  const [caption, setCaption] = useState('');
  const [mode, setMode] = useState<'upload' | 'link'>('upload');
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [linkInput, setLinkInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [visibility, setVisibility] = useState<'public' | 'followers' | 'premium'>('public');
  const [showVisibilityMenu, setShowVisibilityMenu] = useState(false);
  
  // Premium Preview Duration State
  const [previewDuration, setPreviewDuration] = useState<number>(5); // Default 5 seconds
  const [showDurationPicker, setShowDurationPicker] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const type = file.type.startsWith('video') ? 'video' : 'image';
      setMediaType(type);
      
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setMediaUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLinkPreview = () => {
    if (!linkInput) return;
    const isVideo = linkInput.match(/\.(mp4|webm|mov)$/i);
    setMediaType(isVideo ? 'video' : 'image');
    setMediaUrl(linkInput);
  };

  const handleSubmit = () => {
    if (!mediaUrl) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit({
        caption,
        url: mediaUrl,
        type: mediaType,
        visibility,
        previewDuration: visibility === 'premium' ? previewDuration : undefined
      });
      setIsSubmitting(false);
    }, 800);
  };

  const insertHashtag = () => {
    setCaption(prev => prev + (prev.endsWith(' ') || prev.length === 0 ? '#' : ' #'));
  };

  const insertCodeBlock = () => {
    const codeTemplate = "\n```javascript\n// Your code here\n```\n";
    setCaption(prev => prev + codeTemplate);
  };

  const getVisibilityIcon = () => {
    switch(visibility) {
      case 'followers': return <Users size={12} />;
      case 'premium': return <Crown size={12} className="text-yellow-600" />;
      default: return <Globe size={12} />;
    }
  };

  const getVisibilityLabel = () => {
    switch(visibility) {
      case 'followers': return 'Followers';
      case 'premium': return 'Premium';
      default: return 'Public';
    }
  };

  // Select Premium and Open Duration Picker
  const handlePremiumSelect = () => {
    setVisibility('premium');
    setShowVisibilityMenu(false);
    setShowDurationPicker(true);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col relative animate-in slide-in-from-bottom duration-300">
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-30 px-5 py-4 flex items-center justify-between border-b border-gray-50">
        <button 
          onClick={onBack}
          className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-black hover:bg-gray-100 transition-colors"
        >
          <X size={24} />
        </button>
        <h1 className="text-xl font-bold">New Post</h1>
        <button 
          onClick={handleSubmit}
          disabled={!mediaUrl || isSubmitting}
          className={`px-5 py-2 rounded-full font-bold text-sm transition-all ${
            mediaUrl && !isSubmitting
              ? 'bg-atomic text-black shadow-lg shadow-atomic/20 hover:scale-105' 
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : 'Share'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-10 pt-2">
        
        <div className="px-6 mb-3 flex items-center gap-3 relative z-20">
            <img 
              src={currentUser.avatar} 
              alt="You" 
              className="w-10 h-10 rounded-[14px] object-cover border border-gray-100"
            />
            <div className="flex flex-col items-start">
               <span className="font-bold text-sm text-gray-900">{currentUser.name}</span>
               
               <div className="relative">
                 <button 
                    onClick={() => setShowVisibilityMenu(!showVisibilityMenu)}
                    className={`flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-md transition-all border ${
                      visibility === 'premium' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : 'bg-gray-100 text-gray-600 border-gray-200'
                    }`}
                 >
                    {getVisibilityIcon()}
                    <span>{getVisibilityLabel()}</span>
                    <ChevronDown size={10} strokeWidth={3} />
                 </button>

                 {showVisibilityMenu && (
                   <>
                     <div className="fixed inset-0 z-10" onClick={() => setShowVisibilityMenu(false)} />
                     <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-20 animate-in fade-in zoom-in-95 origin-top-left">
                        <div className="p-1">
                          <button 
                            onClick={() => { setVisibility('public'); setShowVisibilityMenu(false); }}
                            className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
                          >
                             <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-white border border-transparent group-hover:border-gray-200 transition-colors">
                                 <Globe size={16} />
                               </div>
                               <div className="flex flex-col text-left">
                                 <span className="text-sm font-bold text-gray-900">Public</span>
                                 <span className="text-[10px] text-gray-400">Everyone can see</span>
                               </div>
                             </div>
                             {visibility === 'public' && <Check size={16} className="text-atomic-dark" />}
                          </button>

                          <button 
                            onClick={() => { setVisibility('followers'); setShowVisibilityMenu(false); }}
                            className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
                          >
                             <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-white border border-transparent group-hover:border-gray-200 transition-colors">
                                 <Users size={16} />
                               </div>
                               <div className="flex flex-col text-left">
                                 <span className="text-sm font-bold text-gray-900">Followers</span>
                                 <span className="text-[10px] text-gray-400">Only followers</span>
                               </div>
                             </div>
                             {visibility === 'followers' && <Check size={16} className="text-atomic-dark" />}
                          </button>

                          <button 
                            onClick={handlePremiumSelect}
                            className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-yellow-50 transition-colors group"
                          >
                             <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center group-hover:bg-white border border-transparent group-hover:border-yellow-200 transition-colors">
                                 <Crown size={16} className="text-yellow-700" />
                               </div>
                               <div className="flex flex-col text-left">
                                 <span className="text-sm font-bold text-gray-900">Premium</span>
                                 <span className="text-[10px] text-gray-400">Monetize content</span>
                               </div>
                             </div>
                             {visibility === 'premium' && <Check size={16} className="text-yellow-600" />}
                          </button>
                        </div>
                     </div>
                   </>
                 )}
               </div>
            </div>
        </div>

        <div className="px-5 mb-6 relative z-10">
          <div className="relative group">
            <textarea 
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder={visibility === 'premium' ? "Write a teaser for your premium content..." : "What's on your mind? Share your story..."}
              className={`w-full h-40 bg-gray-50 border border-gray-100 rounded-[28px] p-5 text-base resize-none focus:outline-none focus:bg-white focus:ring-4 transition-all placeholder:text-gray-400 font-medium leading-relaxed ${
                 visibility === 'premium' ? 'focus:border-yellow-400/30 focus:ring-yellow-400/10' : 'focus:border-atomic-dark/30 focus:ring-atomic/10'
              }`}
              maxLength={2200}
            />
            
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="flex gap-2">
                    <button 
                      onClick={insertHashtag}
                      className="p-2 rounded-full bg-white border border-gray-200 text-atomic-dark/80 hover:text-atomic-dark hover:border-atomic hover:bg-atomic/5 transition-colors shadow-sm"
                      title="Add Hashtag"
                    >
                       <Hash size={16} strokeWidth={2.5} />
                    </button>
                    <button 
                      onClick={insertCodeBlock}
                      className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-black hover:border-atomic hover:bg-atomic/5 transition-colors shadow-sm"
                      title="Add Code Block"
                    >
                       <Code size={16} strokeWidth={2.5} />
                    </button>
                    {visibility === 'premium' && (
                      <button 
                        onClick={() => setShowDurationPicker(true)}
                        className="p-2 rounded-full bg-yellow-50 border border-yellow-200 text-yellow-700 hover:bg-yellow-100 transition-colors shadow-sm flex items-center gap-1 px-3"
                        title="Edit Preview Duration"
                      >
                         <Clock size={16} strokeWidth={2.5} />
                         <span className="text-xs font-bold">{previewDuration}s</span>
                      </button>
                    )}
                </div>
                
                <span className={`text-[10px] font-bold px-2 py-1 rounded-md border transition-colors ${caption.length > 2000 ? 'text-red-500 border-red-100 bg-red-50' : 'text-gray-300 border-gray-100 bg-white'}`}>
                    {caption.length}/2200
                </span>
            </div>
          </div>
        </div>

        <div className="px-5 mb-6">
          <div className="bg-gray-100 p-1.5 rounded-[20px] flex">
            <button 
              onClick={() => setMode('upload')}
              className={`flex-1 py-3 rounded-[16px] text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                mode === 'upload' ? 'bg-white shadow-sm text-black scale-100' : 'text-gray-500 hover:text-gray-700 scale-95'
              }`}
            >
              <ImageIcon size={18} /> Upload
            </button>
            <button 
              onClick={() => setMode('link')}
              className={`flex-1 py-3 rounded-[16px] text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                mode === 'link' ? 'bg-white shadow-sm text-black scale-100' : 'text-gray-500 hover:text-gray-700 scale-95'
              }`}
            >
              <LinkIcon size={18} /> Link
            </button>
          </div>
        </div>

        <div className="px-5">
          {mode === 'upload' ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`w-full aspect-[4/3] rounded-[32px] border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group relative ${
                mediaUrl ? 'border-transparent p-0 overflow-hidden bg-black' : 'border-gray-200 hover:border-atomic hover:bg-atomic/5'
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileSelect}
                className="hidden"
                accept="image/*,video/*"
              />
              
              {mediaUrl ? (
                <div className="relative w-full h-full animate-in fade-in zoom-in-95 duration-300">
                  {mediaType === 'image' ? (
                    <img 
                      src={mediaUrl} 
                      alt="Preview" 
                      className={`w-full h-full object-contain transition-all duration-500 ${visibility === 'premium' ? 'blur-[2px] opacity-90' : ''}`} 
                    />
                  ) : (
                    <video 
                       src={mediaUrl} 
                       className={`w-full h-full object-contain transition-all duration-500 ${visibility === 'premium' ? 'blur-[2px] opacity-90' : ''}`}
                       controls={visibility !== 'premium'} 
                       muted={visibility === 'premium'}
                       autoPlay={visibility === 'premium'}
                       loop
                    />
                  )}

                  {visibility === 'premium' && (
                     <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
                        <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg mb-2 animate-bounce">
                           <Crown size={24} className="text-black" strokeWidth={2.5} />
                        </div>
                        <span className="text-white font-bold text-shadow-sm mb-1">Premium Preview</span>
                        <span className="text-white/80 text-xs font-medium bg-black/40 px-2 py-0.5 rounded-full">Free Preview: {previewDuration}s</span>
                     </div>
                  )}

                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs font-bold pointer-events-none border border-white/10 z-20">
                    Tap to change
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 bg-white shadow-sm border border-gray-100 rounded-[24px] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Camera size={32} className="text-gray-400 group-hover:text-atomic-dark transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-700">Select Media</h3>
                  <p className="text-sm text-gray-400 font-medium">Photos or Videos</p>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
               <div className="relative">
                 <input 
                    type="text" 
                    value={linkInput}
                    onChange={(e) => setLinkInput(e.target.value)}
                    placeholder="Paste image or video URL here..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-[24px] py-4 pl-5 pr-14 focus:outline-none focus:border-atomic-dark/50 focus:ring-4 focus:ring-atomic/10 focus:bg-white transition-all font-medium"
                 />
                 <button 
                   onClick={handleLinkPreview}
                   className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-atomic rounded-[18px] flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-transform shadow-sm"
                 >
                   <ArrowRight size={20} strokeWidth={2.5} />
                 </button>
               </div>
               
               <div className={`w-full aspect-video bg-gray-50 rounded-[32px] overflow-hidden flex items-center justify-center transition-all duration-500 ${mediaUrl ? 'shadow-lg border border-gray-100' : 'border border-dashed border-gray-200'}`}>
                 {mediaUrl ? (
                    <div className="relative w-full h-full">
                       {mediaType === 'image' ? (
                         <img src={mediaUrl} alt="Preview" className={`w-full h-full object-contain animate-in fade-in ${visibility === 'premium' ? 'blur-[2px] opacity-90' : ''}`} />
                       ) : (
                         <video 
                            src={mediaUrl} 
                            className={`w-full h-full object-contain animate-in fade-in ${visibility === 'premium' ? 'blur-[2px] opacity-90' : ''}`} 
                            controls={visibility !== 'premium'}
                            muted={visibility === 'premium'}
                            autoPlay={visibility === 'premium'}
                            loop
                          />
                       )}
                       {visibility === 'premium' && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
                            <Crown size={32} className="text-yellow-500 drop-shadow-md mb-2" />
                            <span className="text-white font-bold bg-black/20 px-2 rounded backdrop-blur-sm mb-1">Premium Preview</span>
                            <span className="text-white/80 text-xs font-medium bg-black/40 px-2 py-0.5 rounded-full">Free Preview: {previewDuration}s</span>
                        </div>
                       )}
                    </div>
                 ) : (
                   <div className="text-center text-gray-300">
                     <LinkIcon size={40} className="mx-auto mb-3 opacity-50" strokeWidth={1.5} />
                     <p className="text-sm font-bold">Preview will appear here</p>
                   </div>
                 )}
               </div>
            </div>
          )}
        </div>
        
        <div className="px-8 mt-8 pb-8">
           <p className="text-xs text-center text-gray-400 font-medium leading-relaxed bg-gray-50 p-4 rounded-2xl border border-gray-100/50">
             {visibility === 'public' && "Your post is visible to everyone."}
             {visibility === 'followers' && "Only users following you can see this post."}
             {visibility === 'premium' && `Your content will play freely for ${previewDuration} seconds, then lock with a blur for non-premium users.`}
           </p>
        </div>
      </div>

      {/* Duration Picker Modal */}
      {showDurationPicker && (
         <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-5">
            <div className="bg-white rounded-[32px] w-full max-w-xs p-6 shadow-2xl animate-in zoom-in-95 duration-200">
               <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                     <Clock size={24} className="text-yellow-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Preview Duration</h3>
                  <p className="text-sm text-gray-500 mt-1">How long should the video play before locking?</p>
               </div>
               
               <div className="grid grid-cols-3 gap-3 mb-6">
                  {[5, 10, 15, 30, 45, 60].map(seconds => (
                     <button
                        key={seconds}
                        onClick={() => { setPreviewDuration(seconds); setShowDurationPicker(false); }}
                        className={`py-3 rounded-2xl font-bold text-sm border transition-all ${
                           previewDuration === seconds 
                           ? 'bg-atomic text-black border-atomic shadow-md' 
                           : 'bg-gray-50 text-gray-600 border-gray-100 hover:bg-gray-100'
                        }`}
                     >
                        {seconds}s
                     </button>
                  ))}
               </div>
               
               <button 
                  onClick={() => setShowDurationPicker(false)}
                  className="w-full py-3 rounded-full bg-gray-100 text-gray-700 font-bold text-sm hover:bg-gray-200"
               >
                  Cancel
               </button>
            </div>
         </div>
      )}

    </div>
  );
};

export default CreatePost;
