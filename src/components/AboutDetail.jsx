import React from 'react'
import image_4 from "../assets/images/about-image/about-image-1.jpg";
import image_5 from "../assets/images/about-image/about-image-2.jpg";
import "../styles/Home.css";
import { Link } from 'react-router-dom';


export function AboutDetail() {

    const detail = [
        {
            title: 'About our shop',
            description: 'Welcome to LUXIO, where craftsmanship meets innovation and every detail tells a story. Since our inception, we have been devoted to designing timeless pieces that seamlessly blend classic elegance with modern functionality. Inspired by a deep-rooted passion for horology and guided by an unwavering commitment to quality, each LUXIO timepiece is meticulously crafted to embody precision, durability, and refined sophistication. We merge traditional watchmaking artistry with advanced technology to create enduring symbols of style and purpose. More than just instruments of time, our watches are crafted to inspire confidence, celebrate milestones, and elevate everyday moments with effortless grace.',
            imageUrl: image_4,
        },
    ];

    return (
        <div className="About-section" id="about us">
            {detail.map((item, index) => (
                <div className="About" key={index}>
                    <div className="row">
                        <div className="col-md-6">
                            <div className="img-about">
                                <div className="image-1">
                                    <img src={item.imageUrl} alt="" />
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="img-about">
                                <div className="detail-box">
                                    <h2>{item.title}</h2>
                                    <p>{item.description}</p>
                                    <div className="btn-box-1">
                                        <Link to="/about" className="btn-1">Read More</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}




export function AboutDetail_2() {

    const detail = [
        {
            title_1: 'WELCOME TO LUXIO',

            title_2: 'WIN BEST ONLINE SHOP AT 2025',

            description_1: 'Luxio provide how all this mistaken idea of denouncing pleasure and sing pain was born an will give you a complete account of the system, and expound the actual teachings of the eat explorer of the truth, the mer of human.',

            description_2: 'LUXIO is honored to be crowned the Best Online Shop of 2025 — a prestigious recognition that celebrates our unwavering commitment to exceptional quality, elegant design, and outstanding customer service. This award reflects the care we put into every detail, from timeless watch craftsmanship to a seamless online experience, and stands as a testament to the trust and support of our global community. Thank you for making LUXIO not just a brand, but a lasting legacy.',

            imageUrl: image_5,
        },
    ];

    return (
        <div className="About-section" id="about us">
            {detail.map((item, index) => (
                <div className="About" key={index}>
                    <div className="row">
                        <div className="col-md-6">
                            <div className="img-about">
                                <div className="image-2">
                                    <img src={item.imageUrl} alt="" />
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="img-about">
                                <div className="detail-box">
                                    <div className='about-data_1'>
                                        <h2>{item.title_1.split('LUXIO')[0]}
                                        <span className="luxio-highlight">LUXIO</span>
                                        </h2>
                                        <p>{item.description_1}</p>
                                    </div>

                                    <div className='about-data_2'>
                                        <h5>{item.title_2}</h5>
                                        <p>{item.description_2}</p>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
