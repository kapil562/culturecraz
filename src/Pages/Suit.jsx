import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { baseurl } from "./baseurl";

function Suit() {
  useEffect(() => {
    getProductData();
  }, []);

  const [list, setList] = useState([]);
  const getProductData = () => {
    const type = localStorage.getItem("categoriesType");
  
    axios.get(baseurl + "Product").then((res) => {
      const filterProduct = res.data.filter((i, j) => i.productType == type);
      setList(filterProduct);
    });
  };
  const navigate = useNavigate();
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

  // useEffect(() => {
  //   getData();
  // }, []);

  // const getData = () => {
  //   axios.get(baseurl + "Product").then((res) => setList(res.data));
  // };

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
        <div class="container mx-auto p-4 mt-28 ">
          <h1 class="text-3xl font-bold mb-4 text-pinkey">Suits for Women</h1>
          <p class="mb-6">
            Women's suits are one of the most popular clothing items in India.
            For they have been in style since we can remember, suits for women
            have evolved tremendously over the years. Indian artists and
            designers work constantly.
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {list.map((i) => (
              <div class="bg-gradient-to-r from-pink-500 to-rose-500 shadow-md rounded-lg overflow-hidden ">
                <img
                  onClick={() => {
                    localStorage.setItem("singleUserData", JSON.stringify(i));
                    navigate("/ViewsProduct");
                  }}
                  class="w-full h-auto object-cover scale-100 hover:scale-110  duration-700 d"
                  src={i.productImages}
                  alt="Gauhar White Printed Cotton A-Line Kurta"
                />
                <div class="p-4">
                  <h2 class="text-lg font-bold mt-3 text-white">{i.Name}</h2>
                  {i.Discount ? (
                    <div class="text-sm text-white mt-2 mb-4">
                       RS.<span class="line-through mr-3"> {i.Price} </span>
                      <span class="text-black font-medium"> {i.Discount}% Off</span>
                    </div>
                  ) : (
                    ""
                  )}
                   <div class="text-sm text-white mt-2 mb-4">
                       RS.<span class=" mr-3"> {i.Discount?i.Price*i.Discount/100:i.Price} </span>
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center  bg-gray-100">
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
      <Footer />
    </div>
  );
}

export default Suit;
