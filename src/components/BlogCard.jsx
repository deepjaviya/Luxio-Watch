import React from 'react'
import { useNavigate } from 'react-router-dom';
import { data } from '../assets/MockData';




function BlogCard({ variant }) {

  const navigate = useNavigate();

  const handleCardClick = (id) => {
   navigate(`/BlogDetail/${id}`);
  }


  return (
    <>

      <div className={`card-data ${variant}`}>
        {data.map((item, index) => (
          <div className={`card-1 ${variant}-card`} key={index} onClick={() => handleCardClick(item.id)}>
            <img src={item.image} className={`card-img-top-1 ${variant}-img`} alt="..." />
            <div className={`card-body-1 ${variant}-body`}>
              <h6 className={`date ${variant}-date`}>{item.date}</h6>
              <h5 className={`card-title-1 ${variant}-title`}>{item.title}</h5>
              <p className={`card-text-1 ${variant}-text`}>{item.description}</p>
              <p className={`read ${variant}-read`}>Read More</p>
            </div>
          </div>
        ))}
      </div>

    </>
  )
}

export default BlogCard