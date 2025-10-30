import React, { useEffect, useState } from "react";
import axios from "axios";

import { useNavigate } from "react-router-dom";
// import { baseurl } from "../../../../Admin/src/Pages/baseurl";

function Login() {
  const navigate = useNavigate();
  useEffect(() => {
    getAddtoCard();
  }, []);

  const [userData, setUserData] = useState([]);
  const [user, setUser] = useState({
    password: "",
    email: "",
  });

  const [validater, setvalidator] = useState(false);

  const getAddtoCard = () => {
    axios.get(baseurl + "user").then((res) => setUserData(res.data));
  };

  const checkUser = () => {
    const isAlrady = userData.find(
      (i) => i.email == user.email && i.password == user.password
    );
    if (isAlrady) {
      const json=JSON.stringify(isAlrady)
      localStorage.setItem("user",json);
      navigate("/");
    } else {
      setvalidator(true);
    }
  };
  return (
    <div className="">
      
      <div className=" brrr flex items-center justify-center min-h-screen bg-gray-100">
        <div className="   bg-transparent  w-full max-w-md p-8 space-y-3 rounded-lg shadow-md">
          <h1 className="    text-2xl font-bold text-center">Login</h1>

          <div className="space-y-1">
            {validater && user.email != "" && user.password != "" ? (
              <p className="text-red-500 font-bold">
                filed the correct email & password
              </p>
            ) : (
              ""
            )}
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              onChange={(e) => {
                setvalidator(false);
                setUser({ ...user, email: e.target.value });
              }}
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-100 focus:border-indigo-300"
            />
            {validater && user.email == "" ? (
              <p className="text-red-500 font-bold">*Flied is required</p>
            ) : (
              ""
            )}
          </div>
          <div className="space-y-1">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              onChange={(e) => {
                setvalidator(false);
                setUser({ ...user, password: e.target.value });
              }}
              type="password"
              id="password"
              name="password"
              required
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-100 focus:border-indigo-300"
            />
            {validater && user.password == "" ? (
              <p className="text-red-500 font-bold">*Flied is required</p>
            ) : (
              ""
            )}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember_me"
                name="remember_me"
                type="checkbox"
                className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <label
                htmlFor="remember_me"
                className="block ml-2 text-sm text-gray-900"
              >
                Remember me
              </label>
            </div>
            <div className="text-sm">
              <a
                href="#"
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                Forgot your password?
              </a>
            </div>
          </div>
          <button
            onClick={() => checkUser()}
            className="w-full px-4 py-2 font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:bg-indigo-700"
          >
            Login
          </button>
          <p
            onClick={() => navigate("/SignUp")}
            className="text-sm text-center text-gray-600"
          >
            Don't have an account?{" "}
            <span className="text-Blues underline ">Sign up</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
