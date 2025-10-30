import React, { useState } from 'react'
import Header from "./Header";
import Footer from "./Footer";

function Kurtas() {
    const [selectedFilters, setSelectedFilters] = useState({
        sizes: false,
        colors: false,
        categories: false,
        fabrics: false,
        occasions: false,
        patterns: false,
        crafts: false,
        prices: false,
        discounts: false,
        styles: false,
        sleeveLengths: false,
        necks: false,
      });
    
      //   const toggleFilter = (filter) => {
      //     setSelectedFilters((prev) => ({
      //       ...prev,
      //       [filter]: !prev[filter],
      //     }));
      //   };
    
      const sizes = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
      const colors = ["Red", "Blue", "Green", "Yellow", "Black", "White"];
      const categories = [
        "Casual",
        "Formal",
        "Party",
        "Ethnic",
        "Sportswear",
        "Workwear",
      ];
      const fabrics = [
        "Cotton",
        "Silk",
        "Georgette",
        "Linen",
        "Polyester",
        "Rayon",
      ];
      const occasions = [
        "Wedding",
        "Party",
        "Work",
        "Casual",
        "Festival",
        "Sports",
      ];
      const patterns = [
        "Solid",
        "Striped",
        "Checked",
        "Floral",
        "Polka Dot",
        "Abstract",
      ];
      const crafts = [
        "Embroidery",
        "Block Print",
        "Handloom",
        "Digital Print",
        "Tie and Dye",
        "Applique",
      ];
      const prices = [
        "Under $50",
        "$50 - $100",
        "$100 - $200",
        "$200 - $300",
        "$300 - $400",
        "Above $400",
      ];
      const discounts = [
        "10% off",
        "20% off",
        "30% off",
        "40% off",
        "50% off",
        "60% off",
      ];
      const styles = ["A-line", "Maxi", "Mini", "Fit and Flare", "Bodycon", "Wrap"];
      const sleeveLengths = [
        "Sleeveless",
        "Short Sleeve",
        "Half Sleeve",
        "3/4 Sleeve",
        "Long Sleeve",
        "Cap Sleeve",
      ];
      const necks = [
        "Round Neck",
        "V-Neck",
        "Boat Neck",
        "Square Neck",
        "Collar Neck",
        "Halter Neck",
      ];
  return (
    <div>
        <div>
      <Header />
      <div className="flex">
        <div className="">
        <div className="flex flex-col w-64 bg-white shadow-lg p-4 mt-40  gap-6  ">
          <h2 className="text-xl font-bold mb-4 text-pinkey">Filter</h2>
          {Object.keys(selectedFilters).map((filter) => (
            <div key={filter} className="mb-2">
              <button
                className="w-full text-left py-2 px-4 border-b border-pinkey bg-white text-black rounded"
                onClick={() =>
                  setSelectedFilters({
                    ...selectedFilters,
                    [filter]: !selectedFilters[filter],
                  })
                }
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>

              {selectedFilters[filter] ? (
                <div className="mt-2   rounded pl-6">
                  {eval(filter)?.map((option) => (
                    <div key={option} className="flex items-center mb-1">
                      <input
                        type="checkbox"
                        id={option}
                        name={option}
                        className="mr-2"
                      />
                      <label htmlFor={option}>{option}</label>
                    </div>
                  ))}
                </div>
              ) : (
                ""
              )}
            </div>
          ))}
        </div>
        </div>
        <div class="container mx-auto p-4 mt-28  ">
          <h1 class="text-3xl font-bold mb-4 text-pinkey">Lehenga</h1>
          <p class="mb-6">
          Are you looking to add a touch of elegance and style to your Instagram posts featuring your stunning lehenga outfits? Well, you’re in the right place! Captions play a pivotal role in enhancing the impact of your Instagram photos, and when it comes to those gorgeous lehenga pictures, a well-crafted caption can take your post to the next level.
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div class="bg-gradient-to-r from-pink-500 to-rose-500 shadow-md rounded-lg overflow-hidden">
              <img
                class="w-full h-auto object-cover"
                src="https://www.libas.in/cdn/shop/files/wine-embroidered-georgette-lehenga-set-libas-1.jpg?v=1705691240"
                alt="Gauhar White Printed Cotton A-Line Kurta"
              />
              <div class="p-4">
                <h2 class="text-lg font-bold text-white">
                  Gauhar White Printed Cotton A-Line Kurta
                </h2>
                <div class="text-sm text-white mt-2 mb-4">
                  ₹4,999 <span class="line-through">₹2,499</span>{" "}
                  <span class="text-black font-medium">50% off</span>
                </div>
                <div class="text-sm text-white">XS S M L XL XXL 3XL</div>
              </div>
            </div>

            <div class="bg-gradient-to-r from-pink-500 to-rose-500 shadow-md rounded-lg overflow-hidden">
              <img
                class="w-full h-auto object-cover"
                src="https://www.libas.in/cdn/shop/files/27547A_5.jpg?v=1713347975"
                alt="Pink Printed Cotton Straight Suit"
              />
              <div class="p-4">
                <h2 class="text-lg font-bold  text-white">
                  Pink Printed Cotton Straight Suit
                </h2>
                <div class="text-sm text-white mt-2 mb-4">
                  ₹3,499 <span class="line-through">₹1,749</span>{" "}
                  <span class="text-black font-medium">50% off</span>
                </div>
                <div class="text-sm text-white ">XS S M L XL XXL 3XL</div>
              </div>
            </div>

            <div class="bg-gradient-to-r from-pink-500 to-rose-500 shadow-md rounded-lg overflow-hidden">
              <img
                class="w-full h-auto object-cover"
                src="https://www.libas.in/cdn/shop/files/grey-embroidered-georgette-lehenga-set-libas-1.jpg?v=1705673147"
                alt="Maroon Printed Crepe Straight Kurta"
              />
              <div class="p-4">
                <h2 class="text-lg  text-white font-bold">
                  Maroon Printed Crepe Straight Kurta
                </h2>
                <div class="text-sm  text-white mt-2 mb-4">
                  ₹2,999 <span class="line-through  text-white">₹1,259</span>{" "}
                  <span class="text-black font-medium">58% off</span>
                </div>
                <div class="text-sm  text-white">XS S M L XL XXL</div>
              </div>
            </div>

            <div class="bg-gradient-to-r from-pink-500 to-rose-500 shadow-md rounded-lg overflow-hidden">
              <img
                class="w-full h-auto object-cover"
                src="https://www.libas.in/cdn/shop/files/blue-embroidered-georgette-lehenga-set-libas-1-27530941137046.jpg?v=1698679717"
                alt="Maroon Printed Crepe Straight Kurta"
              />
              <div class="p-4">
                <h2 class="text-lg font-bold text-white">
                  Maroon Printed Crepe Straight Kurta
                </h2>
                <div class="text-sm text-white mt-2 mb-4">
                  ₹2,999 <span class="line-through">₹1,259</span>{" "}
                  <span class="text-black font-medium">58% off</span>
                </div>
                <div class="text-sm text-white">XS S M L XL XXL</div>
              </div>
            </div>

            <div class="bg-gradient-to-r from-pink-500 to-rose-500 shadow-md rounded-lg overflow-hidden">
              <img
                class="w-full h-auto object-cover"
                src="https://www.libas.in/cdn/shop/files/burgundy-embroidered-georgette-lehenga-set-libas-1.jpg?v=1705672691"
                alt="Maroon Printed Crepe Straight Kurta"
              />
              <div class="p-4">
                <h2 class="text-lg font-bold text-white">
                  Maroon Printed Crepe Straight Kurta
                </h2>
                <div class="text-sm text-white mt-2 mb-4">
                  ₹2,999 <span class="line-through">₹1,259</span>{" "}
                  <span class="text-black font-medium">58% off</span>
                </div>
                <div class="text-sm text-white">XS S M L XL XXL</div>
              </div>
            </div>

            <div class="bg-gradient-to-r from-pink-500 to-rose-500 shadow-md rounded-lg overflow-hidden">
              <img
                class="w-full h-auto object-cover"
                src="https://www.libas.in/cdn/shop/files/27536_6.jpg?v=1713347893"
                alt="Maroon Printed Crepe Straight Kurta"
              />
              <div class="p-4">
                <h2 class="text-lg font-bold text-white">
                  Maroon Printed Crepe Straight Kurta
                </h2>
                <div class="text-sm text-white mt-2 mb-4">
                  ₹2,999 <span class="line-through">₹1,259</span>{" "}
                  <span class="text-black font-medium">58% off</span>
                </div>
                <div class="text-sm text-white">XS S M L XL XXL</div>
              </div>
            </div>
          </div>
        </div>



        
        
      </div>
      <div className='flex items-center justify-center  bg-gray-100'>
      <div class="flex items-center space-x-1">
   
    <button class="px-5 py-4 border border-black text-black rounded-lg bg-white">
      1
    </button>
 
    <button class="px-5 py-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-200">
      2
    </button>
   
    <button class="px-5 py-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-200">
      3
    </button>
   
    <button class="px-5 py-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-200">
      &rarr;
    </button>
  </div>
  </div>

    </div>
    <Footer/>
    </div>
  )
}

export default Kurtas
