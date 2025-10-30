import React, { useState } from "react";

import { useNavigate } from "react-router-dom";
import axios from "axios";
// import { baseurl } from "../../../../Admin/src/Pages/baseurl";

function SignUp() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    card: [],
    watchlist: [],
    orders: [],
  });

  const postAddtoCardData = () => {
    axios.post(baseurl + "user", user).then(()=>getAddtoCard())
  };


  

  return (
    <div className="flex items-center justify-center mt-24">
      <div class="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 class="text-2xl font-bold mb-6 text-gray-800 text-center">
          Sign Up
        </h2>
       
          <div class="mb-4">
            <label for="username" class="block text-gray-700">
              Username
            </label>
            <input
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
              type="text"
              id="username"
              name="username"
              class="w-full p-2 border border-gray-300 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div class="mb-4">
            <label for="email" class="block text-gray-700">
              Email
            </label>
            <input
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              type="email"
              id="email"
              name="email"
              class="w-full p-2 border border-gray-300 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div class="mb-4">
            <label for="password" class="block text-gray-700">
              Password
            </label>
            <input
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              type="password"
              id="password"
              name="password"
              class="w-full p-2 border border-gray-300 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div class="mb-4">
            <label for="confirm-password" class="block text-gray-700">
              Confirm Password
            </label>
            <input
              value={user.conformPassword}
              onChange={(e) =>
                setUser({ ...user, conformPassword: e.target.value })
              }
              type="password"
              id="confirm-password"
              name="confirm-password"
              class="w-full p-2 border border-gray-300 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
           
            class="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition duration-200"
          onClick={()=>postAddtoCardData()}
          >
            Sign Up
          </button>
        
        <p
          onClick={() => navigate("/Login")}
          class="mt-4 text-gray-600 text-center"
        >
          Already have an account?{" "}
          <span className="text-Blues underline ">Login up</span>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
