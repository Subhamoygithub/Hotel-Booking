import React, { useState } from "react";
import { assets, cities } from "../assets/assets";
import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

const Hero = () => {
  const navigate = useNavigate();

  const [searchData, setSearchData] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  const handleChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchData.destination.trim()) {
      alert.error("Please select a destination");
      return;
    }

    navigate(
      `/hotels?destination=${searchData.destination}&checkIn=${searchData.checkIn}&checkOut=${searchData.checkOut}&guests=${searchData.guests}`
    );
  };

  return (
   <section
  className='relative h-screen bg-[url("/src/assets/heroImage.png")] bg-cover bg-center bg-no-repeat'
>
      {/* Overlay */}

      <div className="absolute inset-0 bg-black/55"></div>

      {/* Hero Content */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32 h-full flex flex-col justify-center text-white">

        {/* <span className="bg-blue-500/30 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full w-fit text-sm font-medium tracking-wide">

          ⭐ The Ultimate Hotel Experience

        </span> */}

        <h1 className="text-5xl md:text-7xl font-bold font-playfair leading-tight mt-6 max-w-3xl">

          Discover Your Perfect Stay

        </h1>

        <p className="max-w-2xl text-lg text-gray-200 mt-6 leading-8">

          Experience luxury hotels, premium suites, unforgettable
          destinations, and world-class hospitality designed for
          your perfect vacation.

        </p>

        {/* Search Form */}

        <form
          onSubmit={handleSearch}
          className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl mt-14 p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 text-gray-700"
        >

          {/* Destination */}

          <div>

            <label className="font-semibold text-sm flex items-center gap-2 mb-2">

              <img
                src={assets.locationIcon}
                className="w-5"
                alt=""
              />

              Destination

            </label>

            <input
              list="destinations"
              name="destination"
              value={searchData.destination}
              onChange={handleChange}
              placeholder="Choose City"
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <datalist id="destinations">
              {cities.map((city, index) => (
                <option key={index} value={city} />
              ))}
            </datalist>

          </div>

          {/* Check In */}

          <div>

            <label className="font-semibold text-sm flex items-center gap-2 mb-2">

              <img
                src={assets.calenderIcon}
                className="w-5"
                alt=""
              />

              Check In

            </label>

            <input
              type="date"
              name="checkIn"
              value={searchData.checkIn}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

                  {/* Check Out */}

          <div>

            <label className="font-semibold text-sm flex items-center gap-2 mb-2">

              <img
                src={assets.calenderIcon}
                className="w-5"
                alt=""
              />

              Check Out

            </label>

            <input
              type="date"
              name="checkOut"
              value={searchData.checkOut}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Guests */}

          <div>

            <label className="font-semibold text-sm flex items-center gap-2 mb-2">

              👤 Guests

            </label>

            <input
              type="number"
              name="guests"
              min="1"
              max="10"
              value={searchData.guests}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* Search Button */}

          <div className="flex items-end">

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3.5 font-semibold flex items-center justify-center gap-2 transition duration-300"
            >
              <img
                src={assets.searchIcon}
                alt=""
                className="w-5 h-5"
              />

              Search Hotels

            </button>

          </div>

        </form>

        {/* Bottom Statistics */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">

          <div>
            <h2 className="text-4xl font-bold">500+</h2>
            <p className="text-gray-300 mt-2">
              Luxury Hotels
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">120+</h2>
            <p className="text-gray-300 mt-2">
              Destinations
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">50K+</h2>
            <p className="text-gray-300 mt-2">
              Happy Guests
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-bold">4.9★</h2>
            <p className="text-gray-300 mt-2">
              Customer Rating
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;