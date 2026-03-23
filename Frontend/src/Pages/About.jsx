import React from "react";
import RatingForm from "./Rating";
const About = () => {
  return (
    <div className="bg-gradient-to-b from-yellow-50 via-orange-50 to-orange-100 min-h-screen font-sans">

      {/* Hero Section */}
      <div className="text-center py-20 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 text-white shadow-lg">
        <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
          About Us
        </h1>
        <p className="text-xl md:text-2xl tracking-wide">
          We make your events delicious & memorable
        </p>
      </div>

      {/*  About Content */}
      <div className="max-w-5xl mx-auto p-8 text-center">
        <h2 className="text-3xl font-bold mb-6 text-orange-600">
          Who We Are
        </h2>
        <p className="text-gray-700 leading-relaxed text-lg md:text-xl">
          Abhinandan Caterers is a professional catering service dedicated to
          making your events unforgettable. We provide experienced staff, 
          customized menus, and excellent service for weddings, parties, and
          corporate events.
        </p>
      </div>

      {/*Services Section */}
      <div className="max-w-6xl mx-auto p-8">
        <h2 className="text-3xl font-bold text-center mb-10 text-orange-700">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 hover:scale-105">
            <h3 className="text-2xl font-bold mb-3 text-yellow-600">
              Wedding Catering
            </h3>
            <p className="text-gray-600 text-lg">
              Delicious and customized menus for your special day.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 hover:scale-105">
            <h3 className="text-2xl font-bold mb-3 text-pink-500">
              Birthday Catering
            </h3>
            <p className="text-gray-600 text-lg">
               Fun and delicious food served for birthday celebrations.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 hover:scale-105">
            <h3 className="text-2xl font-bold mb-3 text-purple-500">
              Special Events
            </h3>
            <p className="text-gray-600 text-lg">
              Catering for parties, corporate events, and special occasions.
            </p>
          </div>

        </div>
      </div>

      {/* 📞 Contact Section */}
      <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-yellow-400 text-white text-center py-12 mt-12 shadow-inner">
        <h2 className="text-3xl font-bold mb-4 drop-shadow-md">Contact Us</h2>
       <p className="text-lg mb-2">
  📞 
  <a href="tel:+917908838628" className="text-blue-300 hover:underline">
    +91 7908838628
  </a> , 
  <a href="tel:+917001466810" className="text-blue-300 hover:underline">
    7001466810
  </a>
</p>

<p className="flex justify-center items-center gap-3 text-lg mb-2">
  <a
    href="https://wa.me/917001466810"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 text-green-400 hover:underline"
  >
    <img src="/Wp.jpg" className="w-6 h-6 rounded-full" alt="WhatsApp" />
    7001466810
  </a>
</p>
        <p className="text-lg">📍 2 No Nutangram, Negun, Purba Bardhaman, West Bengal 713143, India</p>
      </div>
<div className="mt-12">
  <RatingForm />
</div>
    </div>
    
  );
};

export default About;