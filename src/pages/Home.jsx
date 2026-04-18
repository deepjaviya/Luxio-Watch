import React, { useEffect } from 'react'
import image_1 from "../assets/images/main-slider/slider-image-1.png";
import image_2 from "../assets/images/main-slider/slider-image-2.png";
import image_3 from "../assets/images/main-slider/slider-image-3.png";
import "../styles/Home.css";
import InfoSection from '../components/InfoSection';
import { AboutDetail, AboutDetail_2 } from '../components/AboutDetail';
import ProductCard from '../components/ProductCard';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts } from '../redux/productSlice';
import { mockData } from '../assets/MockData';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link, useNavigate } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import Testimonials from '../components/Testimonials';




function Home() {

    const dispatch = useDispatch()


    const allMenWatches = useSelector(state => state.product.allMenWatches) || [];
    const allWomenWatches = useSelector(state => state.product.allWomenWatches) || [];


    useEffect(() => {
        dispatch(setProducts(mockData))
    }, [])


    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 4, arrows: false } },
            { breakpoint: 992, settings: { slidesToShow: 3, arrows: false } },
            { breakpoint: 768, settings: { slidesToShow: 3, arrows: false } },
            { breakpoint: 576, settings: { slidesToShow: 2, arrows: false } }
        ]
    };


    return (
        <>

            {/* -------- Slider --------*/}

            <section>
                <div className="slider-container">
                    <div id="carouselExampleCaptions" className="carousel slide carousel-fade" data-bs-ride="carousel">

                        <div className="slider-Content">
                            <div className="content">
                                <h1>CUSTOM WATCHES FOR ANY OCCASION</h1>
                                <p>"Unlock the art of time with meticulously crafted custom watches, tailored to your story and designed for every occasion."</p>
                                <div className="btn-box">
                                    <button className="btn-1">DESIGN & ORDER</button>
                                    <button className="btn-2">REQUEST VIRTUAL SAMPLE</button>
                                </div>
                            </div>
                        </div>
                        <div className="carousel-inner">
                            <div className="carousel-item active">
                                <img src={image_1} className="d-block w-100" alt="Slide 1" />
                            </div>
                            <div className="carousel-item">
                                <img src={image_2} className="d-block w-100" alt="Slide 2" />
                            </div>
                            <div className="carousel-item">
                                <img src={image_3} className="d-block w-100" alt="Slide 3" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>



            {/* -------- Service --------*/}

            <section>
                <InfoSection />
            </section>


            {/* -------- About --------*/}

            <section>
                <AboutDetail />
            </section>


            {/* -------- Men-Product-section -------- */}


            <section>
                <div className="product-section">
                    <div className="product-container">
                        <div className="product-heading">
                            <h2>MOST LOVED WATCHES</h2>
                        </div>

                        <div className="type">
                            <h3>Men's Watch</h3>
                            <Link to="/mensproduct" className="view-all-btn">View All</Link>
                        </div>


                        <Slider {...settings}>
                            {allMenWatches.slice(0, 8).map((product, index) => (
                                <div key={index} className="slide-item">
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </Slider>

                    </div>
                </div>
            </section>





            {/* -------- Women-Product-section -------- */}


            <section>
                <div className="product-section">
                    <div className="product-container" style={{ marginTop: '30px' }}>

                        <div className="type">
                            <h3>Women's Watch</h3>
                            <Link to="/womensproduct" className="view-all-btn">View All</Link>
                        </div>


                        <Slider {...settings}>
                            {allWomenWatches.slice(0, 8).map((product, index) => (
                                <div key={index} className="slide-item">
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </Slider>

                    </div>
                </div>
            </section>




            <section>
                <div className="testimonials-container">
                    <div className="testimonials-detail">
                        <div className="testimonials-heading">
                            <h3>Testimonials</h3>
                            <h2>Latest Blog & News</h2>
                            <p>"My LUXIO watch is always a conversation starter. It's both stylish and functional."</p>
                        </div>
                        <Testimonials />
                    </div>
                </div>
            </section>


            <section>
                <div className="blog-container">
                    <div className="blog-detail">
                        <div className="blog-heading">
                            <h3>Our Blog</h3>
                            <h2>Latest Blog & News</h2>
                        </div>
                        <BlogCard variant="minimal" />
                    </div>
                </div>
            </section>



        </>
    )
}

export default Home



