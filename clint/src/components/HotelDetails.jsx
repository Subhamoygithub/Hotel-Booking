import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import axios from "axios";
import { assets } from "../assets/assets";
import { getHotelById } from "../services/hotelService";

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [hotel, setHotel] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [loading, setLoading] = useState(false);

  const [bookingData, setBookingData] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  useEffect(() => {
    fetchHotel();
  }, [id]);

  const fetchHotel = async () => {
    try {
      const data = await getHotelById(id);

      setHotel(data.hotel);
      setMainImage(data.hotel.image);

    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = async () => {

    if (!token) {
      alert("Please Login First");
      navigate("/login");
      return;
    }

    if (
      !bookingData.checkIn ||
      !bookingData.checkOut
    ) {
      return alert("Please Select Check In & Check Out Date");
    }

    try {

      setLoading(true);

      //  
      // 1. Create Booking

      const bookingRes = await axios.post(
        "http://localhost:3000/api/bookings",
        {
          hotelId: hotel._id,
          checkIn: bookingData.checkIn,
          checkOut: bookingData.checkOut,
          guests: bookingData.guests,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const booking = bookingRes.data.booking;

      // 2. Create Razorpay Order

      const orderRes = await axios.post(
        "http://localhost:3000/api/payments/create-order",
        {
          bookingId: booking._id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const order = orderRes.data.order;
      const key = orderRes.data.key;
      // 
      const options = {
        key,

        amount: order.amount,

        currency: order.currency,

        name: "Hotel Booking",

        description: hotel.name,

        order_id: order.id,

        handler: async function (response) {
          try {
            const verifyRes = await axios.post(
              "http://localhost:3000/api/payments/verify",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

            alert(verifyRes.data.message);

            navigate("/my-bookings");

          } catch (error) {

            alert(
              error.response?.data?.message ||
              "Payment Verification Failed"
            );

          }
        },

        prefill: {
          name: "",
          email: "",
        },

        theme: {
          color: "#2563eb",
        },
      };

      const razor = new window.Razorpay(options);

      razor.open();

      razor.on("payment.failed", function (response) {

        alert("Payment Cancelled or Failed");

        console.log(response.error);

      });



      // navigate("/my-bookings");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Booking Failed"
      );

    } finally {

      setLoading(false);

    }
  };
  // 

  // 

  if (!hotel) {
    return (
      <div className="h-screen flex justify-center items-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (

    <div className="max-w-7xl mx-auto px-5 md:px-10 py-12">

      {/* Breadcrumb */}

      <p className="text-gray-500 mb-8">
        Home / Hotels /
        <span className="text-black font-semibold">
          {" "}
          {hotel.name}
        </span>
      </p>

      <div className="grid lg:grid-cols-2 gap-12">

        {/* LEFT */}

        <div>

          <img
            src={mainImage}
            alt={hotel.name}
            className="w-full h-[520px] rounded-2xl object-cover shadow-lg"
          />

          <div className="grid grid-cols-4 gap-4 mt-5">

            <img
              src={hotel.image}
              onClick={() => setMainImage(hotel.image)}
              className="h-24 rounded-xl object-cover cursor-pointer border-2 hover:border-blue-600"
              alt=""
            />

            {hotel.galleryImages?.map((img, index) => (

              <img
                key={index}
                src={img}
                onClick={() => setMainImage(img)}
                className="h-24 rounded-xl object-cover cursor-pointer border-2 hover:border-blue-600"
                alt=""
              />

            ))}

          </div>

        </div>

        {/* RIGHT */}
        <div>

          <div className="flex items-start justify-between">

            <div>

              <h1 className="text-4xl font-bold">
                {hotel.name}
              </h1>

              <p className="text-gray-500 mt-2">
                {hotel.address}, {hotel.city}
              </p>

            </div>

            <div className="flex items-center gap-2 bg-yellow-100 px-3 py-2 rounded-full">

              <FaStar className="text-yellow-500" />

              <span className="font-semibold">
                {hotel.rating}
              </span>

            </div>

          </div>

          <h2 className="text-4xl font-bold text-blue-600 mt-8">

            ₹ {hotel.pricePerNight}

            <span className="text-lg text-gray-500 font-normal">
              {" "}
              / night
            </span>

          </h2>

          <p className="mt-8 text-gray-600 leading-8">
            {hotel.description}
          </p>

          {/* Amenities */}

          <div className="mt-10">

            <h2 className="text-2xl font-bold mb-5">
              Amenities
            </h2>

            <div className="flex flex-wrap gap-3">

              {hotel.amenities?.length > 0 ? (

                hotel.amenities.map((item, index) => (

                  <span
                    key={index}
                    className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2 rounded-full"
                  >
                    {item}
                  </span>

                ))

              ) : (

                <p>No Amenities Available</p>

              )}

            </div>

          </div>

          {/* Booking Card */}

          <div className="mt-12 bg-white shadow-xl rounded-2xl border p-6">

            <h2 className="text-2xl font-bold mb-6">
              Book Your Stay
            </h2>

            <div className="space-y-5">

              <div>

                <label className="font-medium">
                  Check In
                </label>

                <input
                  type="date"
                  name="checkIn"
                  value={bookingData.checkIn}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3 mt-2"
                />

              </div>

              <div>

                <label className="font-medium">
                  Check Out
                </label>

                <input
                  type="date"
                  name="checkOut"
                  value={bookingData.checkOut}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3 mt-2"
                />

              </div>

              <div>

                <label className="font-medium">
                  Guests
                </label>

                <input
                  type="number"
                  min={1}
                  name="guests"
                  value={bookingData.guests}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3 mt-2"
                />

              </div>

              <button
                onClick={handleBooking}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold text-lg transition"
              >
                {loading ? "Booking..." : "Book Now"}
              </button>

            </div>

          </div>

          {/* Features */}

          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-4">

              <img
                src={assets.freeWifiIcon}
                className="w-7"
                alt=""
              />

              <span>Free High Speed WiFi</span>

            </div>

            <div className="flex items-center gap-4">

              <img
                src={assets.locationIcon}
                className="w-7"
                alt=""
              />

              <span>Prime Location</span>

            </div>

            <div className="flex items-center gap-4">

              <img
                src={assets.starIconFilled}
                className="w-7"
                alt=""
              />

              <span>Top Rated Luxury Hotel</span>

            </div>

          </div>

        </div>

      </div>
      {/* About Hotel */}

      <div className="mt-20">

        <h2 className="text-3xl font-bold mb-6">
          About this Hotel
        </h2>

        <p className="text-gray-600 leading-8">
          {hotel.description}
        </p>

      </div>

      {/* Policies */}

      <div className="mt-20 border-t pt-10">

        <h2 className="text-3xl font-bold mb-8">
          Hotel Policies
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="border rounded-xl p-5">

            <h3 className="font-semibold text-lg">
              Check In
            </h3>

            <p className="text-gray-600 mt-2">
              From 2:00 PM
            </p>

          </div>

          <div className="border rounded-xl p-5">

            <h3 className="font-semibold text-lg">
              Check Out
            </h3>

            <p className="text-gray-600 mt-2">
              Before 12:00 PM
            </p>

          </div>

          <div className="border rounded-xl p-5">

            <h3 className="font-semibold text-lg">
              Cancellation
            </h3>

            <p className="text-gray-600 mt-2">
              Free cancellation within 24 hours.
            </p>

          </div>

          <div className="border rounded-xl p-5">

            <h3 className="font-semibold text-lg">
              Pets
            </h3>

            <p className="text-gray-600 mt-2">
              Pets are allowed.
            </p>

          </div>

        </div>

      </div>

      {/* Contact */}

      <div className="mt-20 bg-blue-600 rounded-2xl text-white p-10 text-center">

        <h2 className="text-3xl font-bold">
          Ready to Book?
        </h2>

        <p className="mt-4 text-blue-100">
          Enjoy a comfortable stay with premium facilities and excellent service.
        </p>

        <button
          onClick={handleBooking}
          disabled={loading}
          className="mt-8 bg-white text-blue-600 px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition"
        >
          {loading ? "Booking..." : "Reserve Now"}
        </button>

      </div>

    </div>
  );
};

export default HotelDetails;