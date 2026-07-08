import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditHotel = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);

  const [hotel, setHotel] = useState({
    name: "",
    city: "",
    address: "",
    pricePerNight: "",
    badge: "",
    description: "",
  });

  // ===============================
  // Fetch Hotel
  // ===============================

  const fetchHotel = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/hotels/${id}`
      );

      const data = res.data.hotel;

      setHotel({
        name: data.name || "",
        city: data.city || "",
        address: data.address || "",
        pricePerNight: data.pricePerNight || "",
        badge: data.badge || "",
        description: data.description || "",
      });
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to fetch hotel"
      );
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchHotel();
  }, []);

  // ===============================
  // Handle Change
  // ===============================

  const handleChange = (e) => {
    setHotel({
      ...hotel,
      [e.target.name]: e.target.value,
    });
  };

  if (fetchLoading) {
    return (
      <div className="flex justify-center items-center h-[70vh] text-2xl font-semibold">
        Loading Hotel...
      </div>
    );
  }
   async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.put(
        `http://localhost:3000/api/hotels/${id}`,
        hotel,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);

      navigate("/admin/hotels");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
          "Update Failed"
      );

    } finally {

      setLoading(false);

    }
  }

  return (
    <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow">

      <h1 className="text-3xl font-bold mb-8">

        Edit Hotel

      </h1>

      <form className="space-y-6"  onSubmit={handleSubmit}>

     
              {/* Hotel Name */}
        <div>
          <label className="block mb-2 font-semibold">
            Hotel Name
          </label>

          <input
            type="text"
            name="name"
            value={hotel.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 outline-none"
          />
        </div>

        {/* City */}
        <div>
          <label className="block mb-2 font-semibold">
            City
          </label>

          <input
            type="text"
            name="city"
            value={hotel.city}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 outline-none"
          />
        </div>

        {/* Address */}
        <div>
          <label className="block mb-2 font-semibold">
            Address
          </label>

          <input
            type="text"
            name="address"
            value={hotel.address}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 outline-none"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block mb-2 font-semibold">
            Price Per Night
          </label>

          <input
            type="number"
            name="pricePerNight"
            value={hotel.pricePerNight}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 outline-none"
          />
        </div>

        {/* Badge */}
        <div>
          <label className="block mb-2 font-semibold">
            Badge
          </label>

          <select
            name="badge"
            value={hotel.badge}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="">None</option>
            <option value="Best Seller">Best Seller</option>
            <option value="New">New</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block mb-2 font-semibold">
            Description
          </label>

          <textarea
            rows={5}
            name="description"
            value={hotel.description}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 outline-none"
          />
        </div>

        <button
          type="submit"
        
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
        >
          {loading ? "Updating..." : "Update Hotel"}
        </button>
         </form>

    </div>
  );

 
};

export default EditHotel;