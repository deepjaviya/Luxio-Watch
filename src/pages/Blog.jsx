import React from 'react'
import "../styles/Blog.css";
import BlogAll from '../components/BlogAll';
import BlogCard from '../components/BlogCard';

function Blog() {

  
  return (
    <>
    <section>
      <div className="blog-box" style={{paddingTop: '70px', justifyItems: 'center', alignItems: 'center'}}>
        <div className="blog-data">
          <div className="blog-content">
            <BlogCard variant='default'/>
          </div>

          <div className="all-blog">
            <BlogAll />
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default Blog