import React from 'react'
import { FaCertificate, FaLock, FaMoneyBillWave, FaShippingFast } from 'react-icons/fa'
import "../styles/InfoSection.css";


function InfoSection({ items }) {

    const infoItems = [
        {
            icon: <FaShippingFast style={{color : ' #00B0AD'}} />,
            title: 'Free Shipping',
            description: 'Get your orders delivered to your doorstep for free.',
        },

        {
            icon: <FaCertificate style={{color : ' #00B0AD'}} />,
            title: 'Quality Guarantee',
            description: 'We guarantee top-notch quality for all our products.',
        },

        {
            icon: <FaMoneyBillWave style={{color : ' #00B0AD'}}/>,
            title: 'Daily Offers',
            description: 'Enjoy new deals and discounts every day.',
        },

        {
            icon: <FaLock style={{color : ' #00B0AD'}}/>,
            title: '100% Secure Payment',
            description: 'Your payment information is always safe with us.',
        },
    ];

    return (
        <>
            <div className="service-section">
                <div className="service">
                    {infoItems.map((item, index) => (
                        <div key={index} className='service-data'>
                            <div className='icon-title'>
                                <h3>{item.icon}</h3>
                                <h3>{item.title}</h3>
                            </div>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default InfoSection