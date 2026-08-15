
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaMapMarkerAlt } from "react-icons/fa";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  

  const token = localStorage.getItem("token");


  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/bookings/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings(res.data.bookings);
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };
    useEffect(() => {
    fetchBookings();
  }, []);


  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-10">

      <h1 className="text-4xl font-bold mt-14">
        My Bookings
      </h1>

      <p className="text-gray-500 mt-2 mb-10">
        Easily manage your hotel reservations.
      </p>

      {bookings.length === 0 ? (
        <div className="text-center py-20">

          <h2 className="text-3xl font-bold">
            No Bookings Found
          </h2>

          <p className="text-gray-500 mt-3">
            Book your first hotel.
          </p>

        </div>
      ) : (
        <>
          <div className="hidden lg:grid grid-cols-3 border-b pb-4 font-semibold text-gray-700">
            <h3>Hotel</h3>
            <h3>Booking Details</h3>
            <h3>Status</h3>
          </div>

          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="border-b py-6"
            >
              <div className="grid lg:grid-cols-3 gap-8">

                {/* Hotel */}

                <div className="flex gap-4">

                  <img
                    src={booking.hotel.image}
                    alt={booking.hotel.name}
                    className="w-36 h-28 rounded-xl object-cover"
                  />

                  <div>

                    <h2 className="text-xl font-semibold">
                      {booking.hotel.name}
                    </h2>

                    <div className="flex items-center gap-2 mt-2 text-gray-500">
                      <FaMapMarkerAlt />
                      <span>
                        {booking.hotel.city}
                      </span>
                    </div>

                    <p className="mt-2 text-gray-500">
                      Guests : {booking.guests}
                    </p>

                    <p className="font-bold mt-2 text-blue-600">
                      ₹ {booking.totalPrice}
                    </p>

                  </div>

                </div>

                {/* Dates */}

                <div className="flex flex-col justify-center gap-3">

                  <div>
                    <span className="font-semibold">
                      Check In
                    </span>

                    <p>
                      {new Date(
                        booking.checkIn
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  <div>
                    <span className="font-semibold">
                      Check Out
                    </span>

                    <p>
                      {new Date(
                        booking.checkOut
                      ).toLocaleDateString()}
                    </p>
                  </div>

                </div>

                {/* Status */}

                <div className="flex flex-col justify-center">

                  <span
                    className={`w-fit px-5 py-2 rounded-full font-medium ${
                      booking.status === "Confirmed"
                        ? "bg-green-100 text-green-700"
                        : booking.status === "Cancelled"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                   
                    {booking.status}

                  </span>
                  

                </div>

              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default MyBookings;

