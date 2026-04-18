import React, { useState } from 'react';
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import '../styles/CheckOut.css';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function CheckOut({setOrder}) {
    const [billingToggle, setBillingToggle] = useState(true);
    const [shippingToggle, setShippingToggle] = useState(true);
    const [paymentToggle, setPaymentToggle] = useState(true);
    const [paymentMethod, setPaymentMethod] = useState("cod");

    const [shippingInfo, setShippingInfo] = useState({
        address: '',
        city: '',
        zip: ''
    })
    const cart = useSelector(state => state.cart)
    const navigate = useNavigate()

    const handleOrder = () => {
        const newOrder = {
            products: cart.products,
            orderNumber: '12344',
            shippingInformation: shippingInfo,
            totalPrice: cart.totalPrice 
        }
        setOrder(newOrder)
        navigate('/order-confirmation')
    }




    return (
        <div className="checkout-container">
            <h3 className="checkout-title">CHECKOUT</h3>

            <div className="row-layout">
                <div className="left-section">
                    {/* Billing Section */}
                    <div className="section-box">
                        <div className="section-header" onClick={() => setBillingToggle(!billingToggle)}>
                            <h3>Billing Information</h3>
                            {billingToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={`toggle-section ${billingToggle ? '' : 'hidden'}`}>
                            <label className="input-label">Name</label>
                            <input type="text" name="name" placeholder="Enter Name" className="input-field" />
                            <label className="input-label">Email</label>
                            <input type="email" name="email" placeholder="Enter Email" className="input-field" />
                            <label className="input-label">Phone</label>
                            <input type="text" name="phone" placeholder="Enter Phone #" className="input-field" />
                        </div>
                    </div>

                    <div className="section-box">
                        <div className="section-header" onClick={() => setShippingToggle(!shippingToggle)}>
                            <h3>Shipping Information</h3>
                            {shippingToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={shippingToggle ? '' : 'hidden'}>
                            <label className="input-label">Address</label>
                            <input type="text" name="address" placeholder="Enter Address" className="input-field" onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}/>
                            <label className="input-label">City</label>
                            <input type="text" name="city" placeholder="Enter City Name" className="input-field" onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})} />

                            <label className="input-label">Zip Code</label>
                            <input type="text" name="zipcode" placeholder="Enter Zip Code" className="input-field" onChange={(e) => setShippingInfo({...shippingInfo, zip: e.target.value})}/>
                        </div>
                    </div>

                    {/* Payment Section */}
                    <div className="section-box">
                        <div className="section-header" onClick={() => setPaymentToggle(!paymentToggle)}>
                            <h3>Payment Method</h3>
                            {paymentToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={paymentToggle ? '' : 'hidden'}>
                            <div className="radio-option">
                                <input
                                    type="radio"
                                    name="payment"
                                    checked={paymentMethod === "cod"}
                                    onChange={() => setPaymentMethod("cod")}
                                />
                                <label className="radio-label">Cash on Delivery</label>
                            </div>

                            <div className="radio-option">
                                <input
                                    type="radio"
                                    name="payment"
                                    checked={paymentMethod === "dc"}
                                    onChange={() => setPaymentMethod("dc")}
                                />
                                <label className="radio-label">Debit Card</label>
                            </div>

                            {paymentMethod === "dc" && (
                                <div className="card-info">
                                    <h3 className="input-label">Debit Card Information</h3>
                                    <label className="input-label">Card Number</label>
                                    <input type="text" className="card-input" placeholder="Enter Card Number" required />

                                    <label className="input-label">Card Holder Name</label>
                                    <input type="text" className="card-input" placeholder="Enter Card Holder Name" required />

                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <div style={{ flex: 1 }}>
                                            <label className="input-label">Expire Date</label>
                                            <input type="text" className="card-input" placeholder="MM/YY" />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <label className="input-label">CVV</label>
                                            <input type="text" className="card-input" placeholder="CVV" />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>



                <div className='order-summary-box'>
                    <h3 className='order-title'>Order Summary</h3>
                    <div className='product-list'>
                        {cart.products.map((product) => (
                            <div key={product.id} className='product-item'>
                                <div className='product-details'>
                                    <img src={product.image} alt={product.name} className='product-img' />
                                    <div className='product-info'>
                                        <h4 className='product-name'>{product.name}</h4>
                                        <p className='product-qty'>${product.price} x {product.quantity}</p>
                                    </div>
                                </div>
                                <div className='product-total'>${product.price * product.quantity}</div>
                            </div>
                        ))}
                    </div>

                    <div className='order-total-box'>
                        <div className='total-row'>
                            <span>Total Price:</span>
                            <span className='total-amount'>${cart.totalPrice.toFixed(2)}</span>
                        </div>
                    </div>

                    <button className='place-order-btn' onClick={handleOrder}>Place Order</button>
                </div>

            </div>
        </div>
    );
}

export default CheckOut;
