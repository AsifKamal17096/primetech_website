import React, { useContext, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BlogContext } from '../context/BlogContext';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, ArrowLeft, Send, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const BlogPost = () => {
  const { id } = useParams();
  const { posts, addComment } = useContext(BlogContext);
  const post = posts.find(p => p.id === parseInt(id));

  const [commentForm, setCommentForm] = useState({ user: '', text: '' });

  if (!post) {
    return <div className="min-h-screen bg-dark text-white flex items-center justify-center">Post not found</div>;
  }

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (commentForm.user.trim() && commentForm.text.trim()) {
      addComment(post.id, commentForm);
      setCommentForm({ user: '', text: '' });
    }
  };

  return (
    <div className="bg-dark min-h-screen text-white pt-24 pb-12">
      <Helmet>
        <title>{post.title} | Prime Tech Blog</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <div className="container mx-auto px-6 max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="mb-8">
            <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" /> {post.date}
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" /> {post.author}
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden mb-12 aspect-video">
            <img src={post.image} alt={post.title} crossOrigin="anonymous" className="w-full h-full object-cover" />
          </div>

          <div 
            className="prose prose-invert prose-lg max-w-none mb-16 text-gray-300"
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />

          <div className="border-t border-white/10 pt-12">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <MessageCircle className="w-6 h-6 text-primary" />
              Comments ({post.comments.length})
            </h3>

            <div className="space-y-6 mb-12">
              {post.comments.length === 0 ? (
                <p className="text-gray-500 italic">No comments yet. Be the first to share your thoughts!</p>
              ) : (
                post.comments.map(comment => (
                  <div key={comment.id} className="bg-white/5 p-6 rounded-xl border border-white/5">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-white">{comment.user}</span>
                      <span className="text-xs text-gray-500">{comment.date}</span>
                    </div>
                    <p className="text-gray-300">{comment.text}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleCommentSubmit} className="bg-secondary/30 p-8 rounded-2xl border border-white/5">
              <h4 className="text-xl font-bold mb-6">Leave a Comment</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={commentForm.user}
                  onChange={(e) => setCommentForm({ ...commentForm, user: e.target.value })}
                  className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none w-full"
                />
              </div>
              <textarea
                placeholder="Share your thoughts..."
                required
                rows="4"
                value={commentForm.text}
                onChange={(e) => setCommentForm({ ...commentForm, text: e.target.value })}
                className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none w-full mb-4"
              />
              <button 
                type="submit"
                className="bg-primary text-black font-bold px-8 py-3 rounded-lg hover:bg-green-400 transition-colors flex items-center gap-2"
              >
                Post Comment <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.article>
      </div>
    </div>
  );
};

export default BlogPost;