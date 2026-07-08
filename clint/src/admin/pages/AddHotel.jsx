import React, { useState } from "react";
import axios from "axios";
import { FaCloudUploadAlt, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const amenitiesList = [
  "Wifi",
  "Pool",
  "Parking",
  "Gym",
  "Restaurant",
  "Spa",
  "Breakfast",
  "Air Conditioning",
];

const AddHotel = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [hotel, setHotel] = useState({
    name: "",
    city: "",
    address: "",
    pricePerNight: "",
    badge: "",
    description: "",
    amenities: [],
    image: null,
  });

  const [galleryImages, setGalleryImages] = useState([]);

  const handleChange = (e) => {
    setHotel({
      ...hotel,
      [e.target.name]: e.target.value,
    });
  };

  const handleMainImage = (e) => {
    setHotel({
      ...hotel,
      image: e.target.files[0],
    });
  };

  const handleAmenity = (item) => {
    if (hotel.amenities.includes(item)) {
      setHotel({
        ...hotel,
        amenities: hotel.amenities.filter(
          (i) => i !== item
        ),
      });
    } else {
      setHotel({
        ...hotel,
        amenities: [...hotel.amenities, item],
      });
    }
  };

  const handleGalleryImages = (e) => {

    const files = Array.from(e.target.files);

    setGalleryImages((prev) => [...prev, ...files]);

  };

  const removeGalleryImage = (index) => {

    setGalleryImages(
      galleryImages.filter((_, i) => i !== index)
    );

  };
      const handleSubmit = async (e) => {
    e.preventDefault();

    if (!hotel.name.trim()) {
      return alert("Hotel name is required");
    }

    if (!hotel.city.trim()) {
      return alert("City is required");
    }

    if (!hotel.address.trim()) {
      return alert("Address is required");
    }

    if (!hotel.pricePerNight) {
      return alert("Price is required");
    }

    if (!hotel.image) {
      return alert("Please select a cover image");
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", hotel.name);
      formData.append("city", hotel.city);
      formData.append("address", hotel.address);
      formData.append(
        "pricePerNight",
        hotel.pricePerNight
      );
      formData.append("badge", hotel.badge);
      formData.append(
        "description",
        hotel.description
      );

      formData.append(
        "amenities",
        hotel.amenities.join(",")
      );

      // Main Image
      formData.append("image", hotel.image);

      // Gallery Images
      galleryImages.forEach((file) => {
        formData.append("galleryImages", file);
      });

      const token = localStorage.getItem("token");
      console.log(localStorage.getItem("token"));

      const res = await axios.post(
        "http://localhost:3000/api/hotels",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);

      setHotel({
        name: "",
        city: "",
        address: "",
        pricePerNight: "",
        badge: "",
        description: "",
        amenities: [],
        image: null,
      });

      setGalleryImages([]);

      navigate("/admin/hotels");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to add hotel"
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg p-8">

      <h1 className="text-3xl font-bold mb-8">

        Add New Hotel

      </h1>

      <form className="space-y-8"
      onSubmit={handleSubmit}
      >

        {/* Hotel Name */}

        <div>

          <label className="font-semibold">

            Hotel Name

          </label>

          <input
            type="text"
            name="name"
            value={hotel.name}
            onChange={handleChange}
            className="w-full border mt-2 rounded-lg p-3"
          />

        </div>

        {/* City */}

        <div>

          <label className="font-semibold">

            City

          </label>

          <input
            type="text"
            name="city"
            value={hotel.city}
            onChange={handleChange}
            className="w-full border mt-2 rounded-lg p-3"
          />

        </div>

        {/* Address */}

        <div>

          <label className="font-semibold">

            Address

          </label>

          <textarea
            rows="3"
            name="address"
            value={hotel.address}
            onChange={handleChange}
            className="w-full border mt-2 rounded-lg p-3"
          />

        </div>

        {/* Price */}

        <div>

          <label className="font-semibold">

            Price Per Night

          </label>

          <input
            type="number"
            name="pricePerNight"
            value={hotel.pricePerNight}
            onChange={handleChange}
            className="w-full border mt-2 rounded-lg p-3"
          />

        </div>

        {/* Badge */}

        <div>

          <label className="font-semibold">

            Badge

          </label>

          <select
            name="badge"
            value={hotel.badge}
            onChange={handleChange}
            className="w-full border mt-2 rounded-lg p-3"
          >

            <option value="">Select</option>

            <option value="Best Seller">

              Best Seller

            </option>

            <option value="New">

              New

            </option>

          </select>

        </div>

        {/* Description */}

        <div>

          <label className="font-semibold">

            Description

          </label>

          <textarea
            rows="5"
            name="description"
            value={hotel.description}
            onChange={handleChange}
            className="w-full border mt-2 rounded-lg p-3"
          />

        </div>

        {/* Amenities */}

        <div>

          <label className="font-semibold">

            Amenities

          </label>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">

            {amenitiesList.map((item) => (

              <label
                key={item}
                className="flex items-center gap-2"
              >

                <input
                  type="checkbox"
                  checked={hotel.amenities.includes(item)}
                  onChange={() =>
                    handleAmenity(item)
                  }
                />

                {item}

              </label>

            ))}

          </div>

        </div>
                {/* ================= MAIN IMAGE ================= */}

        <div>

          <label className="font-semibold block mb-3">
            Cover Image
          </label>

          <label className="border-2 border-dashed border-blue-400 rounded-xl h-72 flex items-center justify-center cursor-pointer overflow-hidden hover:border-blue-600 transition">

            {hotel.image ? (

              <img
                src={URL.createObjectURL(hotel.image)}
                alt=""
                className="w-full h-full object-cover"
              />

            ) : (

              <div className="flex flex-col items-center text-gray-500">

                <FaCloudUploadAlt className="text-6xl mb-4" />

                <p className="text-lg font-medium">
                  Click to Upload Cover Image
                </p>

                <span className="text-sm">
                  JPG, PNG
                </span>

              </div>

            )}

            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleMainImage}
            />

          </label>

        </div>

        {/* ================= GALLERY ================= */}

        <div>

          <div className="flex items-center justify-between">

            <label className="font-semibold">
              Gallery Images
            </label>

            <span className="text-sm text-gray-500">
              {galleryImages.length}/10 Images
            </span>

          </div>

          <label className="mt-4 border-2 border-dashed border-gray-300 rounded-xl h-44 flex flex-col justify-center items-center cursor-pointer hover:border-blue-500 transition">

            <FaCloudUploadAlt className="text-5xl text-gray-400" />

            <p className="mt-3 font-medium">
              Upload Gallery Images
            </p>

            <span className="text-sm text-gray-500">
              You can select multiple images
            </span>

            <input
              type="file"
              hidden
              multiple
              accept="image/*"
              onChange={handleGalleryImages}
            />

          </label>

        </div>

        {/* ================= GALLERY PREVIEW ================= */}

        {galleryImages.length > 0 && (

          <div>

            <h3 className="font-semibold mb-4">

              Gallery Preview

            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">

              {galleryImages.map((image, index) => (

                <div
                  key={index}
                  className="relative group"
                >

                  <img
                    src={URL.createObjectURL(image)}
                    alt=""
                    className="rounded-xl h-44 w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      removeGalleryImage(index)
                    }
                    className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition"
                  >

                    <FaTimes />

                  </button>

                </div>

              ))}

            </div>

          </div>

        )}

        {/* ================= SUBMIT ================= */}

        <div className="pt-4">

          <button
            type="submit"
            
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 rounded-xl font-semibold transition disabled:opacity-50"
          >
            {loading ? "Adding Hotel..." : "Add Hotel"}
          </button>

        </div>

      </form>

    </div>
  
    )
};

export default AddHotel;