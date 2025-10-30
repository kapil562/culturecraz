import React, { useState } from 'react'
import Header from './Header'
import Footer from './Footer'

function Profile() {
   

      

  return (
    <div>
        <Header/>
        <div className='py-40'>

        
        <div className="max-w-xl mx-auto  bg-gradient-to-r from-pink-400 to-rose-400 shadow-lg rounded-lg p-6 ">
      <div className="flex flex-col items-center  ">
        <img
          src="https://imgs.search.brave.com/ab0AhaG_MbaS3F3-1N29ZxXM6fJh-hVze1n77B2lsiE/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9nY3Mu/dHJpcGkudm4vcHVi/bGljLXRyaXBpL3Ry/aXBpLWZlZWQvaW1n/LzQ3NTAyOFJ6WS9o/aW5oLWFuaC1kb3Jl/bW9uLWtob2NfMDMz/MjAwNzk1LmpwZw"
          alt="Profile"
          className="w-24 h-24 rounded-full mb-4  border-4 boeder-white "
        />
        <button className="text-purple-600">Change Picture</button>
      </div>
      <form className="mt-4">
        <div className="mb-4">
          <label className="block border-b-2 border-gray-500 text-white font-medium mb-2">Full Name *</label>
          <input
            type="text"
            name="fullName"
           
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div className="mb-4">
          <label className="block border-b-2 border-gray-500 text-white font-medium mb-2">Phone Number *</label>
          <input
            type="text"
            name="phoneNumber"
          
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>
        <div className="mb-4">
          <label className="block border-b-2 border-gray-500 text-white font-medium mb-2">Email ID *</label>
          <input
            type="email"
            name="email"
          
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div className="mb-4">
          <label className="block border-b-2 border-gray-500 text-white font-medium mb-2">Gender *</label>
          <select
            name="gender"
           
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block border-b-2 border-gray-500 text-white font-medium mb-2">Languages *</label>
          <select
            name="languages"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="Hindi">Hindi</option>
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="French">French</option>
            {/* Add more options as needed */}
          </select>
        </div>
     
     
        <div className="mb-4">
          <label className="block border-b-2 border-gray-500 text-white font-medium mb-2">Enter Your Address</label>
          <input
            type="text"
            name="businessName"
            
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div className="mb-4">
          <label className="block border-b-2 border-gray-500 text-white font-medium mb-2">Pin Code *</label>
          <input
            type="text"
            name="pinCode"
          
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div className="mb-4">
          <label className="block border-b-2 border-gray-500 text-white font-medium mb-2">City *</label>
          <input
            type="text"
            name="city"
            
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div className="mb-4">
          <label className="block border-b-2 border-gray-500 text-white font-medium mb-2">State *</label>
          <select
            name="state"
            
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
              <option value="None">None</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Delhi">Delhi</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
            {/* Add more states as needed */}
          </select>
        </div>
        <button
          type="button"
       
          className="w-full bg-purple-600 text-white font-medium py-2 rounded-md hover:bg-purple-700"
        >
          Save
        </button>
      </form>
    </div>
    </div>
    <Footer/>
    </div>
  )
}

export default Profile
