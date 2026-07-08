import React from "react";
import { testimonials } from "../assets/assets";
import { FaStar } from "react-icons/fa";

const Testimonials = () => {
  return (
    <>
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-semibold">
          What Our Guests Say
        </h2>

        <p className="text-gray-500 mt-3">
          Discover why discerning travelers choose QuickStay for their luxury
          accommodations around the world.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-xl shadow-md border"
          >
            {/* User Info */}
            <div className="flex items-center gap-4 mb-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-full object-cover"
              />

              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.address}</p>
              </div>
            </div>

            {/* Rating */}
            <div className="flex gap-1 mb-4">
              {[...Array(item.rating)].map((_, index) => (
                <FaStar key={index} className="text-yellow-500" />
              ))}
            </div>

            {/* Review */}
            <p className="text-gray-600 text-sm leading-6">
              {item.review}
            </p>
          </div>
        ))}
      </div>
    </section>

    {/* Newsletter / Subscribe Sectio */}
     <section className="max-w-6xl mx-auto px-4 py-20">
      <div className="bg-black text-white rounded-3xl py-16 px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-4">
          Stay Inspired
        </h2>

        <p className="text-gray-300 max-w-2xl mx-auto mb-8">
          Join our newsletter and be the first to discover exclusive hotel
          deals, luxury destinations, and travel inspiration.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-5 py-3 rounded-lg bg-white text-black outline-none"
          />

          <button className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition">
            Subscribe
          </button>
        </div>
      </div>
    </section>
    </>
  );
};

export default Testimonials;