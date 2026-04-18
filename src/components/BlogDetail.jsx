import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { data } from '../assets/MockData'; // Make sure the path is correct
import BlogAll from './BlogAll';
import "../styles/Blog.css";

function BlogDetail() {

  useEffect(() => {
      window.scrollTo({
        top: 0,
        behavior: 'instant'
      });
    }, []);


  const { id } = useParams();
  const blogId = parseInt(id); // Convert string to number
  const blog = data.find(item => item.id === blogId);

  if (!blog) {
    return (
      <div className="container py-5 text-center">
        <h2>Blog Not Found</h2>
      </div>
    );
  }

  return (
    <>
      <section>
        <div className="blog-detail" style={{ paddingTop: '70px', justifyItems: 'center', alignItems: 'center' }}>
          <div className="blog-content-1" >
            <div className="blog-head-1">
              <h2>{blog.title}</h2>
              <img src={blog.image} alt=""/>
              {blog.content.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="all-blog">
              <BlogAll />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default BlogDetail;



