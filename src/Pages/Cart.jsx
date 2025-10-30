import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import axios from "axios";
// import { baseurl } from "../../../../Admin/src/Pages/baseurl";

function Cart() {
  useEffect(() => {
    getCardData();
  }, []);
  // const [card,setcard]=useState([])

  const [user, setUser] = useState({
    card: [],
  });
  const getCardData = () => {
    const local = localStorage.getItem("user");
    const parse = local
      ? JSON.parse(local)
      : {
          card: [],
        };
    setUser(parse);
  };

  console.log(user);
  return (
    <div>
      <Header />
      <div className="">
        <div class="container mx-auto p-4">
          <h1 class="flex items-center justify-center font-bold mb-4 mt-28 text-pinkey text-4xl">
            Shopping Cart
          </h1>

          {user.card.map((i, j) => (
            <div class="bg-white p-4 rounded-lg shadow-lg mt-">
              <div class="flex flex-col sm:flex-row justify-between items-center border-b pb-4 mb-4">
                <div class="w-full sm:w-1/2">
                  <img src={i.image} alt="Item Image" class="w-32 " />
                </div>
                <div class="w-full sm:w-1/2 flex flex-col items-start sm:items-end mt-4 sm:mt-0">
                  <h2 class="text-xl font-semibold">{i.name}</h2>
                  <p class="text-gray-600">Item Description</p>
                  <div class="flex items-center mt-2">
                    <button
                      class=" text-black px-2 py-1 rounded-lg"
                      onClick={() =>
                        axios.patch(baseurl + "user/" + user.id, {
                          card: user.card.map((m, n) =>
                            n == j
                              ? {
                                  ...m,
                                  qunatity: parseInt(m.qunatity) - 1,
                                }
                              : m
                          ),
                        }).then((res)=>{
                          localStorage.setItem(
                            "user",JSON.stringify(res.data)
                          );setUser(res.data)
                        })
                      }
                    >
                      -
                    </button>
                    <span class="mx-2">{i.qunatity}</span>
                    <button
                      class=" text-black px-2 py-1 rounded-lg"
                      onClick={() =>
                        axios
                          .patch(baseurl + "user/" + user.id, {
                            card: user.card.map((m, n) =>
                              n == j
                                ? { ...m, qunatity: parseInt(m.qunatity) + 1 }
                                : m
                            ),
                          })
                          .then((res) => {
                            localStorage.setItem(
                              "user",
                              JSON.stringify(res.data)
                            );
                            setUser(res.data);
                          })
                      }
                    >
                      +
                    </button>
                  </div>
                  <p class="text-gray-800 font-bold mt-2">{i.price}</p>
                </div>
              </div>

              <div class="flex justify-between items-center">
                <p class="text-lg font-semibold">Total: ₹2500.00</p>
                <button class="bg-blue-500 text-white px-4 py-2 rounded-lg">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default Cart;
