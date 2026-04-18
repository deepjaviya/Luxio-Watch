import React from 'react'
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'
import "../styles/Contact.css";

function ContactDetails() {
  return (
    <>
      <div className="contactdetail col-md-5 p-3">
        <h3 className="mb-3">Contact Us</h3>
        <p className='feeback'>
          We’re always happy to hear from you. Whether you have questions about our products, need help with an order, want to share feedback, or are interested in working with us, we’re here to help. Our dedicated support team is just a message away and ready to provide you with quick, friendly, and professional assistance. Don’t hesitate to reach out — your satisfaction is our priority, and we’ll make sure you feel heard and valued every step of the way.
        </p>

        <div className="contact-data">
          <h5><FaMapMarkerAlt className="me-2" />Address</h5>
          <p>123 Main Street, Anytown, CA 12345 – USA</p>

          <h5><FaPhoneAlt className="me-2" /> Phone</h5>
          <p>Mobile: (08) 123 456 789<br />Hotline: 1009 678 456</p>

          <h5><FaEnvelope className="me-2" /> Phone</h5>
          <p>yourmail@domain.com<br />mail@yourmail.com</p>
        </div>
      </div>
    </>
  )
}

export default ContactDetails