
import React, { useState, useMemo } from 'react';
import { INITIAL_REVIEWS } from '../constants';
import { Review } from '../types';

const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [sortBy, setSortBy] = useState<'recent' | 'rating'>('recent');
  const [showForm, setShowForm] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    author: '',
    title: '',
    content: '',
    rating: 5,
    location: ''
  });

  const sortedReviews = useMemo(() => {
    return [...reviews].sort((a, b) => {
      if (sortBy === 'recent') return b.timestamp - a.timestamp;
      return b.rating - a.rating;
    });
  }, [reviews, sortBy]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview: Review = {
      id: Date.now().toString(),
      ...formData,
      date: new Date().toLocaleDateString(),
      timestamp: Date.now()
    };
    setReviews([newReview, ...reviews]);
    setShowForm(false);
    setFormData({ author: '', title: '', content: '', rating: 5, location: '' });
  };

  return (
    <div className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Header & Stats */}
          <div className="lg:w-1/3">
            <h2 className="text-[#C2410C] font-bold uppercase tracking-[0.3em] text-xs mb-4">Real Reviews</h2>
            <h3 className="text-5xl font-serif font-bold text-[#292524] mb-8 leading-tight">Voice of the Plains</h3>
            <p className="text-stone-600 mb-10 text-lg italic">
              "This has been part of our Auburn Football Tradition for over 20 years! We love the food, and we love the owners."
            </p>
            
            <div className="bg-stone-50 p-8 rounded-3xl border border-stone-100 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-6xl font-serif font-bold text-[#292524]">4.9</span>
                <div>
                  <div className="flex text-yellow-500 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    ))}
                  </div>
                  <p className="text-sm text-stone-500 font-bold uppercase tracking-widest">Global Avg Rating</p>
                </div>
              </div>
              <button 
                onClick={() => setShowForm(!showForm)}
                className="w-full py-4 bg-[#292524] text-white font-bold rounded-xl hover:bg-stone-800 transition-all uppercase tracking-widest text-xs"
              >
                {showForm ? 'Cancel Review' : 'Write a Review'}
              </button>
            </div>
          </div>

          {/* List & Form */}
          <div className="lg:w-2/3">
            {showForm ? (
              <div className="bg-stone-50 p-8 rounded-3xl border border-stone-100 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <h4 className="text-2xl font-serif font-bold text-[#292524] mb-8">Share Your Tradition</h4>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input 
                      required
                      placeholder="Your Name"
                      className="w-full bg-white px-5 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-700 outline-none"
                      value={formData.author}
                      onChange={e => setFormData({...formData, author: e.target.value})}
                    />
                    <input 
                      placeholder="Location (e.g. Auburn, AL)"
                      className="w-full bg-white px-5 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-700 outline-none"
                      value={formData.location}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                  <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-stone-200">
                    <span className="text-sm font-bold text-stone-500 uppercase tracking-widest">Rating</span>
                    <div className="flex gap-2">
                      {[1,2,3,4,5].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setFormData({...formData, rating: num})}
                          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                            formData.rating >= num ? 'bg-yellow-100 text-yellow-600' : 'bg-stone-100 text-stone-300 hover:bg-stone-200'
                          }`}
                        >
                          <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        </button>
                      ))}
                    </div>
                  </div>
                  <input 
                    required
                    placeholder="Review Title"
                    className="w-full bg-white px-5 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-700 outline-none"
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                  />
                  <textarea 
                    required
                    rows={4}
                    placeholder="Tell us about your experience..."
                    className="w-full bg-white px-5 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-700 outline-none resize-none"
                    value={formData.content}
                    onChange={e => setFormData({...formData, content: e.target.value})}
                  />
                  <button type="submit" className="px-10 py-4 bg-[#C2410C] text-white font-bold rounded-xl hover:bg-orange-800 transition-all uppercase tracking-widest text-sm shadow-lg shadow-orange-900/20">
                    Post Review
                  </button>
                </form>
              </div>
            ) : (
              <div>
                <div className="flex justify-end gap-4 mb-8">
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-widest self-center">Sort by</span>
                  <select 
                    className="bg-stone-50 border-none text-sm font-bold text-stone-600 outline-none cursor-pointer"
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value as any)}
                  >
                    <option value="recent">Most Recent</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
                
                <div className="space-y-8">
                  {sortedReviews.map((review) => (
                    <div 
                      key={review.id} 
                      className="p-8 border-b border-stone-100 last:border-0 hover:bg-stone-50 transition-colors rounded-3xl group"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex gap-1 text-yellow-500">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className={`w-4 h-4 fill-current ${i < review.rating ? 'text-yellow-500' : 'text-stone-200'}`} viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-xs text-stone-400 font-medium">{review.date}</span>
                      </div>
                      <h4 className="text-xl font-bold text-[#292524] mb-3 font-serif italic group-hover:text-[#C2410C] transition-colors">
                        {review.title}
                      </h4>
                      <p className="text-stone-600 leading-relaxed italic mb-6">
                        "{review.content}"
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 font-bold font-serif uppercase">
                          {review.author.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#292524]">{review.author}</p>
                          <p className="text-[10px] text-stone-400 uppercase tracking-widest">{review.location || 'Verified Customer'}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-stone-100 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50 blur-3xl pointer-events-none"></div>
    </div>
  );
};

export default Reviews;
