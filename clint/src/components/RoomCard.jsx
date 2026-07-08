import React from "react";
import { FaStar } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const RoomCard = ({ hotels }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {hotels.map((hotel) => (
        <div
          key={hotel._id}
          className="border rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition flex flex-col md:flex-row"
        >
          {/* Room Image */}
          <Link to={`/hotels/${hotel._id}`}>
            <img
              src={hotel.image}
              alt={hotel.name}
              className="w-full md:w-80 h-60 object-cover"
            />
          </Link>

          {/* Content */}
          <div className="p-5 flex-1">
            <p className="text-sm text-gray-500">
              {hotel.city}
            </p>

            <h2 className="text-2xl font-semibold mt-1">
              {hotel.name}
            </h2>

            <p className="text-gray-500 mt-1">
              {/* {hotel.roomType} */}
              Luxury Hotel
            </p>

            <div className="flex items-center gap-2 mt-3">
              <FaStar className="text-yellow-500" />
              <span className="font-medium">4.8</span>
              <span className="text-gray-500 text-sm">
                (200+ Reviews)
              </span>
            </div>

            {/* Amenities */}
            <div className="flex flex-wrap gap-2 mt-4">
              {hotel.amenities.map((item, index) => (
                <span
                  key={index}
                  className="bg-gray-100 px-3 py-1 rounded-full text-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Price */}
            <h3 className="text-2xl font-bold mt-5">
              {hotel.pricePerNight}
              <span className="text-base font-normal text-gray-500">
                {" "}
                /night
              </span>
            </h3>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mt-5">
              <Link
                to={`/hotels/${hotel._id}`}
                className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
              >
                View Details
              </Link>

              <button
                onClick={() => navigate(`/hotels/${hotel._id}`)}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RoomCard;