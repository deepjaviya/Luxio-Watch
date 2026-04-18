import React, { useEffect, useState } from 'react';
import { mockData } from '../assets/MockData';
import { Link, useParams } from 'react-router-dom';
import { addToCart } from '../redux/cartSlice';
import { useDispatch } from 'react-redux';

function ProductDetail() {


   useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  }, []);

  const dispatch = useDispatch();
  const { id, category } = useParams();

  const productList =
    category === 'men' ? mockData.menWatches : category === 'women' ? mockData.womenWatches : [];

  const product = productList.find((item) => item.id === parseInt(id));

  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(addToCart({ ...product, quantity }));
    alert('Product added successfully!');
  };

  const increaseQty = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQty = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div className="product-detail">
      <div className="product-content">
        <div className="row">
          <div
            className="col-md-5"
          >
            <div className="product-image">
              <img src={product.image} alt="" />
            </div>
          </div>

          <div className="col-md-7" >
            <div className="product-data">
              <h2>{product.name}</h2>
              <h4>₹{product.price}</h4>
              <p>{product.description}</p>
              <div className="quantity-section">
                <button className="qty-btn" onClick={decreaseQty}>-</button>
                <span className="qty-value">{quantity}</span>
                <button className="qty-btn" onClick={increaseQty}>+</button>
              </div>

              <div className="cart-buy">
                <Link to="/" className="cart" onClick={(e) => handleAddToCart(e, product)}>Add to Cart</Link>
                <Link to="/" className="buy">Buy Now</Link>
              </div>

              <div className="product-specs">
                <h5>Specifications:</h5>
                <ul>
                  {product.specs.map((item, index) => (
                    <li key={index}>
                      {item.label}: {item.value}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
