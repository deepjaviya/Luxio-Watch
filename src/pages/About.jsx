import React, { useEffect } from 'react'
import { AboutDetail_2 } from '../components/AboutDetail'
import image_6 from "../assets/images/about-image/About-main-image.jpg";
import "../styles/About.css";
import CompanyLogo from '../components/CompanyLogo';
import { FaHandHolding, FaShieldAlt } from 'react-icons/fa';
import { MdBatteryChargingFull, MdVerifiedUser } from 'react-icons/md';
import BlogCard from '../components/BlogCard';



function About() {

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  }, []);

  return (
    <>
      <section>
        <div className="fixed-image">
          <div className="img-1">
            <img src={image_6}  />
          </div>
        </div>
      </section>


      <section>
        <AboutDetail_2 />
      </section>


      <section>
        <div className="benifit-detail" style={{marginTop: '30px'}}>
          <div className="benifit-data">
            <div className="benifit">
              <MdVerifiedUser />
              <p>BUY WITH TITAN’S TRUST</p>
            </div>

            <div className="benifit">
              <MdBatteryChargingFull />
              <p>FREE BATTERY REPLACEMENT</p>
            </div>
          </div>
        </div>
      </section>




      <section>
        <div className="about-container">
          <div className="about-store">
            <div className="about-headline">
              <h5>TRUSTED RETAILERS OF LEADING LUXURY WATCHE BRANDS</h5>
              <p>The Premium Watch Store is your definitive online destination for luxury timepieces. As an authorised retailer
                of global maisons like Versace, Tissot, Seiko, and more, we ensure authenticity and excellence in every
                purchase.</p>
            </div>

            <BlogCard variant="minimal" />
          </div>
        </div>
      </section>


      <section>
        <div className="logo-container">
          <div className="heading" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <h5>ONE TRUSTED DESTINATION</h5>
            <h2 style={{ color: '#00B0AD' }}>20+ INTERNATIONAL BRANDS</h2>
          </div>
          <CompanyLogo />
        </div>
      </section>

      

    </>
  )
}

export default About

