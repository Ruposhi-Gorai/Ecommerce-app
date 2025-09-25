import React from "react";
import image from '../assets/images/s.jpg'

export default function About() {
  return    <>
            <section class="container py-5 my-5">
  <div class="row align-items-center">
    <div class="col-md-6 p-5">
      <img src={image} class="img-fluid rounded shadow " alt="Our Story"/>
    </div>
    <div class="col-md-6">
      <h2>Our Story</h2>
      <p>
        At <strong>YourShop</strong>, we believe shopping should be simple, fast, and enjoyable.  
        Founded in 2020, our mission has been to provide quality products at fair prices,  
        while delivering an unmatched online shopping experience.  
      </p>
      <p>
        From everyday essentials to unique finds, we bring you carefully curated collections  
        that make your life easier and happier.
      </p>
    </div>
  </div>
</section>
            </>;
            }
