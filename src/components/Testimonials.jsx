import React from 'react'
import "../styles/Testimonials.css";
import image_1 from "../assets/images/feedback-image/Feedback person-1.png";
import image_2 from "../assets/images/feedback-image/Feedback person-2.png";
import image_3 from "../assets/images/feedback-image/Feedback person-3.png";

function Testimonials() {

    const review = [

        {
            image: image_1,
            name: 'Dianna Kimwealth',
            title: 'Robo Construction',
            feedback: '"I love how lightweight and comfortable this watch is. It perfect for everyday wear."',
        },

        {
            image: image_2,
            name: 'John Welberg',
            title: 'Solid Iron Corp',
            feedback: '"This watch is exactly what I was looking for. It stylish, functional, and fits my budget perfectly."',
        },

        {
            image: image_3,
            name: 'Sarah Rahman',
            title: 'South Compton Architecture',
            feedback: '"The band on this watch is both stylish and incredibly comfortable. It perfect for all-day wear."',
        },


    ]

    return (
        <>
            <div class="testimonials">
                {review.map((item) => (
                    <div class="testimonial">
                        <img src={item.image} alt="Customer 1" />
                        <h4>{item.name}</h4>
                        <h5>{item.title}</h5>
                        <p>{item.feedback}</p>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Testimonials




