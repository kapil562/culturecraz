import React from "react";
import video from "../assets/Video6.mp4";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  const navigate = useNavigate();

  const settings = {
    className: "center",
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 425, settings: { slidesToShow: 1 } },
    ],
  };

  const categories = [
    { name: "Suits", img: "https://www.libas.in/cdn/shop/files/Mask_group_14.png?v=1720980731&width=1080", path: "/suit" },
    { name: "Kurtas", img: "https://www.libas.in/cdn/shop/files/Mask_group_18.png?v=1720981060&width=1080", path: "/suit" },
    { name: "Sarees", img: "https://www.libas.in/cdn/shop/files/Mask_group_19.png?v=1720981145&width=1080", path: "/Suit" },
    { name: "Plus Sizes", img: "https://www.libas.in/cdn/shop/files/Mask_group_20.png?v=1720981189&width=1080", path: "/Suit" },
    { name: "Loungewear", img: "https://www.libas.in/cdn/shop/files/Mask_group_22.png?v=1720981306&width=1080", path: "/Suit" },
    { name: "Lehenga", img: "https://www.lavanyathelabel.com/cdn/shop/products/4_33_500x.jpg?v=1672238124", path: "/Suit" },
  ];

  return (
    <div>
      <Header />

      {/* Background Video with fade-in */}
   <motion.video
  className="w-full h-screen object-cover"
  muted
  loop
  autoPlay
  src={video}
  initial={{
    opacity: 0,
    scale: 1.2,
    filter: "blur(10px)",
    x: -20,
  }}
  animate={{
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    x: 0,
  }}
  transition={{
    duration: 2,
    ease: "easeOut",
  }}
/>


      {/* Category Section */}
      <motion.section
        className="flex flex-col sm:flex-row items-center justify-center gap-6 px-4 py-10 z-10"
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.div className="text-center sm:w-[20%]">
          <h2 className="text-3xl font-semibold text-orange mb-2">Categories</h2>
          <p className="text-gray-600 text-lg mb-4">Discover Your Fashion</p>
          <a href="#" className="text-blue-500 hover:underline">Shop Now</a>
        </motion.div>

        <motion.div className="sm:w-[78%] w-full">
          <Slider {...settings}>
            {categories.map((cat, i) => (
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                key={i}
                onClick={() => {
                  localStorage.setItem("categoriesType", cat.name);
                  navigate(cat.path);
                }}
                className="text-center px-2 cursor-pointer"
              >
                <motion.img
                  src={cat.img}
                  alt={cat.name}
                  className="w-44 h-44 object-cover mx-auto rounded-xl border-4 border-pinkey"
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />
                <p className="mt-2 text-lg font-medium">{cat.name}</p>
              </motion.div>
            ))}
          </Slider>
        </motion.div>
      </motion.section>

      {/* Collections Section */}
      <motion.section
        className="container mx-auto px-4 py-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h1 className="text-center text-3xl md:text-4xl font-bold text-orange mb-6">Collections</h1>
        <p className="text-center text-lg md:text-xl mb-10">Indulge in Curated Styles</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[
            {
              title: "Gul",
              subtitle: "In Full Bloom",
              img: "https://www.libas.in/cdn/shop/files/Mask_group_25.png?v=1720982648&width=1080",
            },
            {
              title: "Co-ordsome",
              subtitle: "Playful Everyday",
              img: "https://www.libas.in/cdn/shop/files/Mask_group_27.png?v=1720982767&width=1080",
            },
            {
              title: "Bahaar",
              subtitle: "Up In The Clouds",
              img: "https://www.libas.in/cdn/shop/files/Mask_group_28.png?v=1720982850&width=1080",
            },
            {
              title: "Nazaaqat",
              subtitle: "The Mystery of Lace",
              img: "https://www.libas.in/cdn/shop/files/Mask_group_29.png?v=1720983076&width=1080",
            },
            {
              title: "Libas Art",
              subtitle: "Signature Collection",
              img: "https://www.libas.in/cdn/shop/files/Mask_group_35.png?v=1721110143&width=1080",
            },
            {
              title: "Xtra Love",
              subtitle: "by Vinay",
              img: "https://www.libas.in/cdn/shop/files/Mask_group_31.png?v=1720983029&width=1080",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="text-center shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img src={item.img} alt={item.title} className="w-full h-auto object-cover" />
              <div className="p-4">
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-gray-600">{item.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}

export default Home;
