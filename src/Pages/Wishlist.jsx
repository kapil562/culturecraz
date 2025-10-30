import React from 'react'
import Header from './Header'
import Footer from './Footer'

function Wishlist() {
  return (
    <div>
       <div class="container mx-auto mt-10">
        <h2 class="text-3xl font-bold text-center mb-8">Featured Products</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="https://www.lavanyathelabel.com/cdn/shop/products/dsc_4313_400x.jpg?v=1672238210" alt="Product 1" class="w-full"/>
                <div class="px-4 py-3">
                    <h3 class="text-xl font-bold text-gray-900">Red Sharara Cotton Two Peice Set</h3>
                    <p class="text-gray-700 mt-1">★★★★☆ 3 reviews</p>
                    <p class="text-gray-700 mt-1">Rs. 1,500 <span class="line-through text-gray-400">Rs. 5,999</span></p>
                    <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-3">Add to Cart</button>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="https://www.lavanyathelabel.com/cdn/shop/products/lbl101ks611dsc_3842_400x.jpg?v=1672242868" alt="Product 2" class="w-full"/>
                <div class="px-4 py-3">
                    <h3 class="text-xl font-bold text-gray-900">Red Sharara Gota With Dupatta</h3>
                    <p class="text-gray-700 mt-1">★★★★★ 1 review</p>
                    <p class="text-gray-700 mt-1">Rs. 1,500 <span class="line-through text-gray-400">Rs. 5,999</span></p>
                    <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-3">Add to Cart</button>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="https://www.lavanyathelabel.com/cdn/shop/products/lbl101ks472_6_400x.jpg?v=1672239568" alt="Product 3" class="w-full"/>
                <div class="px-4 py-3">
                    <h3 class="text-xl font-bold text-gray-900">White Sanganeri Block Suit Set</h3>
                    <p class="text-gray-700 mt-1">★★★★★ 1 review</p>
                    <p class="text-gray-700 mt-1">Rs. 1,500 <span class="line-through text-gray-400">Rs. 5,499</span></p>
                    <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-3">Add to Cart</button>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="https://www.lavanyathelabel.com/cdn/shop/files/12_923768db-c066-4e19-9cda-9e5ee782593a_400x.jpg?v=1696312737" alt="Product 4" class="w-full"/>
                <div class="px-4 py-3">
                    <h3 class="text-xl font-bold text-gray-900">Printed Kurta Set With Dupatta</h3>
                    <p class="text-gray-700 mt-1">★★★★☆ 1 review</p>
                    <p class="text-gray-700 mt-1">Rs. 1,500 <span class="line-through text-gray-400">Rs. 5,499</span></p>
                    <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-3">Add to Cart</button>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="https://www.lavanyathelabel.com/cdn/shop/products/7_19_400x.jpg?v=1672238165" alt="Product 5" class="w-full"/>
                <div class="px-4 py-3">
                    <h3 class="text-xl font-bold text-gray-900">Pink Sharara Suit With Dupatta</h3>
                    <p class="text-gray-700 mt-1">★★★★☆ 3 reviews</p>
                    <p class="text-gray-700 mt-1">Rs. 1,500 <span class="line-through text-gray-400">Rs. 5,999</span></p>
                    <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-3">Add to Cart</button>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="https://www.lavanyathelabel.com/cdn/shop/products/3_25_400x.jpg?v=1672238230" alt="Product 6" class="w-full"/>
                <div class="px-4 py-3">
                    <h3 class="text-xl font-bold text-gray-900">Blue Kurta Set With Dupatta</h3>
                    <p class="text-gray-700 mt-1">★★★★★ 1 review</p>
                    <p class="text-gray-700 mt-1">Rs. 1,500 <span class="line-through text-gray-400">Rs. 5,499</span></p>
                    <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-3">Add to Cart</button>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="https://www.lavanyathelabel.com/cdn/shop/products/2_36_400x.jpg?v=1672238189" alt="Product 7" class="w-full"/>
                <div class="px-4 py-3">
                    <h3 class="text-xl font-bold text-gray-900">Black Kurta Set With Dupatta</h3>
                    <p class="text-gray-700 mt-1">★★★★★ 1 review</p>
                    <p class="text-gray-700 mt-1">Rs. 1,500 <span class="line-through text-gray-400">Rs. 5,499</span></p>
                    <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-3">Add to Cart</button>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="https://www.lavanyathelabel.com/cdn/shop/products/1_79_400x.jpg?v=1672239679" alt="Product 7" class="w-full"/>
                <div class="px-4 py-3">
                    <h3 class="text-xl font-bold text-gray-900">Black Kurta Set With Dupatta</h3>
                    <p class="text-gray-700 mt-1">★★★★★ 1 review</p>
                    <p class="text-gray-700 mt-1">Rs. 1,500 <span class="line-through text-gray-400">Rs. 5,499</span></p>
                    <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-3">Add to Cart</button>
                </div>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Wishlist
