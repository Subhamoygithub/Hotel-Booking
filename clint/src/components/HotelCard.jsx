import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const HotelCard = ({ hotel, index, className = "" }) => {
  return (
    <Link
      to={`/hotels/${hotel?._id}`}
      onClick={() => window.scrollTo(0, 0)}
      className={`${className} block`}
    >
      {/* Image Section */}
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={hotel?.image}
          alt={hotel?.name || "Hotel"}
          className="w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
        />

        {index % 2 === 0 && (
          <span className="absolute top-3 left-3 bg-white text-gray-800 px-3 py-1 text-xs font-medium rounded-full shadow">
            Best Seller
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4">
        {/* Hotel Name & Rating */}
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-800">
            {hotel?.name}
          </h3>

          <div className="flex items-center gap-1 text-sm font-medium">
            <img
              src={assets.starIconFilled}
              alt="star"
              className="w-4 h-4"
            />
            <span>{hotel.rating}</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 mt-2 text-sm text-gray-500">
          <img
            src={assets.locationIcon}
            alt="location"
            className="w-4 h-4"
          />
          <span>{hotel?.address}</span>
        </div>

        {/* Price & Button */}
        <div className="flex items-center justify-between mt-5">
          <p className="text-gray-600">
            <span className="text-2xl font-semibold text-gray-900">
              ${hotel?.pricePerNight}
            </span>
            <span className="text-sm"> / night</span>
          </p>

          <button className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-md hover:bg-gray-100 transition-all">
            View Details
          </button>
        </div>
      </div>
    </Link>
  );
};

export default HotelCard;