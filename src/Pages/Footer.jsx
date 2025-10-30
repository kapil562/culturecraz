import React from 'react';
import imagefot from '../assets/fool.png';

function Footer() {
  return (
    <div className="relative mt-20 bg-gradient-to-r from-pink-400 to-rose-400 text-white overflow-hidden">
      
      {/* Background Image */}
      <img
        src={imagefot}
        alt="Footer Background"
        className="absolute inset-0 w-full h-full object-cover opacity-60 z-0"
      />

      {/* Content Overlay */}
      <div className="relative z-10 px-6 py-16 sm:px-10 md:px-16 lg:px-24 container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
          
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Have a question?</h3>
            <p className="mb-2"><i className="fa fa-phone mr-2" /> 1800-266-0123</p>
            <p className="mb-4"><i className="fa fa-envelope mr-2" /> ecomsupport@titan.co.in</p>
            <div className="flex gap-5 text-2xl">
              <a href="#" className="hover:text-gray-200"><i className="fa fa-facebook-official" /></a>
              <a href="#" className="hover:text-gray-200"><i className="fa fa-instagram" /></a>
              <a href="#" className="hover:text-gray-200"><i className="fa fa-snapchat" /></a>
            </div>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-xl font-bold mb-4">Policies</h3>
            <ul className="space-y-2">
              {[
                'Return & Exchanges',
                'Shipping',
                'Cancellation',
                'Delivery Information',
                'Privacy',
                'Help & FAQs',
                'Tata NeuPass FAQs',
              ].map((item, index) => (
                <li key={index}>
                  <a href="#" className="hover:underline">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* About Taneira */}
          <div>
            <h3 className="text-xl font-bold mb-4">About Taneira</h3>
            <ul className="space-y-2">
              {[
                'About Us',
                'Track Order',
                'Encircle Program',
                'Corporate',
                'Careers',
                'Blogs',
              ].map((item, index) => (
                <li key={index}>
                  <a href="#" className="hover:underline">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Logo Section */}
          <div className="flex items-center justify-center w-full h-auto p-4">
  <div className="bg-white/30 backdrop-blur-md p-4 rounded-xl shadow-lg">
    <img
      src="https://upload.meeshosupplyassets.com/cataloging/1721244615282/1cbd6b2d-f3e2-4b94-918a-c980b863fa28__1_-removebg-preview.png"
      alt="Brand Logo"
      className="w-64 h-auto drop-shadow-2xl"
    />
  </div>
</div>


        </div>
      </div>
    </div>
  );
}

export default Footer;
