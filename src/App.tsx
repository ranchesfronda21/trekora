/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Mountain as MountainIcon, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Search, 
  Info, 
  ShieldCheck, 
  Leaf, 
  Phone, 
  FileText, 
  CreditCard,
  ArrowLeft,
  Menu,
  X,
  Instagram,
  Facebook,
  Twitter,
  ExternalLink,
  Map as MapIcon,
  Globe,
  Award,
  BookOpen,
  History,
  MessageSquare,
  Star,
  ThumbsUp,
  Send,
  Trash2,
  Camera,
  Video,
  LogIn,
  LogOut,
  User as UserIcon
} from 'lucide-react';
import { io, Socket } from 'socket.io-client';

// --- Types ---
interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  provider: string;
}

interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
}

interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  rating: number;
  comments: Comment[];
  createdAt: string;
}
import { motion, AnimatePresence } from 'motion/react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { mountains, Mountain, MonthlyWeather } from './mountains';
import { cuisines, festivals } from './culture';

// --- Interactive Calendar ---
const InteractiveCalendar = ({ bestMonths }: { bestMonths: MonthlyWeather[] }) => {
  const [selectedMonth, setSelectedMonth] = useState<MonthlyWeather | null>(null);

  return (
    <div className="bg-white rounded-[40px] p-8 border border-stone-100 shadow-sm">
      <h3 className="text-2xl font-black text-stone-900 mb-6 flex items-center">
        <Clock className="mr-3 text-emerald-600" /> Best Time to Visit
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-8">
        {bestMonths.map((m, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedMonth(m)}
            className={`relative p-4 rounded-2xl border transition-all flex flex-col items-center justify-center gap-1 ${
              m.isBest 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 shadow-sm' 
                : 'bg-stone-50 border-stone-100 text-stone-400 hover:border-stone-200'
            } ${selectedMonth?.month === m.month ? 'ring-2 ring-emerald-500 ring-offset-2' : ''}`}
          >
            <span className="text-xs font-black uppercase tracking-tighter">{m.month}</span>
            {m.isBest && <Award size={12} className="text-emerald-500" />}
          </motion.button>
        ))}
      </div>
      
      <AnimatePresence mode="wait">
        {selectedMonth ? (
          <motion.div
            key={selectedMonth.month}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-6 bg-stone-900 rounded-3xl text-white"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-lg font-bold">{selectedMonth.month} Weather</h4>
              {selectedMonth.isBest && (
                <span className="px-2 py-0.5 bg-emerald-500 text-[10px] font-black uppercase rounded-full">Recommended</span>
              )}
            </div>
            <p className="text-stone-300 text-sm leading-relaxed">{selectedMonth.note}</p>
          </motion.div>
        ) : (
          <div className="p-6 bg-stone-50 rounded-3xl text-stone-400 text-center text-sm border border-dashed border-stone-200">
            Click on a month to see weather details and climbing conditions.
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Weather Widget ---
const WeatherWidget = ({ lat, lng, forecastUrl }: { lat: number, lng: number, forecastUrl?: string }) => {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true`);
        const data = await res.json();
        setWeather(data.current_weather);
      } catch (err) {
        console.error("Failed to fetch weather", err);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [lat, lng]);

  if (loading) return <div className="animate-pulse bg-stone-100 h-24 rounded-2xl"></div>;
  if (!weather) return null;

  return (
    <div className="space-y-4">
      <div className="bg-emerald-600 p-6 rounded-[32px] text-white shadow-xl shadow-emerald-100 flex items-center justify-between">
        <div>
          <div className="text-[10px] uppercase font-bold tracking-widest opacity-80 mb-1">Current Weather</div>
          <div className="text-3xl font-black">{weather.temperature}°C</div>
        </div>
        <div className="text-right">
          <div className="text-sm font-bold capitalize">
            {weather.weathercode <= 3 ? 'Clear Sky' : 
             weather.weathercode <= 48 ? 'Foggy' : 
             weather.weathercode <= 67 ? 'Rainy' : 
             weather.weathercode <= 77 ? 'Snowy' : 'Stormy'}
          </div>
          <div className="text-[10px] opacity-80">Wind: {weather.windspeed} km/h</div>
        </div>
      </div>
      
      {forecastUrl && (
        <a 
          href={forecastUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 bg-white border border-stone-200 rounded-2xl text-xs font-bold text-stone-600 hover:bg-stone-50 transition-colors shadow-sm"
        >
          <ExternalLink size={14} />
          View Detailed Forecast on Mountain-Forecast.com
        </a>
      )}
    </div>
  );
};

// --- Video Modal ---
const VideoModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/90 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all"
        >
          <X size={24} />
        </button>
        <iframe 
          width="100%" 
          height="100%" 
          src="https://www.youtube.com/embed/1ua4LzzmFGM?autoplay=1" 
          title="Mindanao Tourism Video" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowFullScreen
        ></iframe>
      </motion.div>
    </div>
  );
};

// --- Auth Modal ---
const AuthModal = ({ isOpen, onClose, onAuthSuccess }: { isOpen: boolean, onClose: () => void, onAuthSuccess: () => void }) => {
  if (!isOpen) return null;

  const handleLogin = async (provider: 'google' | 'facebook') => {
    try {
      const res = await fetch(`/api/auth/${provider}/url`);
      const { url } = await res.json();
      
      const authWindow = window.open(url, 'auth_popup', 'width=600,height=700');
      
      const handleMessage = (event: MessageEvent) => {
        if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
          onAuthSuccess();
          onClose();
          window.removeEventListener('message', handleMessage);
        }
      };
      window.addEventListener('message', handleMessage);
    } catch (err) {
      console.error("Auth error", err);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[40px] p-10 max-w-md w-full shadow-2xl relative overflow-hidden"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-stone-400 hover:text-stone-900 transition-colors">
          <X size={24} />
        </button>
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mx-auto mb-6">
            <UserIcon size={32} />
          </div>
          <h2 className="text-3xl font-black text-stone-900 mb-2">Join the Community</h2>
          <p className="text-stone-500 text-sm">Connect with fellow explorers and share your mountain experiences.</p>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => handleLogin('google')}
            className="w-full flex items-center justify-center gap-3 py-4 bg-white border border-stone-200 rounded-2xl font-bold text-stone-700 hover:bg-stone-50 transition-all shadow-sm"
          >
            <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
            Continue with Google
          </button>
          <button 
            onClick={() => handleLogin('facebook')}
            className="w-full flex items-center justify-center gap-3 py-4 bg-[#1877F2] text-white rounded-2xl font-bold hover:bg-[#166fe5] transition-all shadow-lg shadow-blue-100"
          >
            <Facebook size={20} />
            Continue with Facebook
          </button>
        </div>

        <p className="mt-8 text-center text-[10px] text-stone-400 uppercase tracking-widest font-bold">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </motion.div>
    </div>
  );
};

// --- Community Page ---
const CommunityPage = ({ user, onOpenAuth }: { user: User | null, onOpenAuth: () => void }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [rating, setRating] = useState(0);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch('/api/community/posts');
      const data = await res.json();
      setPosts(data);
    };
    fetchPosts();

    const newSocket = io();
    setSocket(newSocket);

    newSocket.on('community:new-post', (post: Post) => {
      setPosts(prev => [post, ...prev]);
    });

    newSocket.on('community:delete-post', (postId: string) => {
      setPosts(prev => prev.filter(p => p.id !== postId));
    });

    newSocket.on('community:new-comment', (comment: Comment) => {
      setPosts(prev => prev.map(p => p.id === comment.postId ? { ...p, comments: [...p.comments, comment] } : p));
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return onOpenAuth();
    if (!newPostContent.trim() && !mediaFile) return;

    setIsSubmitting(true);
    const formData = new FormData();
    formData.append('content', newPostContent);
    formData.append('rating', rating.toString());
    if (mediaFile) formData.append('media', mediaFile);

    try {
      const res = await fetch('/api/community/posts', {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        setNewPostContent('');
        setRating(0);
        setMediaFile(null);
      }
    } catch (err) {
      console.error("Post error", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePost = async (postId: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    try {
      await fetch(`/api/community/posts/${postId}`, { method: 'DELETE' });
    } catch (err) {
      console.error("Delete error", err);
    }
  };

  const handleAddComment = async (postId: string, content: string) => {
    if (!user) return onOpenAuth();
    if (!content.trim()) return;
    try {
      await fetch(`/api/community/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
    } catch (err) {
      console.error("Comment error", err);
    }
  };

  return (
    <div className="pt-20 bg-stone-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-stone-900 mb-4">Community Feed</h1>
          <p className="text-stone-500">Share your adventures, tips, and photos with the Trekora community.</p>
        </div>

        {/* Create Post */}
        <div className="bg-white rounded-[40px] p-8 shadow-sm border border-stone-100 mb-12">
          {!user ? (
            <div className="text-center py-6">
              <p className="text-stone-500 mb-4 font-medium">Sign in to share your experience!</p>
              <button 
                onClick={onOpenAuth}
                className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-100"
              >
                Sign In
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitPost}>
              <div className="flex gap-4 mb-6">
                <img src={user.avatar} className="w-12 h-12 rounded-2xl bg-stone-100" alt="Me" />
                <textarea 
                  placeholder="What's on your mind?"
                  className="flex-1 bg-stone-50 border border-stone-100 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none h-32"
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                />
              </div>
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer text-stone-500 hover:text-emerald-600 transition-colors">
                    <Camera size={20} />
                    <span className="text-xs font-bold uppercase tracking-wider">Photo/Video</span>
                    <input 
                      type="file" 
                      accept="image/*,video/*" 
                      className="hidden" 
                      onChange={(e) => setMediaFile(e.target.files?.[0] || null)}
                    />
                  </label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button 
                        key={s} 
                        type="button"
                        onClick={() => setRating(s)}
                        className={`transition-colors ${rating >= s ? 'text-amber-400' : 'text-stone-200'}`}
                      >
                        <Star size={20} fill={rating >= s ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  {mediaFile && (
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full flex items-center gap-1">
                      <X size={10} className="cursor-pointer" onClick={() => setMediaFile(null)} />
                      {mediaFile.name}
                    </span>
                  )}
                  <button 
                    disabled={isSubmitting}
                    className="bg-stone-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-emerald-600 transition-all disabled:opacity-50 flex items-center gap-2"
                  >
                    {isSubmitting ? 'Posting...' : <><Send size={18} /> Post</>}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Posts Feed */}
        <div className="space-y-8">
          {posts.map((post) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-stone-100"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <img src={post.userAvatar} className="w-12 h-12 rounded-2xl bg-stone-100" alt={post.userName} />
                    <div>
                      <h4 className="font-bold text-stone-900">{post.userName}</h4>
                      <div className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {post.rating > 0 && (
                      <div className="flex items-center gap-1 text-amber-400">
                        <Star size={16} fill="currentColor" />
                        <span className="text-sm font-black">{post.rating}</span>
                      </div>
                    )}
                    {user?.id === post.userId && (
                      <button 
                        onClick={() => handleDeletePost(post.id)}
                        className="text-stone-300 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-stone-600 leading-relaxed mb-6">{post.content}</p>

                {post.mediaUrl && (
                  <div className="rounded-3xl overflow-hidden border border-stone-100 mb-6">
                    {post.mediaType === 'video' ? (
                      <video src={post.mediaUrl} controls className="w-full" />
                    ) : (
                      <img src={post.mediaUrl} className="w-full h-auto" alt="Post media" />
                    )}
                  </div>
                )}

                {/* Comments Section */}
                <div className="pt-8 border-t border-stone-50">
                  <div className="space-y-6 mb-8">
                    {post.comments.map((comment) => (
                      <div key={comment.id} className="flex gap-4">
                        <img src={comment.userAvatar} className="w-8 h-8 rounded-xl bg-stone-100" alt={comment.userName} />
                        <div className="flex-1 bg-stone-50 rounded-2xl p-4">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-stone-900">{comment.userName}</span>
                            <span className="text-[9px] text-stone-400 uppercase font-bold tracking-tighter">
                              {new Date(comment.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-xs text-stone-600 leading-relaxed">{comment.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {user && (
                    <div className="flex gap-4">
                      <img src={user.avatar} className="w-8 h-8 rounded-xl bg-stone-100" alt="Me" />
                      <div className="flex-1 relative">
                        <input 
                          type="text" 
                          placeholder="Write a comment..."
                          className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleAddComment(post.id, (e.target as HTMLInputElement).value);
                              (e.target as HTMLInputElement).value = '';
                            }
                          }}
                        />
                        <button className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-300 hover:text-emerald-600 transition-colors">
                          <Send size={14} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Fix Leaflet default icon issue
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// --- Components ---

const Navbar = ({ onNavigate, currentView }: { onNavigate: (view: string) => void, currentView: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center cursor-pointer group" onClick={() => onNavigate('home')}>
            <div className="relative w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-100 mr-3 group-hover:scale-105 transition-transform overflow-hidden border border-stone-100">
              <img src="/trekora.jpg" className="w-full h-full object-contain p-1" alt="Trekora Logo" />
            </div>
            <div>
              <span className="text-xl font-black text-stone-900 block leading-tight tracking-tight">Trekora Expedition</span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-emerald-600 font-black">Global Peaks</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {['Home', 'Services', 'Bookings', 'Community', 'About', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => onNavigate(item.toLowerCase().replace(' ', '-'))}
                className={`text-sm font-bold transition-colors hover:text-emerald-600 ${
                  currentView === item.toLowerCase().replace(' ', '-') ? 'text-emerald-600' : 'text-stone-600'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-stone-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-stone-100 absolute w-full left-0 px-4 py-6 space-y-4 shadow-xl"
          >
            {['Home', 'Services', 'Bookings', 'Community', 'About', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  onNavigate(item.toLowerCase().replace(' ', '-'));
                  setIsOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-stone-600 font-bold hover:bg-stone-50 rounded-lg"
              >
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const MountainCard: React.FC<{ mountain: Mountain, onClick: () => void }> = ({ mountain, onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-2xl hover:shadow-emerald-100/50 transition-all group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={mountain.image} 
          alt={mountain.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${
            mountain.difficulty === 'Beginner' ? 'bg-emerald-100 text-emerald-700' :
            mountain.difficulty === 'Intermediate' ? 'bg-amber-100 text-amber-700' :
            'bg-rose-100 text-rose-700'
          }`}>
            {mountain.difficulty}
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center text-stone-400 text-xs mb-2">
          <MapPin size={14} className="mr-1" />
          {mountain.location.split(',')[0]}
        </div>
        <h3 className="text-xl font-bold text-stone-900 mb-2">{mountain.name}</h3>
        <div className="flex justify-between items-center">
          <div className="text-stone-500 text-sm">
            <span className="font-semibold text-stone-900">{mountain.elevation}m</span> ASL
          </div>
          <button className="text-emerald-600 font-bold text-sm flex items-center group-hover:translate-x-1 transition-transform">
            View Details <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const MapEmbed = ({ lat, lng, name }: { lat: number, lng: number, name: string }) => {
  // Using a simple Google Maps Embed iframe with coordinates
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${lat},${lng}&zoom=12`;
  
  // For demo purposes without an API key, we can use a standard search embed
  const fallbackUrl = `https://maps.google.com/maps?q=${lat},${lng}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="w-full h-[450px] rounded-3xl overflow-hidden border-4 border-white shadow-2xl">
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        marginHeight={0}
        marginWidth={0}
        src={fallbackUrl}
        title={`Map of ${name}`}
      ></iframe>
    </div>
  );
};

const Footer = ({ onNavigate }: { onNavigate: (view: string) => void }) => (
  <footer className="bg-stone-900 text-stone-400 py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white mr-3">
              <MountainIcon size={24} />
            </div>
            <span className="text-2xl font-bold text-white">Trekora Expedition</span>
          </div>
          <p className="max-w-md mb-8 leading-relaxed">
            Dedicated to promoting the natural beauty of the world's highlands while advocating for responsible tourism and environmental conservation.
          </p>
          <div className="flex space-x-4">
            <a href="https://www.facebook.com/profile.php?id=61588589176798" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors">
              <Facebook size={20} />
            </a>
            {[Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><button onClick={() => onNavigate('home')} className="hover:text-emerald-500 transition-colors">Home</button></li>
            <li><button onClick={() => onNavigate('services')} className="hover:text-emerald-500 transition-colors">Services</button></li>
            <li><button onClick={() => onNavigate('bookings')} className="hover:text-emerald-500 transition-colors">Bookings</button></li>
            <li><button onClick={() => onNavigate('community')} className="hover:text-emerald-500 transition-colors">Community</button></li>
            <li><button onClick={() => onNavigate('about')} className="hover:text-emerald-500 transition-colors">About Us</button></li>
            <li><button onClick={() => onNavigate('contact')} className="hover:text-emerald-500 transition-colors">Contact</button></li>
            <li><button onClick={() => onNavigate('privacy-policy')} className="hover:text-emerald-500 transition-colors">Privacy Policy & Terms</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center"><MapPin size={16} className="mr-2 text-emerald-500" /> Davao City, Philippines</li>
            <li className="flex items-center"><Phone size={16} className="mr-2 text-emerald-500" /> +63 946548707</li>
            <li className="flex items-center"><FileText size={16} className="mr-2 text-emerald-500" /> trekoraexpedition@gmail.com</li>
            <li className="pt-4 border-t border-stone-800 mt-4">
              <div className="text-[10px] uppercase tracking-widest font-bold text-stone-500 mb-1">Website Concerns</div>
              <div className="flex items-center"><UserIcon size={12} className="mr-2 text-emerald-500" /> ranches.madrid@gmail.com</div>
            </li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-stone-800 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Trekora Expedition. All rights reserved. | Official Website of Global Mountain Tourism</p>
      </div>
    </div>
  </footer>
);

const AboutPage = () => (
  <div className="pt-20">
    {/* Hero */}
    <section className="relative h-[50vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2000" 
          alt="Team" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-[2px]"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4">About Trekora</h1>
          <p className="text-emerald-400 font-bold tracking-widest uppercase text-sm">Our Story, Mission, and Vision</p>
        </motion.div>
      </div>
    </section>

    {/* Company Background */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-stone-900 mb-8">Company Background</h2>
            <p className="text-stone-600 leading-relaxed mb-6">
              Founded by passionate students of Joji Ilagan College of Business and Tourism, Trekora Expedition was created to make mountain exploration more accessible, safe, and inspiring. Our team has explored various mountain ranges across the Globe, and we aim to share these life-changing experiences with others.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="p-8 bg-stone-50 rounded-3xl">
                <h4 className="text-emerald-600 font-black mb-2 uppercase text-xs tracking-widest">Our Mission</h4>
                <p className="text-stone-700 text-sm leading-relaxed">To provide safe, responsible, and transformative mountain adventures that connect people with nature and inspire environmental stewardship.</p>
              </div>
              <div className="p-8 bg-stone-900 rounded-3xl text-white">
                <h4 className="text-emerald-400 font-black mb-2 uppercase text-xs tracking-widest">Our Vision</h4>
                <p className="text-stone-300 text-sm leading-relaxed">To become one of the leading mountain expedition providers globally, known for excellence in safety, sustainability, and unforgettable summit experiences.</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" className="rounded-[40px] shadow-2xl" alt="Team Working" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </section>

    {/* Goals & Values */}
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-black text-stone-900 mb-8">Our Goals</h2>
            <ul className="space-y-6">
              {[
                'Promote eco-friendly and responsible tourism',
                'Support local communities near mountain destinations',
                'Encourage physical wellness and mental resilience through outdoor adventures',
                'Provide accessible mountain experiences for all skill levels'
              ].map((goal, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 mt-1">
                    <ChevronRight size={14} />
                  </div>
                  <span className="text-stone-700 font-medium">{goal}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-black text-stone-900 mb-8">Core Values</h2>
            <div className="grid grid-cols-2 gap-4">
              {['Safety First', 'Respect for Nature', 'Integrity & Professionalism', 'Teamwork & Camaraderie', 'Sustainability'].map((val, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-stone-200 flex items-center gap-3">
                  <ShieldCheck className="text-emerald-600" size={20} />
                  <span className="font-bold text-stone-800 text-sm">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Our Team */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-stone-900 mb-4">Our Team</h2>
          <p className="text-stone-500 max-w-2xl mx-auto">Our team is composed of dedicated members who ensure that every expedition runs smoothly and safely.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {[
            'BUHANGUE, FRENDELYN',
            'CANDIDO, DIVINA',
            'FRONDA, RANCHES',
            'LIBRES, ARJEL',
            'TORREFIEL, JEMBOY'
          ].map((name, i) => (
            <div key={i} className="text-center">
              <div className="aspect-square rounded-full overflow-hidden mb-6 border-4 border-stone-100 shadow-lg">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=trekora${i}`} alt={name} />
              </div>
              <h4 className="text-sm font-bold text-stone-900 uppercase tracking-tight">{name}</h4>
              <p className="text-emerald-600 text-[10px] font-bold uppercase tracking-widest mt-1">Member</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const ServicesPage = () => (
  <div className="pt-20">
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-black text-stone-900 mb-6">Our Services</h1>
          <p className="text-stone-500 max-w-2xl mx-auto">Explore our range of mountain expedition services designed for every level of adventurer.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {[
            {
              title: '1. Guided Mountain Climbs',
              desc: 'Explore some of the World’s most iconic and hidden mountain trails with experienced guides.',
              price: 'Starting at: ₱1,500 per person (varies by location)',
              includes: 'Guide fee, registration assistance, itinerary planning',
              benefits: 'Safe navigation, local insights, and a well-organized climb.'
            },
            {
              title: '2. Beginner Hiking Packages',
              desc: 'Perfect for first-time hikers who want a safe and supportive introduction to mountaineering.',
              price: 'Starting at: ₱1,200 per person',
              includes: 'Pre-climb orientation, pacing support, basic hiking tips',
              benefits: 'Confidence-building, beginner-friendly routes.'
            },
            {
              title: '3. Multi-Day Expeditions',
              desc: 'Conquer challenging peaks and explore remote mountain ranges with overnight camping experiences.',
              price: 'Starting at: ₱3,500 per person',
              includes: 'Guide, campsite coordination, itinerary planning',
              benefits: 'Full adventure immersion, sunrise summit views, survival skills experience.'
            },
            {
              title: '4. Private & Corporate Outdoor Programs',
              desc: 'Custom-designed hiking experiences for private groups, schools, and corporate team-building events.',
              price: 'Price: Custom quotation upon request',
              includes: 'Tailored itinerary, dedicated coordinators, specialized activities',
              benefits: 'Team bonding, leadership development, customized adventure programs.'
            }
          ].map((service, i) => (
            <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm border border-stone-100 flex flex-col h-full">
              <h3 className="text-2xl font-black text-stone-900 mb-4">{service.title}</h3>
              <p className="text-stone-600 mb-6 leading-relaxed">{service.desc}</p>
              <div className="mt-auto space-y-4">
                <div className="flex items-center gap-3 text-emerald-600 font-black">
                  <CreditCard size={20} />
                  <span>{service.price}</span>
                </div>
                <div className="p-6 bg-stone-50 rounded-2xl">
                  <div className="text-xs font-black uppercase tracking-widest text-stone-400 mb-2">Includes:</div>
                  <p className="text-stone-700 text-sm font-medium">{service.includes}</p>
                </div>
                <div className="p-6 bg-emerald-50 rounded-2xl">
                  <div className="text-xs font-black uppercase tracking-widest text-emerald-600 mb-2">Benefits:</div>
                  <p className="text-emerald-800 text-sm font-medium">{service.benefits}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', destination: '', message: '' });

  return (
    <div className="pt-20">
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-stone-900 mb-8">Get in Touch with Trekora Expedition</h1>
              <p className="text-stone-600 text-lg mb-12">Have questions about our climbs? We're here to help you plan your next adventure.</p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-black uppercase tracking-widest text-stone-400 mb-1">Phone Number</div>
                    <div className="text-xl font-bold text-stone-900">+63 946548707</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                    <FileText size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-black uppercase tracking-widest text-stone-400 mb-1">Email Address</div>
                    <div className="text-xl font-bold text-stone-900">trekoraexpedition@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-black uppercase tracking-widest text-stone-400 mb-1">Location</div>
                    <div className="text-xl font-bold text-stone-900">Davao City, Philippines</div>
                  </div>
                </div>
                <div className="pt-8 border-t border-stone-100 mt-8">
                  <div className="text-xs font-black uppercase tracking-widest text-stone-400 mb-2">For website concerns, please contact:</div>
                  <div className="flex items-center gap-3 text-stone-900 font-bold">
                    <UserIcon size={18} className="text-emerald-600" />
                    <span>Developer: ranches.madrid@gmail.com</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 h-64 rounded-3xl overflow-hidden border border-stone-200">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.4435668755787!2d125.61514587499803!3d7.0744610929283125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32f96d98ff1ad573%3A0xeb97da4ae22505d2!2sJoji%20Ilagan%20Career%20Centre%20Foundation%20Inc.!5e0!3m2!1sid!2sau!4v1771763380686!5m2!1sid!2sau" 
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div className="bg-stone-50 p-10 md:p-16 rounded-[60px] border border-stone-100">
              <h3 className="text-2xl font-black text-stone-900 mb-8">Contact Form</h3>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent! We will get back to you within 24–48 hours.'); }}>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-stone-400 mb-3">Name</label>
                  <input type="text" className="w-full bg-white border border-stone-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/20" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-stone-400 mb-3">Email</label>
                    <input type="email" className="w-full bg-white border border-stone-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/20" required />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-stone-400 mb-3">Phone Number</label>
                    <input type="tel" className="w-full bg-white border border-stone-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/20" required />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-stone-400 mb-3">Preferred Destination</label>
                  <input type="text" className="w-full bg-white border border-stone-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-stone-400 mb-3">Message</label>
                  <textarea className="w-full bg-white border border-stone-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 h-32 resize-none" required></textarea>
                </div>
                <button type="submit" className="w-full bg-stone-900 text-white py-5 rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center justify-center gap-3">
                  <Send size={20} /> Send Inquiry
                </button>
                <p className="text-center text-xs text-stone-400 font-medium">We’ll get back to you within 24–48 hours.</p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const PrivacyTermsPage = () => (
  <div className="pt-20">
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <h1 className="text-4xl font-black text-stone-900 mb-8">Privacy Policy</h1>
          <div className="space-y-6 text-stone-600 leading-relaxed">
            <p>Trekora Expedition values your privacy and is committed to protecting your personal information.</p>
            <ul className="list-disc pl-6 space-y-4">
              <li>We collect personal data (name, contact number, email) solely for booking, communication, and safety purposes.</li>
              <li>Your information will not be sold, shared, or distributed to third parties without consent.</li>
              <li>Payment information is handled securely through trusted platforms.</li>
              <li>Photos taken during expeditions may be used for promotional purposes unless the client requests otherwise.</li>
            </ul>
          </div>
        </div>

        <div className="pt-20 border-t border-stone-100">
          <h1 className="text-4xl font-black text-stone-900 mb-8">Terms & Conditions</h1>
          <div className="space-y-6 text-stone-600 leading-relaxed">
            <ul className="list-disc pl-6 space-y-4">
              <li>Participants must be physically fit and disclose any medical conditions prior to the climb.</li>
              <li>Trekora Expedition reserves the right to cancel or reschedule climbs due to weather or safety concerns.</li>
              <li>Down payments are non-refundable but may be transferable depending on circumstances.</li>
              <li>Participants must follow Leave No Trace principles.</li>
              <li>Guides have full authority to make safety decisions during the expedition.</li>
              <li>By booking with Trekora Expedition, clients agree to follow all safety rules and policies.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const StartExploringPage = ({ onSelectMountain }: { onSelectMountain: (m: Mountain) => void }) => {
  return (
    <div className="pt-20 h-screen flex flex-col">
      <div className="flex-1 relative z-0">
        <MapContainer 
          center={[8.0, 125.0]} 
          zoom={7} 
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {mountains.map((m) => (
            <Marker key={m.id} position={[m.coordinates.lat, m.coordinates.lng]}>
              <Popup className="custom-popup">
                <div className="p-2 min-w-[200px]">
                  <img src={m.image} alt={m.name} className="w-full h-24 object-cover rounded-lg mb-3" referrerPolicy="no-referrer" />
                  <h3 className="font-black text-stone-900 text-lg mb-1">{m.name}</h3>
                  <div className="text-emerald-600 font-bold text-xs mb-2">{m.elevation}m ASL</div>
                  <p className="text-stone-500 text-xs line-clamp-2 mb-4 leading-relaxed">{m.description}</p>
                  <button 
                    onClick={() => onSelectMountain(m)}
                    className="w-full bg-stone-900 text-white py-2 rounded-lg text-xs font-bold hover:bg-emerald-600 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        
        {/* Overlay Info */}
        <div className="absolute top-8 left-8 z-[1000] pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-stone-100 max-w-xs pointer-events-auto"
          >
            <h2 className="text-2xl font-black text-stone-900 mb-2">Trekora Expedition</h2>
            <p className="text-stone-500 text-sm leading-relaxed mb-4">Click on the markers to explore the majestic mountains of the world.</p>
            <div className="flex items-center text-xs font-bold text-emerald-600">
              <MapPin size={14} className="mr-1" /> {mountains.length} Peaks Mapped
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const HomePage = ({ onNavigate }: { onNavigate: (view: string) => void }) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000" 
            alt="Mountain Landscape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-stone-900/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Welcome to <span className="text-emerald-400">Trekora Expedition</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-200 mb-10 max-w-3xl mx-auto font-medium">
              Your Gateway to the World’ Majestic Mountains
            </p>
            <p className="text-lg text-stone-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              Trekora Expedition is a mountain tourism and adventure company dedicated to guiding explorers through the most breathtaking peaks, mossy forests, and highland landscapes across the Globe.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button 
                onClick={() => onNavigate('mountains')}
                className="bg-emerald-600 text-white px-10 py-4 rounded-full font-bold hover:bg-emerald-500 transition-all shadow-xl flex items-center gap-2"
              >
                Explore Our Expeditions <ChevronRight size={20} />
              </button>
              <button 
                onClick={() => onNavigate('bookings')}
                className="bg-white text-stone-900 px-10 py-4 rounded-full font-bold hover:bg-stone-100 transition-all shadow-xl"
              >
                Book Your Adventure Now
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black text-stone-900 mb-8">What We Do</h2>
              <p className="text-lg text-stone-600 leading-relaxed mb-8">
                We organize safe, well-planned, and meaningful mountain expeditions for beginners, intermediate hikers, and seasoned mountaineers. From day hikes to multi-day summit climbs, Trekora ensures every adventure is guided by trained professionals who prioritize safety, sustainability, and unforgettable experiences.
              </p>
              <div className="bg-emerald-50 p-8 rounded-[40px] border border-emerald-100">
                <p className="text-emerald-800 font-bold italic text-lg">
                  "We believe every summit tells a story—and every journey shapes a stronger, braver you."
                </p>
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-6">
              <img src="https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-lg" alt="Hiking" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-lg mt-12" alt="Mountain View" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-stone-900 mb-4">Our Main Services</h2>
            <p className="text-stone-500">Professional adventure services tailored for every explorer.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Guided Mountain Climbs', icon: MountainIcon },
              { title: 'Beginner-Friendly Hiking Tours', icon: Leaf },
              { title: 'Multi-Day Expeditions', icon: Clock },
              { title: 'Camping & Outdoor Survival Experience', icon: ShieldCheck },
              { title: 'Customized Private Group Tours', icon: UserIcon },
              { title: 'Corporate & Team-Building Outdoor Programs', icon: Award }
            ].map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-10 rounded-[40px] shadow-sm border border-stone-100 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                  <service.icon size={32} />
                </div>
                <h4 className="text-xl font-bold text-stone-900">{service.title}</h4>
              </motion.div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <button 
              onClick={() => onNavigate('services')}
              className="text-emerald-600 font-bold flex items-center gap-2 mx-auto hover:gap-4 transition-all"
            >
              View Detailed Services & Pricing <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-stone-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="Background" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-black mb-8">Start your journey to the summit today.</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button onClick={() => onNavigate('mountains')} className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition-all">
              Explore Our Expeditions
            </button>
            <button onClick={() => onNavigate('bookings')} className="bg-white text-stone-900 px-8 py-4 rounded-2xl font-bold hover:bg-stone-100 transition-all">
              Book Your Adventure Now
            </button>
            <button onClick={() => onNavigate('contact')} className="bg-transparent border border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all">
              Contact Us to Plan Your Climb
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const DetailPage = ({ mountain, onBack }: { mountain: Mountain, onBack: () => void }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20 bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <img 
          src={mountain.image} 
          alt={mountain.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button 
              onClick={onBack}
              className="flex items-center text-white/80 hover:text-white mb-6 transition-colors group"
            >
              <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Mountains
            </button>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                {mountain.difficulty}
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                {mountain.elevation}m ASL
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white">{mountain.name}</h1>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-16">
              {/* Overview */}
              <div>
                <h2 className="text-3xl font-black text-stone-900 mb-6">Overview</h2>
                <p className="text-stone-600 text-lg leading-relaxed mb-8">
                  {mountain.description}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { label: 'Location', value: mountain.location.split(',')[0], icon: MapPin },
                    { label: 'Duration', value: mountain.duration, icon: Clock },
                    { label: 'Difficulty', value: mountain.difficulty, icon: Info },
                    { label: 'Region', value: mountain.region, icon: MapPin }
                  ].map((item, i) => (
                    <div key={i} className="bg-stone-50 p-4 rounded-2xl border border-stone-100">
                      <item.icon size={18} className="text-emerald-600 mb-2" />
                      <div className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">{item.label}</div>
                      <div className="text-sm font-bold text-stone-900">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Calendar */}
              <InteractiveCalendar bestMonths={mountain.bestMonths} />

              {/* Gallery */}
              {mountain.gallery && mountain.gallery.length > 0 && (
                <div>
                  <h3 className="text-2xl font-black text-stone-900 mb-8 flex items-center">
                    <MapIcon className="mr-3 text-emerald-600" /> Peak Gallery
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {mountain.gallery.map((img, i) => (
                      <motion.div 
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        className="aspect-video rounded-3xl overflow-hidden shadow-lg border border-stone-100"
                      >
                        <img src={img} alt={`${mountain.name} ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Permits */}
              <div className="bg-emerald-50 p-8 md:p-12 rounded-[40px] border border-emerald-100">
                <h3 className="text-2xl font-black text-stone-900 mb-8 flex items-center">
                  <FileText className="mr-3 text-emerald-600" /> Required Permits
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2">Where to Apply</h4>
                      <p className="text-stone-700 font-medium">{mountain.permits.where}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2">Contact Information</h4>
                      <p className="text-stone-700 font-medium flex items-center"><Phone size={14} className="mr-2" /> {mountain.permits.contact}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2">Fees</h4>
                      <p className="text-stone-700 font-medium flex items-center"><CreditCard size={14} className="mr-2" /> {mountain.permits.fees}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-4">Required Documents</h4>
                    <ul className="space-y-3">
                      {mountain.permits.documents.map((doc, i) => (
                        <li key={i} className="flex items-start text-sm text-stone-600">
                          <div className="w-5 h-5 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-700 mr-3 mt-0.5 shrink-0">
                            <ChevronRight size={12} />
                          </div>
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* How to Get There */}
              <div>
                <h3 className="text-2xl font-black text-stone-900 mb-8">How to Get There</h3>
                <div className="space-y-8">
                  <div className="flex">
                    <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-500 mr-6 shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-stone-900 mb-2">From Davao City</h4>
                      <p className="text-stone-600 leading-relaxed">{mountain.howToGetThere.fromDavao}</p>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-500 mr-6 shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-stone-900 mb-2">From Cagayan de Oro</h4>
                      <p className="text-stone-600 leading-relaxed">{mountain.howToGetThere.fromCDO}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Section */}
              <div>
                <h3 className="text-2xl font-black text-stone-900 mb-8">Interactive Map</h3>
                <MapEmbed lat={mountain.coordinates.lat} lng={mountain.coordinates.lng} name={mountain.name} />
                <p className="mt-4 text-xs text-stone-400 italic text-center">Interactive map showing the general location of {mountain.name}. Use zoom controls to explore the terrain.</p>
              </div>
            </div>

              {/* Weather & CTA */}
              <div className="space-y-8">
                <WeatherWidget 
                  lat={mountain.coordinates.lat} 
                  lng={mountain.coordinates.lng} 
                  forecastUrl={mountain.forecastUrl}
                />
                
                {/* Things to Bring */}
                <div className="bg-stone-50 p-8 rounded-3xl border border-stone-100">
                <h4 className="text-lg font-black text-stone-900 mb-6">Things to Bring</h4>
                <ul className="space-y-4">
                  {mountain.thingsToBring.map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-stone-600">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 mr-3"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Safety Reminders */}
              <div className="bg-rose-50 p-8 rounded-3xl border border-rose-100">
                <h4 className="text-lg font-black text-rose-900 mb-6 flex items-center">
                  <ShieldCheck size={20} className="mr-2" /> Safety Reminders
                </h4>
                <ul className="space-y-4">
                  {mountain.safetyReminders.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-rose-800">
                      <Info size={14} className="mr-2 mt-1 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="bg-stone-900 p-8 rounded-3xl text-white shadow-xl shadow-stone-200">
                <h4 className="text-xl font-bold mb-4">Ready to Climb?</h4>
                <p className="text-stone-400 text-sm mb-6 leading-relaxed">Book your expedition through our official partner, Trailadventours, for a safe and organized experience.</p>
                <a 
                  href="https://www.trailadventours.com/philippine-mountains/trek-adventours"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-500 transition-colors text-center mb-4 flex items-center justify-center gap-2"
                >
                  <CreditCard size={18} /> Book This Trek
                </a>
                <div className="pt-4 border-t border-stone-800">
                  <h5 className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-3">Trek Inclusions:</h5>
                  <ul className="space-y-2">
                    {['Roundtrip Transportation', 'Professional Guides', 'All Permits & Fees', 'Camping Meals', 'Group Equipment', 'Personalized Certificate'].map((inc, i) => (
                      <li key={i} className="flex items-center text-[10px] text-stone-400">
                        <ShieldCheck size={10} className="mr-2 text-emerald-500" /> {inc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm">
                <h4 className="text-lg font-black text-stone-900 mb-4">Direct Contact</h4>
                <p className="text-stone-500 text-sm mb-6 leading-relaxed">For permit-only inquiries, contact the local tourism office.</p>
                <a 
                  href={`tel:${mountain.permits.contact.replace(/\s/g, '')}`}
                  className="block w-full border border-stone-200 text-stone-600 py-3 rounded-2xl font-bold hover:bg-stone-50 transition-colors text-center text-sm"
                >
                  Call Tourism Office
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const BookingsPage = () => (
  <div className="pt-20 bg-white">
    {/* Hero */}
    <section className="relative h-[50vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000" 
          alt="Mountain Trekking" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-[2px]"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">Book Your Expedition</h1>
          <p className="text-emerald-400 font-bold tracking-widest uppercase text-sm">Professional Guided Treks Across the Globe</p>
        </motion.div>
      </div>
    </section>

    {/* Booking Integration */}
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center text-emerald-600 font-bold mb-4">
              <CreditCard size={20} className="mr-2" /> <span>Official Booking Partner</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-stone-900 mb-8">Trailadventours: Trek with the Experts</h2>
            <p className="text-stone-600 leading-relaxed mb-6">
              We have partnered with Trailadventours, a leading mountain trekking organizer, to provide you with safe, organized, and environmentally conscious expeditions.
            </p>
            <p className="text-stone-600 leading-relaxed mb-10">
              Whether you're aiming for the summit of Mount Apo or exploring remote mountain ranges, Trailadventours handles all the logistics—from permits and transportation to professional guides and camping meals.
            </p>
            
            <div className="bg-stone-50 p-8 rounded-[40px] border border-stone-100 mb-10">
              <h4 className="text-xl font-bold text-stone-900 mb-6">Standard Trek Inclusions</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Roundtrip Transportation',
                  'Professional Mountain Guides',
                  'All Necessary Permits',
                  'Camping Meals (B, L, D)',
                  'Group Camping Equipment',
                  'Personalized Trek Certificate',
                  'Trailadventours Shirt/Badge',
                  'First Aid & Emergency Support'
                ].map((inc, i) => (
                  <div key={i} className="flex items-center text-sm text-stone-600">
                    <ShieldCheck size={16} className="mr-3 text-emerald-500 shrink-0" /> {inc}
                  </div>
                ))}
              </div>
            </div>

            <a 
              href="https://www.trailadventours.com/philippine-mountains/trek-adventours"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-emerald-600 text-white px-10 py-5 rounded-full font-bold hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-100"
            >
              Explore Available Treks <ExternalLink size={18} />
            </a>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&q=80&w=1000" 
                alt="Hikers on trail" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -right-10 bg-white p-8 rounded-3xl shadow-2xl border border-stone-100 hidden md:block">
              <div className="text-4xl font-black text-emerald-600 mb-1">100%</div>
              <div className="text-xs font-bold text-stone-500 uppercase tracking-widest">Safety Record</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* How it Works */}
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-stone-900 mb-4">How to Book Your Trek</h2>
          <p className="text-stone-500">Simple steps to start your mountain adventure.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Choose Peak', desc: 'Select your target mountain from our curated list of Philippine peaks.' },
            { step: '02', title: 'Check Dates', desc: 'Visit Trailadventours to see scheduled group treks or request a private trip.' },
            { step: '03', title: 'Register', desc: 'Fill out the registration form and provide necessary medical clearances.' },
            { step: '04', title: 'Confirm', desc: 'Secure your slot with a deposit and receive your pre-climb briefing kit.' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm border border-stone-100">
              <div className="text-4xl font-black text-emerald-100 mb-6">{item.step}</div>
              <h4 className="text-xl font-bold text-stone-900 mb-3">{item.title}</h4>
              <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const CulturePage = () => (
  <div className="pt-20 bg-white">
    {/* Hero */}
    <section className="relative h-[40vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://picsum.photos/seed/ph-culture/1920/1080" 
          alt="Philippine Culture" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-[2px]"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">Filipino Culture & Heritage</h1>
          <p className="text-emerald-400 font-bold tracking-widest uppercase text-sm">A Vibrant Tapestry of Traditions</p>
        </motion.div>
      </div>
    </section>

    {/* Cuisines */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-stone-900 mb-4">Must-Try Traditional Cuisines</h2>
          <p className="text-stone-500">Discover the flavors that define the Philippine archipelago.</p>
        </div>
        
        {cuisines.map((cat, idx) => (
          <div key={idx} className="mb-20 last:mb-0">
            <h3 className="text-xl font-bold text-emerald-600 mb-8 uppercase tracking-wider border-l-4 border-emerald-600 pl-4">{cat.category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {cat.items.map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className="bg-stone-50 rounded-3xl overflow-hidden border border-stone-100 shadow-sm"
                >
                  <div className="h-48 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-6">
                    <h4 className="font-bold text-stone-900 mb-2">{item.name}</h4>
                    <p className="text-stone-500 text-xs leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Festivals */}
    <section className="py-24 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Vibrant Festivals</h2>
          <p className="text-stone-400">Experience the colorful celebrations of life and faith.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {festivals.map((fest, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative h-[400px] rounded-[40px] overflow-hidden shadow-2xl"
            >
              <img src={fest.image} alt={fest.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10">
                <span className="inline-block px-3 py-1 bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">
                  {fest.date}
                </span>
                <h3 className="text-2xl font-black mb-2">{fest.name}</h3>
                <p className="text-stone-300 text-sm leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-500">{fest.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedMountain, setSelectedMountain] = useState<Mountain | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) setUser(data.user);
    };
    checkAuth();
  }, []);

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    setSelectedMountain(null);
    window.scrollTo(0, 0);
  };

  const handleSelectMountain = (m: Mountain) => {
    setSelectedMountain(m);
    setCurrentView('mountain-detail');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-stone-900 selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar onNavigate={handleNavigate} currentView={currentView} />
      
      <main>
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <HomePage onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentView === 'mountain-detail' && selectedMountain && (
            <motion.div key="detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <DetailPage mountain={selectedMountain} onBack={() => handleNavigate('mountains')} />
            </motion.div>
          )}
          {currentView === 'mountains' && (
            <motion.div key="mountains" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="pt-40 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <h2 className="text-4xl font-black mb-12">All Mountains</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {mountains.map((m) => (
                      <MountainCard key={m.id} mountain={m} onClick={() => handleSelectMountain(m)} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          {currentView === 'services' && (
            <motion.div key="services" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ServicesPage />
            </motion.div>
          )}
          {currentView === 'culture' && (
            <motion.div key="culture" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CulturePage />
            </motion.div>
          )}
          {currentView === 'bookings' && (
            <motion.div key="bookings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <BookingsPage />
            </motion.div>
          )}
          {currentView === 'community' && (
            <motion.div key="community" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CommunityPage user={user} onOpenAuth={() => setIsAuthModalOpen(true)} />
            </motion.div>
          )}
          {currentView === 'about' && (
            <motion.div key="about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <AboutPage />
            </motion.div>
          )}
          {currentView === 'contact' && (
            <motion.div key="contact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ContactPage />
            </motion.div>
          )}
          {currentView === 'privacy-policy' && (
            <motion.div key="privacy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <PrivacyTermsPage />
            </motion.div>
          )}
          {currentView === 'start-exploring' && (
            <motion.div key="exploring" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <StartExploringPage onSelectMountain={handleSelectMountain} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />
      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onAuthSuccess={async () => {
          const res = await fetch('/api/auth/me');
          const data = await res.json();
          if (data.user) setUser(data.user);
        }} 
      />
    </div>
  );
}
