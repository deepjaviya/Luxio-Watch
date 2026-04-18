import React from 'react'
import "../styles/Blog.css";
import { Link } from 'react-router-dom';
import BlogCard from './BlogCard';

function BlogAll() {
  return (
    <>
      <div className="search-bar">
          <div className="search-box">
            <input type='search' placeholder='Search our store' />
            <button>Search</button>
          </div>

          <div className="resent-post">
            <div className="blog-head">
              <h6>Recent Post</h6>
              <BlogCard variant='miniblog' />
            </div>

          <div className="archive">
            <h6>Archive</h6>
            <BlogCard variant='blogtitle' />
          </div>
        </div>
      </div>
    </>
  )
}

export default BlogAll