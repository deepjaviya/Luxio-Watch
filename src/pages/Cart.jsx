import React, { useEffect, useState } from 'react'
import "../styles/Cart.css";
import EmptyCart from '../assets/images/emptycart.jpg'
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../redux/cartSlice';
import { FaTrashAlt } from 'react-icons/fa';
import Modal from '../components/Modal';
import ChangeAddress from '../components/ChangeAddress';
import { useNavigate } from 'react-router-dom';

function Cart() {

   useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  }, []);

  const cart = useSelector(state => state.cart)
  const [address, setAddress] = useState('main street, 0012')
  const [isModelOpen, setIsModelOpen] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate();

  return (
    <div className='cart-container'>
      {cart.products.length > 0 ? (
        <div>
          <h3 className='cart-title'>SHOPPING CART</h3>
          <div className='cart-layout'>
            <div className='cart-products'>
              <div className='cart-header'>
                <p>PRODUCTS</p>
                <div className='cart-header-values'>
                  <p>PRICE</p>
                  <p>QUANTITY</p>
                  <p>SUBTOTAL</p>
                  <p>REMOVE</p>
                </div>
              </div>

              <div className='cart-box'>
                {cart.products.map((product) => (
                  <div key={product.id} className='cart-item'>
                    <div className='cart-item-info'>
                      <img src={product.image} alt="" className='cart-item-image' />
                      <div className='cart-item-name'>{product.name}</div>
                    </div>

                    <div className='cart-item-actions'>
                      <p>${product.price}</p>

                      <div className='cart-quantity'>
                        <button className="qty-btn" onClick={() => dispatch(decreaseQuantity(product.id))}>-</button>
                        <p className="qty-value">{product.quantity}</p>
                        <button className="qty-btn" onClick={() => dispatch(increaseQuantity(product.id))}>+</button>
                      </div>

                      <p>${(product.quantity * product.price).toFixed(2)}</p>

                      <button className='cart-remove-btn' onClick={() => dispatch(removeFromCart(product.id))}>
                        <FaTrashAlt />
                      </button>

                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className='cart-summary'>
              <h3 className='cart-summary-title'>CART TOTAL</h3>
              <div className='cart-summary-row'>
                <span>TOTAL ITEMS:</span>
                <span>{cart.totalQuantity}</span>
              </div>

              <div className='cart-summary-shipping'>
                <p>Shipping:</p>
                <p>Shipping to</p>
                <span className='cart-summary-address'>{address}</span>
                <button className='cart-change-address' onClick={() => setIsModelOpen(true)}>change address</button>
              </div>

              <div className='cart-summary-total'>
                <span>Total Price:</span>
                <span>${cart.totalPrice.toFixed(2)}</span>
              </div>
              <button className='cart-checkout-btn' onClick={() => navigate('/checkout')}>Proceed to checkout</button>
            </div>
          </div>

          <Modal isModelOpen={isModelOpen} setIsModelOpen={setIsModelOpen}>
            <ChangeAddress setAddress={setAddress} setIsModelOpen={setIsModelOpen} />
          </Modal>
        </div>
      ) : (
        <div className='cart-empty'>
          <img src={EmptyCart} alt="" />
        </div>
      )}
    </div>
  )
}

export default Cart

