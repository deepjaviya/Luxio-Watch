
import React from 'react'
import GoogleMap from '../components/GoogleMap'
import ContactForm from '../components/ContactForm'
import ContactDetails from '../components/ContactDetails'

function Contact() {
  return (
    <>
      <section>
        <GoogleMap />
      </section>

      <section>
        <div className="container my-5">
          <div className="row">
            <ContactForm />
            <ContactDetails />
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact