import React, { createContext, useState, useEffect } from 'react';
import { initialPosts } from '../data/posts';

export const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem('blog_posts');
    return savedPosts ? JSON.parse(savedPosts) : initialPosts;
  });

  useEffect(() => {
    localStorage.setItem('blog_posts', JSON.stringify(posts));
  }, [posts]);

  const addPost = (newPost) => {
    const post = {
      ...newPost,
      id: posts.length + 1,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      comments: []
    };
    setPosts([post, ...posts]);
  };

  const addComment = (postId, comment) => {
    const updatedPosts = posts.map(post => {
      if (post.id === parseInt(postId)) {
        return {
          ...post,
          comments: [...post.comments, { id: Date.now(), ...comment, date: new Date().toLocaleDateString() }]
        };
      }
      return post;
    });
    setPosts(updatedPosts);
  };

  return (
    <BlogContext.Provider value={{ posts, addPost, addComment }}>
      {children}
    </BlogContext.Provider>
  );
};