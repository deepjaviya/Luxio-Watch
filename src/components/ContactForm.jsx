import React from 'react'
import "../styles/Contact.css";

function ContactForm() {
  return (
    <>
     <div className="col-md-7">
      <h3 className="mb-4">Tell Us Your Message</h3>
      <form>
        <div className="mb-3">
          <label className="form-label">Your Name <span className="text-danger">*</span></label>
          <input type="text" className="form-control" placeholder="Full Name" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Your Email <span className="text-danger">*</span></label>
          <input type="email" className="form-control" placeholder="Email Address" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Subject</label>
          <input type="text" className="form-control" placeholder="Subject" />
        </div>
        <div className="mb-3">
          <label className="form-label">Your Message</label>
          <textarea className="form-control" rows="5" placeholder="Message"></textarea>
        </div>
        <button type="submit" className="submit-btn">Send Message</button>
      </form>
    </div>
    </>
  )
}

export default ContactForm