import React from "react";
import HotelCard from "./HotelCard";
import { useNavigate } from "react-router-dom";
import { getAllHotels } from "../services/hotelService";
import { useState } from "react";
import { useEffect } from "react";

const FeaturedDestination = () => {
  const navigate = useNavigate()
  const [hotels, setHotels] = useState([]);

    const fetchHotels = async () => {
    try {
      const data = await getAllHotels();
      console.log("hotels",data);
      
      setHotels(data.hotels);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);
  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 py-20 bg-slate-50">

      {/* Heading Section */}
      <div className="text-center max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-playfair font-semibold text-gray-800">
          Featured Hotels
        </h2>

        <p className="mt-4 text-gray-500 text-sm md:text-base">
          Discover our handpicked selection of exceptional properties around
          the world, offering unparalleled luxury and unforgettable experiences.
        </p>
      </div>

      {/* Hotels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 w-full">
        {hotels.slice(0, 4).map((hotel, index) => (
          <HotelCard
            key={hotel._id}
            hotel={hotel}
            index={index}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
          />
        ))}
      </div>

      {/* View All Button */}
      <button  onClick={()=>{navigate('/hotels'); scrollTo(0,0)}} className="mt-12 px-8 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition cursor-pointer">
        View All Hotels
      </button>

    </div>
  );
};

export default FeaturedDestination;