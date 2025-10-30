import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Header from "./Header";
import Footer from "./Footer";
import { json } from "react-router-dom";
import axios from "axios";
// import { baseurl } from "../../../../Admin/src/Pages/baseurl";

function ViewsProduct() {
  const settings = {
    className: "center",

    centerMode: true,
    infinite: true,
    centerPadding: "60px",
    slidesToShow: 3,
    speed: 500,
  };

  const addCart = {
    Image: "",
    Size: "",
    Quantity: "",
  };

  useEffect(() => {
    getUser();
    getProductView();
  }, []);

  const [user, setUser] = useState({});
  const getUser = () => {
    const local = localStorage.getItem("user");
    const parse = local ? JSON.parse(local) : {};
    setUser(parse);
  };

  const handleQuantityChange = (e) => {
    setQuantity(e.target.value);
  };

  const [parseData, setParseData] = useState({
    size: [],
    productImages: [],
  });
  const getProductView = () => {
    const localData = localStorage.getItem("singleUserData");
    const parse =
      localData != ""
        ? JSON.parse(localData)
        : {
            size: [],
          };
    setParseData(parse);
  };

  const [validation, setvalidation] = useState(false);

  const [selectSize, setSelectSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [Imageindex, setImageIndex] = useState(0);

  const addtocard = () => {
    if(parseData.size){
      if (selectSize == "") {
        setvalidation(true);
      } else {
        const newCard = {
          ...user,
          card: [
            ...user.card,
            {
              image: parseData.productImages[0],
              name: parseData.Name,
              qunatity: quantity,
              price: parseData.Price,
              size: selectSize,
            },
          ],
        };
        axios.patch(baseurl + "user/" + user.id, newCard).then((res) => {
          getUser();
          localStorage.setItem("user", JSON.stringify(res.data));
        });
      }
    }
    else {
      const newCard = {
        ...user,
        card: [
          ...user.card,
          {
            image: parseData.productImages[0],
            name: parseData.Name,
            qunatity: quantity,
            price: parseData.Price,
            size: selectSize,
          },
        ],
      };
      axios.patch(baseurl + "user/" + user.id, newCard).then((res) => {
        getUser();
        localStorage.setItem("user", JSON.stringify(res.data));
      });
    }
  };

  // console.log("size",selectSize)
  return (
    <div>
      <Header />
      <div>
        <div className="container mx-auto p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-28">
            <div>
              <i class="fa fa-heart  text-red-500" aria-hidden="true"></i>
              <img
                src={parseData.productImages[Imageindex]}
                className="w-[430px] rounded-lg  "
              />
              <div className="flex space-x-2 mt-5 scale-100 ml-12 hover:scale-100 duration-500 ">
                {parseData.productImages.map((i, n) => (
                  <img
                    src={i}
                    className="w-16 h-16 rounded-lg scale-100 hover:scale-125 duration-700"
                    onClick={() => setImageIndex(n)}
                  />
                ))}

                {/* Add more thumbnails as needed */}
              </div>
            </div>
            <div className="flex-col text-pinkey">
              <p className="font-medium mt-3"> Disign By CulturCraze </p>
              <h1 className="text-4xl font-bold mt-6">{parseData.Name}</h1>
              <p className="text-xl text-gray-700 mt-5 font-semibold">
                ₹{parseData.Price}
              </p>
              <p className="text-gray-500 mt-3 mb-5 border-b-8">
                Inclusive of all taxes
              </p>
              {parseData.size ? (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700">
                    Size:
                  </label>
                  <div className="flex space-x-2 mt-1 hover:text-white      ">
                    {parseData?.size.map((size) => (
                      <button
                        onClick={() => setSelectSize(size)}
                        key={size}
                        className={`px-5 hover:text-white       py-3 border rounded-md  scale-100 hover:scale-110 duration-700 hover:bg-pinkey ${
                          selectSize == size ? "bg-pinkey text-white" : ""
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {validation & (selectSize == "") ? (
                    <p className="text-red-500 font-bold ">
                      *Please select size
                    </p>
                  ) : null}
                </div>
              ) : (
                ""
              )}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                  Quantity:
                </label>
                <input
                maxLength='3'
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="mt-1 block w-20 px-3 py-2  rounded-md outline-none border border-gray-800"
                />
              </div>
              <div className="mt-6 flex flex-col gap-4">
                <button
                  className="bg-pink-500 text-white  py-3 rounded-md"
                  onClick={() => addtocard()}
                >
                  Add to Cart
                </button>
                <button className="bg-red-500 text-white  py-3 rounded-md">
                  Buy It Now
                </button>
              </div>
              <div className="mt-8 flex-col ">
                <details className="mt-10">
                  <summary className="font-semibold text-lg border-b-4 ">
                    Description
                  </summary>
                  <p className="mt-2 text-gray-700">
                    Say hello to the Amica Red Tier Dress, the epitome of
                    prettiness and charm! Designed with a lightweight fabric,
                    this dress embraces comfort without compromising style. The
                    tiered layers create a feminine and flattering silhouette,
                    making you feel beautiful from every angle. Its captivating
                    red shade adds a vibrant touch to your ensemble, ensuring
                    you stand out from the crowd. Complete your wardrobe with
                    the Amica Red Tier Dress and feel effortlessly chic wherever
                    you go.
                  </p>
                </details>
                <details className="mt-10">
                  <summary className="font-semibold text-lg border-b-4 ">
                    Vendor details
                  </summary>
                  <p className="mt-2 text-gray-700">
                    Sold By: Lavanya The Label Country Of Origin: India Address
                    Of Manufacturer/ Packer/ Importer: 62, Behind Water Work,
                    Mokhampura, Bhilwara - 311001
                  </p>
                </details>

                <details className="mt-10">
                  <summary className="font-semibold text-lg border-b-4 ">
                    MATERIAL
                  </summary>
                  <p className="mt-2 text-gray-700">
                    Top Fabric: Poly Crepe
                    <br />
                    Bottom Fabric: Poly Crepe
                    <br />
                    Dupatta Fabric: Poly Crepe
                    <br />
                    Gentle Machine Wash
                    <br />
                  </p>
                </details>

                <details className="mt-10">
                  <summary className="font-semibold text-lg border-b-4 ">
                    SPECIFICATIONS
                  </summary>
                  <p className="mt-2 text-gray-700">
                    Color: Maroon <br />
                    Top Shape: Straight <br />
                    Top Type: Kurta <br />
                    Bottom Type: Trousers <br />
                    Dupatta: With Dupatta <br />
                    Top Pattern: Printed <br />
                    Sleeve Length: Three-Quarter Sleeves <br />
                    Neck: Sweetheart Neck <br />
                    Top Length: Calf Length <br />
                    Print or Pattern: Floral Print <br />
                    Bottom Pattern: Printed <br />
                    Waistband: Partially Elasticated <br />
                    Occasion: Daily Wear <br />
                    Dupatta Pattern: Printed <br />
                    Hemline: Straight <br />
                    Weave Type: Machine Weave <br />
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>

        <div class="max-w-6xl mx-auto py-10">
          <h2 class="text-3xl font-bold text-center mb-8 text-pinkey">
            Customer Reviews
          </h2>
          <div class="space-x-6">
            <div className="  ">
              <Slider {...settings}>
                <div>
                  <div class="bg-white shadow-[0_10px_20px_rgba(240,_46,_170,_0.7)] p-5  w-80">
                    <div class="flex items-center mb-4">
                      <div class="bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center">
                        <svg
                          class="w-6 h-6 text-gray-400"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>

                      <div class="ml-4">
                        <p class="font-bold">Poonam</p>
                        <p class="text-gray-500 text-sm">11/11/2023</p>
                      </div>
                    </div>
                    <div class="flex items-center mb-4">
                      <span class="text-yellow-400">★★★★★</span>
                    </div>
                    <p class="text-gray-700 mb-4">Perfect kurta set</p>
                    <a href="#" class="text-pink-500 font-semibold">
                      Full Review
                    </a>
                  </div>
                </div>
                <div>
                  <div class="bg-white shadow-[0_10px_20px_rgba(240,_46,_170,_0.7)] p-5  w-80">
                    <div class="flex items-center mb-4">
                      <div class="bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center">
                        <svg
                          class="w-6 h-6 text-gray-400"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>

                      <div class="ml-4">
                        <p class="font-bold">Poonam</p>
                        <p class="text-gray-500 text-sm">11/11/2023</p>
                      </div>
                    </div>
                    <div class="flex items-center mb-4">
                      <span class="text-yellow-400">★★★★★</span>
                    </div>
                    <p class="text-gray-700 mb-4">Perfect kurta set</p>
                    <a href="#" class="text-pink-500 font-semibold">
                      Full Review
                    </a>
                  </div>
                </div>
                <div>
                  <div class="bg-white shadow-[0_10px_20px_rgba(240,_46,_170,_0.7)] p-5  w-80">
                    <div class="flex items-center mb-4">
                      <div class="bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center">
                        <svg
                          class="w-6 h-6 text-gray-400"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>

                      <div class="ml-4">
                        <p class="font-bold">Poonam</p>
                        <p class="text-gray-500 text-sm">11/11/2023</p>
                      </div>
                    </div>
                    <div class="flex items-center mb-4">
                      <span class="text-yellow-400">★★★★★</span>
                    </div>
                    <p class="text-gray-700 mb-4">Perfect kurta set</p>
                    <a href="#" class="text-pink-500 font-semibold">
                      Full Review
                    </a>
                  </div>
                </div>
                <div>
                  <div class="bg-white shadow-[0_10px_20px_rgba(240,_46,_170,_0.7)] p-5  w-80">
                    <div class="flex items-center mb-4">
                      <div class="bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center">
                        <svg
                          class="w-6 h-6 text-gray-400"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>

                      <div class="ml-4">
                        <p class="font-bold">Poonam</p>
                        <p class="text-gray-500 text-sm">11/11/2023</p>
                      </div>
                    </div>
                    <div class="flex items-center mb-4">
                      <span class="text-yellow-400">★★★★★</span>
                    </div>
                    <p class="text-gray-700 mb-4">Perfect kurta set</p>
                    <a href="#" class="text-pink-500 font-semibold">
                      Full Review
                    </a>
                  </div>
                </div>
                <div>
                  <div class="bg-white shadow-[0_10px_20px_rgba(240,_46,_170,_0.7)] p-5 w-80">
                    <div class="flex items-center mb-4">
                      <div class="bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center">
                        <svg
                          class="w-6 h-6 text-gray-400"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>

                      <div class="ml-4">
                        <p class="font-bold">Poonam</p>
                        <p class="text-gray-500 text-sm">11/11/2023</p>
                      </div>
                    </div>
                    <div class="flex items-center mb-4">
                      <span class="text-yellow-400">★★★★★</span>
                    </div>
                    <p class="text-gray-700 mb-4">Perfect kurta set</p>
                    <a href="#" class="text-pink-500 font-semibold">
                      Full Review
                    </a>
                  </div>
                </div>
                <div>
                  <div class="bg-white shadow-[0_10px_20px_rgba(240,_46,_170,_0.7)] p-5  w-80">
                    <div class="flex items-center mb-4">
                      <div class="bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center">
                        <svg
                          class="w-6 h-6 text-gray-400"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>

                      <div class="ml-4">
                        <p class="font-bold">Poonam</p>
                        <p class="text-gray-500 text-sm">11/11/2023</p>
                      </div>
                    </div>
                    <div class="flex items-center mb-4">
                      <span class="text-yellow-400">★★★★★</span>
                    </div>
                    <p class="text-gray-700 mb-4">Perfect kurta set</p>
                    <a href="#" class="text-pink-500 font-semibold">
                      Full Review
                    </a>
                  </div>
                </div>
              </Slider>
            </div>
          </div>
          <div class="text-center mt-8">
            <button class="bg-pinkey text-white py-2 px-4 rounded">
              Read More Reviews
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ViewsProduct;
