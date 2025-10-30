import React from 'react'
import Header from './Header'
import Footer from './Footer'

function Order() {
  return (
    <div>
        <Header/>
        <div className='py-20'>

        </div>
        <div class="container mx-auto max-w-6xl bg-pinkey shadow-md rounded-lg overflow-hidden">
        <div class="p-4">
           


            <div class="flex justify-end mb-4">
                <input type="text" placeholder="Search your orders here" class="border border-gray-300 rounded-md py-2 px-4 w-full md:w-1/2 lg:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            



            
            <div class="bg-white shadow-sm rounded-lg p-4 mb-4">
                <div class="flex flex-col md:flex-row items-center md:items-start">
                    <img src="https://www.libas.in/cdn/shop/files/peach-self-design-silk-blend-straight-kurta-with-dupatta-libas-1.jpg?v=1713522927&width=1080" alt="COOPERWINGS Sneakers For Men" class="w-full md:w-32 lg:w-40 h-auto md:mr-4 rounded" />
                    <div class="flex-grow">
                        <h2 class="text-lg font-medium">Kurti set for Women</h2>
                        <p class="text-gray-600">Color: <span class="font-semibold">Cream</span> | Size: <span class="font-semibold">9</span></p>
                        <p class="text-gray-800 font-semibold text-xl mt-1">₹299</p>

                        <div class="mt-2">
                            <p class="text-green-600 font-semibold">Order Completed</p>
                            <p class="text-sm text-gray-500">Product ID: 12102769285773005664</p>
                            
                        </div>

                        <div class="mt-3">
                            <button class="text-blue-500 hover:text-blue-700 underline">Rate &amp; Review Product</button>
                        </div>
                    </div>
                </div>
            </div>

   




            <div class="bg-white shadow-sm rounded-lg p-4 mb-4">
                <div class="flex flex-col md:flex-row items-center md:items-start">
                    <img src="https://www.libas.in/cdn/shop/files/blue-yoke-design-cotton-anarkali-kurta-with-trousers-and-dupatta-libas-1.jpg?v=1713522725&width=1080" alt="Training & Gym Shoes For Men" class="w-full md:w-32 lg:w-40 h-auto md:mr-4 rounded" />
                    <div class="flex-grow">
                        <h2 class="text-lg font-medium">Kurti set for Women</h2>
                        <p class="text-gray-600">Color: <span class="font-semibold">White</span> | Size: <span class="font-semibold">9</span></p>
                        <p class="text-gray-800 font-semibold text-xl mt-1">₹233</p>

                        <div class="mt-2">
                            <p class="text-red-600 font-semibold">Cancelled on Mar 24, 2023</p>
                            <p class="text-sm text-gray-500">You requested a cancellation because you changed your mind about this product.</p>
                        </div>
                    </div>
                </div>
            </div>

             




            <div class="bg-white shadow-sm rounded-lg p-4 mb-4">
                <div class="flex flex-col md:flex-row items-center md:items-start">
                    <img src="https://www.libas.in/cdn/shop/files/pink-yoke-design-cotton-anarkali-kurta-with-palazzos-and-dupatta-libas-1.jpg?v=1713522974&width=1080" alt="Training & Gym Shoes For Men" class="w-full md:w-32 lg:w-40 h-auto md:mr-4 rounded" />
                    <div class="flex-grow">
                        <h2 class="text-lg font-medium">Kurti set for Women</h2>
                        <p class="text-gray-600">Color: <span class="font-semibold">Pink</span> | Size: <span class="font-semibold">9</span></p>
                        <p class="text-gray-800 font-semibold text-xl mt-1">₹203</p>

                        <div class="mt-2">
                            <p class="text-green-600 font-semibold">Refund Completed</p>
                            <p class="text-sm text-gray-500">Refund ID: 1230276928564255850</p>
                            <p class="text-sm text-gray-500">You returned this order because the quality was not as expected.</p>
                            <p class="text-sm text-gray-500">The money was sent to your Bank Account linked with UPI ID *****inay@paytm on Apr 03, 2023.</p>
                            <p class="text-sm text-gray-500">For any questions, please contact your bank with reference number 309034553942.</p>
                        </div>

                        <div class="mt-3">
                            <button class="text-blue-500 hover:text-blue-700 underline">Rate &amp; Review Product</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <Footer/>
    </div>
  )
}

export default Order
