import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

function Testing() {
    const settings = {
        className: "center",
        infinite: true,
        speed: 500,
        centerPadding: "10px",
        slidesToShow: 9,

        swipeToSlide: true,
        afterChange: function(index) {
         
        }
    }
  return (
    <div>
          <div className="slider-container ">
      <Slider {...settings} className='flex justify-center space-x-4 mt-10'>
        <div>
        <div class="text-center">
      <img src="https://cdn.shopify.com/s/files/1/0682/3755/8034/files/whatmore_918eca19-0834-4d4a-ac2b-85a7ddedcd6d.webp?v=1714459151" alt="Printed" class="rounded-full border-4 border-pinkey"/>
      <p class="mt-2">Printed</p>
    </div>
        </div>


        <div>
        <div class="text-center">
      <img src="https://cdn.shopify.com/s/files/1/0682/3755/8034/files/whatmore_264d4b49-2504-402b-91bf-b39fa7e08ed3.webp?v=1714459578" alt="Handbrush" class="rounded-full border-4 border-pinkey"/>
      <p class="mt-2">Handbrush</p>
    </div>
        </div>


        <div>
        <div class="text-center">
      <img src="https://cdn.shopify.com/s/files/1/0682/3755/8034/files/whatmore_264d4b49-2504-402b-91bf-b39fa7e08ed3.webp?v=1714459578" alt="Handbrush" class="rounded-full border-4 border-pinkey"/>
      <p class="mt-2">Handbrush</p>
    </div>
        </div>
        <div>
        <div class="text-center">
      <img src="https://cdn.shopify.com/s/files/1/0682/3755/8034/files/whatmore_264d4b49-2504-402b-91bf-b39fa7e08ed3.webp?v=1714459578" alt="Handbrush" class="rounded-full border-4 border-pinkey"/>
      <p class="mt-2">Handbrush</p>
    </div>
        </div>
        <div>
        <div class="text-center">
      <img src="https://cdn.shopify.com/s/files/1/0682/3755/8034/files/whatmore_264d4b49-2504-402b-91bf-b39fa7e08ed3.webp?v=1714459578" alt="Handbrush" class="rounded-full border-4 border-pinkey"/>
      <p class="mt-2">Handbrush</p>
    </div>
        </div>
        <div>
        <div class="text-center">
      <img src="https://cdn.shopify.com/s/files/1/0682/3755/8034/files/whatmore_264d4b49-2504-402b-91bf-b39fa7e08ed3.webp?v=1714459578" alt="Handbrush" class="rounded-full border-4 border-pinkey"/>
      <p class="mt-2">Handbrush</p>
    </div>
        </div>
        <div>
        <div class="text-center">
      <img src="https://cdn.shopify.com/s/files/1/0682/3755/8034/files/whatmore_264d4b49-2504-402b-91bf-b39fa7e08ed3.webp?v=1714459578" alt="Handbrush" class="rounded-full border-4 border-pinkey"/>
      <p class="mt-2">Handbrush</p>
    </div>
        </div>
        <div>
        <div class="text-center">
      <img src="https://cdn.shopify.com/s/files/1/0682/3755/8034/files/whatmore_264d4b49-2504-402b-91bf-b39fa7e08ed3.webp?v=1714459578" alt="Handbrush" class="rounded-full border-4 border-pinkey"/>
      <p class="mt-2">Handbrush</p>
    </div>
        </div>
        <div>
        <div class="text-center">
      <img src="https://cdn.shopify.com/s/files/1/0682/3755/8034/files/whatmore_264d4b49-2504-402b-91bf-b39fa7e08ed3.webp?v=1714459578" alt="Handbrush" class="rounded-full border-4 border-pinkey"/>
      <p class="mt-2">Handbrush</p>
    </div>
        </div>
      </Slider>
    </div>
    </div>
  )
}

export default Testing
