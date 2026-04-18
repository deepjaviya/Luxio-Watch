import React from 'react';
import "../styles/Home.css";
import { useNavigate } from 'react-router-dom';

function ProductCard({ product }) {
  const navigate = useNavigate();

  const truncateText = (text, maxLength) => {
    return text && text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  const handleCardClick = () => {
    navigate(`/product/${product.category}/${product.id}`);
  };

  return (
    <div className="movie-box">
      <div className="movie-card" onClick={handleCardClick}>
        <img src={product.image} className="card-img-top" alt={product.name} />
        <div className="card-body">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text">{truncateText(product.description, 50)}</p>
          <div className="card-price">
            <span className="current-price">₹{product.price}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
