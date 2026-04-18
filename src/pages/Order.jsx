import React from 'react';
import "../styles/Order.css";
import { useNavigate } from 'react-router-dom';

function Order({ order }) {
  if (!order || !order.shippingInformation) return null;

  const navigate = useNavigate()

  return (
    <div className='order-container'>
      <h2 className='order-heading'>Thank you for your order</h2>
      <p className='order-subtext'>
        Your Order has been placed successfully. You will receive an email confirmation shortly.
      </p>

      <div className='order-summarys'>
        <h3 className='summary-heading'>Order Summary</h3>
        <p className='summary-para'>Order Number: {order.orderNumber}</p>

        <div className='shipping-info'>
          <h4>Shipping Information</h4>
          <p>{order.shippingInformation.address}</p>
          <p>{order.shippingInformation.city}</p>
          <p>{order.shippingInformation.zip}</p>
        </div>

        <div className='products-ordered'>
          <h4>Products Ordered</h4>
          {order.products.map(product => (
            <div key={product.id} className='product-row'>
              <p>{product.name} (x{product.quantity})</p>
              <p>${(product.price * product.quantity).toFixed(2)}</p>
            </div>
          ))}


          <div className='total-price'>
            <span>Total Price:</span>
            <span className='price-value'>${order.totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className='order-buttons'>
        <button className='track-btn'>Order Tracking</button>
        <button className='shop-btn' onClick={() => navigate('/')}>Continue Shopping</button>
      </div>
    </div>
  );
}

export default Order;
