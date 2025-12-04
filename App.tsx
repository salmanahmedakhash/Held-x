
import React, { useState, useEffect } from 'react';
import { Bell, Search } from 'lucide-react';
import { CURRENT_USER, POSTS, STORIES, COMMENTS } from './constants';
import Stories from './components/Stories';
import PostCard from './components/PostCard';
import BottomNav from './components/BottomNav';
import ProfilePage from './components/ProfilePage';
import CreatePost from './components/CreatePost';
import SearchPage from './components/SearchPage';
import VerificationPage from './components/VerificationPage';
import { Post, Comment, User } from './types';

function App() {
  // Global User State (Allows editing to reflect everywhere)
  const [currentUser, setCurrentUser] = useState<User>(CURRENT_USER);
  
  const [currentView, setCurrentView] = useState<'home' | 'profile' | 'create' | 'search' | 'verification'>('home');
  const [viewingUser, setViewingUser] = useState<User>(currentUser);
  
  // Initialize posts
  const [posts, setPosts] = useState<Post[]>(POSTS);
  
  // Centralized Comments State
  const [allComments, setAllComments] = useState<Record<string, Comment[]>>(() => {
    const initial: Record<string, Comment[]> = {};
    POSTS.forEach(post => {
      initial[post.id] = COMMENTS.map((c, index) => ({
        ...c, 
        id: `c_${post.id}_${index}` 
      })); 
    });
    return initial;
  });
  
  const [hiddenPostIds, setHiddenPostIds] = useState<Set<string>>(new Set());
  const [repliedPostIds, setRepliedPostIds] = useState<Set<string>>(new Set());
  // Following State: Set of user IDs that currentUser follows
  const [followingIds, setFollowingIds] = useState<Set<string>>(new Set(['u2', 'u3', 'u6'])); // Initial mock following

  const [isInteractionActive, setIsInteractionActive] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Scroll handler for Top Header
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 10) {
        setIsHeaderVisible(true);
        setLastScrollY(currentScrollY);
        return;
      }
      if (Math.abs(currentScrollY - lastScrollY) > 5) {
        setIsHeaderVisible(currentScrollY <= lastScrollY);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // --- ACTIONS ---

  // 1. Navigate to any user's profile
  const navigateToProfile = (user: User) => {
    // If navigating to self, ensure we use the latest state
    const userToView = user.id === currentUser.id ? currentUser : user;
    setViewingUser(userToView);
    setCurrentView('profile');
    window.scrollTo(0, 0);
  };

  // 2. Real-time Profile Update
  const handleUserUpdate = (updatedFields: Partial<User>) => {
    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);
    
    // Also update the viewingUser if we are looking at ourself
    if (viewingUser.id === currentUser.id) {
      setViewingUser(updatedUser);
    }

    // Update all posts authored by this user to reflect new name/avatar
    setPosts(prevPosts => prevPosts.map(post => 
      post.user.id === currentUser.id ? { ...post, user: updatedUser } : post
    ));

    // Update comments authored by this user
    setAllComments(prevComments => {
      const newComments = { ...prevComments };
      Object.keys(newComments).forEach(postId => {
        newComments[postId] = newComments[postId].map(comment => 
          comment.user.id === currentUser.id ? { ...comment, user: updatedUser } : comment
        );
      });
      return newComments;
    });
  };

  const handleHidePost = (postId: string) => {
    setHiddenPostIds(prev => {
      const newSet = new Set(prev);
      newSet.add(postId);
      return newSet;
    });
  };

  const handleReplyPost = (postId: string) => {
    setRepliedPostIds(prev => {
      const newSet = new Set(prev);
      newSet.add(postId);
      return newSet;
    });
    navigateToProfile(currentUser);
  };
  
  const handleAddComment = (postId: string, text: string) => {
    const newComment: Comment = {
      id: `new_${Date.now()}_${Math.random()}`,
      user: currentUser,
      text: text,
      likes: 0,
      timeAgo: 'Just now',
      isLiked: false
    };

    setAllComments(prev => ({
      ...prev,
      [postId]: [...(prev[postId] || []), newComment]
    }));

    setPosts(prev => prev.map(p => 
      p.id === postId ? { ...p, comments: p.comments + 1 } : p
    ));
  };
  
  const handleCreatePost = (postData: { caption: string; url: string; type: 'image' | 'video', visibility: 'public' | 'followers' | 'premium', previewDuration?: number }) => {
    const newPost: Post = {
      id: `p_new_${Date.now()}`,
      user: currentUser,
      type: postData.type,
      url: postData.url,
      caption: postData.caption,
      likes: 0,
      comments: 0,
      timeAgo: 'Just now',
      visibility: postData.visibility,
      previewDuration: postData.previewDuration
    };
    
    setAllComments(prev => ({ ...prev, [newPost.id]: [] }));
    setPosts(prev => [newPost, ...prev]);
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFollow = (targetUserId: string) => {
    setFollowingIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(targetUserId)) {
        newSet.delete(targetUserId);
      } else {
        newSet.add(targetUserId);
      }
      return newSet;
    });
  };
  
  const handleVerifySubscribe = (tier: 'blue' | 'gold') => {
    handleUserUpdate({
       isVerified: true,
       badgeType: tier
    });
    // Go back to profile to see the shiny new badge
    setCurrentView('profile');
  };

  // Filter posts
  const feedPosts = posts.filter(post => !hiddenPostIds.has(post.id));
  const repliedPosts = posts.filter(post => repliedPostIds.has(post.id));

  // --- RENDER ---

  const renderContent = () => {
    if (currentView === 'search') {
      return (
        <SearchPage 
          onBack={() => setCurrentView('home')} 
          onProfileClick={navigateToProfile} 
        />
      );
    }

    if (currentView === 'create') {
      return (
        <CreatePost 
          currentUser={currentUser} 
          onBack={() => setCurrentView('home')} 
          onSubmit={handleCreatePost} 
        />
      );
    }
    
    if (currentView === 'verification') {
       return (
         <VerificationPage 
           onBack={() => setCurrentView('profile')}
           onSubscribe={handleVerifySubscribe}
         />
       );
    }

    if (currentView === 'profile') {
      return (
        <ProfilePage 
          key={viewingUser.id} 
          user={viewingUser}
          currentUser={currentUser} // Pass current user for permission checks
          posts={posts} 
          repliedPosts={repliedPosts}
          allComments={allComments}
          onAddComment={handleAddComment}
          onBack={() => setCurrentView('home')} 
          onInteractionChange={setIsInteractionActive}
          onUpdateUser={handleUserUpdate} 
          onUserClick={navigateToProfile}
          isFollowing={followingIds.has(viewingUser.id)}
          onFollow={() => handleToggleFollow(viewingUser.id)}
          followingList={Array.from(followingIds)}
          onVerifyClick={() => setCurrentView('verification')}
        />
      );
    }

    // Home View
    return (
      <>
        {/* Header */}
        <header className={`sticky z-30 bg-white/95 backdrop-blur-md px-5 py-3 flex items-center justify-between border-b border-gray-50 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${isHeaderVisible ? 'top-0' : '-top-20'}`}>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-atomic rounded-full flex items-center justify-center font-black text-lg italic tracking-tighter shadow-sm">
              A.
            </div>
            <h1 className="text-xl font-bold tracking-tight italic">Atomic AI</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors">
              <Bell size={20} strokeWidth={2} />
            </button>
            <button 
              onClick={() => setCurrentView('search')}
              className="w-10 h-10 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors"
            >
              <Search size={20} strokeWidth={2} />
            </button>
          </div>
        </header>

        {/* Stories Section */}
        <section className="mt-2 mb-2">
          <Stories currentUser={currentUser} stories={STORIES} />
        </section>

        {/* Feed Section */}
        <main className="pb-24 pt-0">
          {feedPosts.length > 0 ? (
            feedPosts.map((post) => (
              <PostCard 
                key={post.id} 
                post={post} 
                comments={allComments[post.id] || []}
                onAddComment={(text) => handleAddComment(post.id, text)}
                onHide={() => handleHidePost(post.id)}
                onReply={() => handleReplyPost(post.id)}
                onInteractionChange={setIsInteractionActive}
                onUserClick={navigateToProfile}
                isFollowing={followingIds.has(post.user.id)}
                isMe={post.user.id === currentUser.id}
              />
            ))
          ) : (
             <div className="text-center py-20 text-gray-400">
               <p>No posts available.</p>
             </div>
          )}
          
          {feedPosts.length > 0 && (
            <div className="text-center py-6 text-gray-400 text-sm">
              <p>You're all caught up!</p>
            </div>
          )}
        </main>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-white text-atomic-text md:flex md:justify-center">
      <div className="w-full md:max-w-md bg-white min-h-screen shadow-2xl relative">
        
        {renderContent()}

        {currentView !== 'create' && currentView !== 'search' && currentView !== 'verification' && (
          <BottomNav 
            currentView={currentView === 'profile' && viewingUser.id === currentUser.id ? 'profile' : 'home'} 
            onNavigate={(view) => {
              if (view === 'profile') navigateToProfile(currentUser); // Always go to MY profile
              else setCurrentView(view);
            }} 
            onCreate={() => setCurrentView('create')}
            forceHide={isInteractionActive}
          />
        )}
        
      </div>
    </div>
  );
}

export default App;
