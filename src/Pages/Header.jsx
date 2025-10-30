import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Circles } from "react-loader-spinner";
import axios from "axios";
import { motion } from "framer-motion";

function Header() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [Account, setAccount] = useState(false);
  const [user, setUser] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // User data
  useEffect(() => {
    const local = localStorage.getItem("user");
    const parse = local ? JSON.parse(local) : {};
    setUser(parse);
  }, []);

  // Sidebar outside click close
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        !document.getElementById("sidebar")?.contains(event.target) &&
        !document.getElementById("open-sidebar")?.contains(event.target)
      ) {
        setIsSidebarOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Axios Loader
  let activeReq = 0;
  axios.interceptors.request.use((config) => {
    activeReq++;
    setIsLoading(true);
    return config;
  });
  axios.interceptors.response.use(
    (response) => {
      activeReq--;
      if (activeReq === 0) setIsLoading(false);
      return response;
    },
    (error) => {
      activeReq--;
      if (activeReq === 0) setIsLoading(false);
      return Promise.reject(error);
    }
  );

  return (
    <>
      {isLoading && (
        <div className="fixed z-[9999] w-full h-screen flex justify-center items-center bg-black bg-opacity-40">
          <Circles height="80" width="80" color="white" visible={true} />
        </div>
      )}

      {/* Sidebar */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: isSidebarOpen ? 0 : "-100%" }}
        transition={{ type: "spring", damping: 20 }}
        id="sidebar"
        className="fixed top-0 left-0 bg-white text-black w-64 min-h-screen z-50 p-4 shadow-lg"
      >
        <img
          className="w-[250px] mb-4 mx-auto"
          src="https://upload.meeshosupplyassets.com/cataloging/1721244615282/1cbd6b2d-f3e2-4b94-918a-c980b863fa28__1_-removebg-preview.png"
          alt=""
        />
        <ul className="space-y-4 text-lg">
          {[
            "Home",
            "Sale",
            "New Arrival",
            "Lehenga Set",
            "Ethnicware",
            "Sare",
            "Western Ware",
            "Shadi",
            "Clearance Sale",
          ].map((item) => (
            <li key={item}>
              <a
                href="#"
                className="block hover:text-pink-600 hover:translate-x-2 transition-transform duration-300"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Navbar */}
      <div className="fixed top-0 left-0 w-full z-40 bg-gradient-to-r from-pink-500 to-rose-500 shadow-md">
        <div className="flex justify-between items-center px-4 md:px-12 h-20">
          {/* Sidebar Toggle */}
          <i
            id="open-sidebar"
            onClick={(e) => {
              e.stopPropagation();
              setIsSidebarOpen(!isSidebarOpen);
            }}
            className="fa fa-bars text-white text-2xl md:hidden"
          ></i>

          {/* Search Bar */}
          <div className="hidden md:flex gap-3 bg-white px-4 py-2 rounded-xl border shadow-inner">
            <i className="fa fa-search" />
            <input
              type="text"
              placeholder="Search"
              className="focus:outline-none"
            />
          </div>

          {/* Logo */}
          <motion.img
            onClick={() => navigate("/")}
            whileHover={{ scale: 1.1, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-[200px] cursor-pointer"
            src="https://upload.meeshosupplyassets.com/cataloging/1721244615282/1cbd6b2d-f3e2-4b94-918a-c980b863fa28__1_-removebg-preview.png"
            alt="logo"
          />

          {/* Icons */}
          <div className="flex gap-6 text-white text-2xl">
            <motion.i
              whileHover={{ scale: 1.3 }}
              className="fa fa-shopping-bag cursor-pointer"
              onClick={() => navigate("/Cart")}
            ></motion.i>
            {!user?.email ? (
              <motion.i
                whileHover={{ scale: 1.3 }}
                className="fa fa-user cursor-pointer"
                onClick={() => navigate("/Login")}
              ></motion.i>
            ) : (
              <motion.i
                whileHover={{ scale: 1.3 }}
                className="fa fa-user-circle-o cursor-pointer"
                onMouseOver={() => setAccount(true)}
              ></motion.i>
            )}
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="hidden md:flex justify-center gap-8 text-white py-3 text-[17px] font-medium">
          {[
            "Home",
            "SALE",
            "New Arrival",
            "Lehenga Set",
            "Ethnicware",
            "Sare",
            "Western Ware",
            "NightWare",
            "Shadi",
            "Clearance Sale",
          ].map((item, index) => (
            <motion.span
              whileHover={{ scale: 1.1, color: "#fff" }}
              className={`cursor-pointer ${
                item === "SALE" ? "text-yellow-300 font-bold" : ""
              }`}
              key={index}
            >
              {item}
            </motion.span>
          ))}
        </nav>
      </div>

      {/* Account Dropdown */}
      {Account && (
        <motion.div
          onMouseLeave={() => setAccount(false)}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed top-20 right-20 w-52 h-[350px] flex flex-col items-center gap-4 p-4 backdrop-blur-md bg-white/60 shadow-2xl rounded-xl border"
        >
          <AccountButton icon="user" text="My Profile" onClick={() => navigate("/Profile")} />
          <AccountButton icon="shopping-cart" text="Order" onClick={() => navigate("/Order")} />
          <AccountButton icon="heart" text="Wishlist" onClick={() => navigate("/Wishlist")} />
          <AccountButton icon="tags" text="Coupon" />
          <AccountButton icon="commenting" text="Notification" />
          <AccountButton
            icon="sign-out"
            text="Logout"
            onClick={() => {
              localStorage.removeItem("user");
              setUser("");
            }}
          />
        </motion.div>
      )}
    </>
  );
}

const AccountButton = ({ icon, text, onClick }) => (
  <motion.button
    whileHover={{ scale: 1.1 }}
    className="flex items-center gap-2 text-black border w-full py-2 px-4 bg-white rounded-lg shadow-sm hover:bg-gray-200 transition-all duration-300"
    onClick={onClick}
  >
    <i className={`fa fa-${icon}`} />
    {text}
  </motion.button>
);

export default Header;
