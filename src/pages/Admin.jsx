import React, { useState, useContext } from 'react';
import { BlogContext } from '../context/BlogContext';
import { Helmet } from 'react-helmet-async';
import { Plus, Save, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Admin = () => {
  const { addPost } = useContext(BlogContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    image: '',
    author: '',
    category: '',
    tags: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPost = {
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim())
    };
    addPost(newPost);
    navigate('/');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-dark min-h-screen text-white pt-24 pb-12">
      <Helmet>
        <title>Admin Dashboard | Create Post</title>
      </Helmet>

      <div className="container mx-auto px-6 max-w-3xl">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="bg-secondary/30 p-8 rounded-2xl border border-white/5">
          <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Plus className="w-8 h-8 text-primary" /> Create New Post
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Title</label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Author</label>
                <input
                  type="text"
                  name="author"
                  required
                  value={formData.author}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
                <input
                  type="text"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Image URL</label>
              <input
                type="url"
                name="image"
                required
                placeholder="https://..."
                value={formData.image}
                onChange={handleChange}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Excerpt</label>
              <textarea
                name="excerpt"
                required
                rows="2"
                value={formData.excerpt}
                onChange={handleChange}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Content (HTML supported)</label>
              <textarea
                name="content"
                required
                rows="10"
                value={formData.content}
                onChange={handleChange}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Tags (comma separated)</label>
              <input
                type="text"
                name="tags"
                placeholder="Design, Tech, News"
                value={formData.tags}
                onChange={handleChange}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-primary text-black font-bold py-4 rounded-lg hover:bg-green-400 transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" /> Publish Post
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Admin;