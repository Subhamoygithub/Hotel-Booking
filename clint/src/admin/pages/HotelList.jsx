import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

const HotelList = () => {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    const fetchHotels = async () => {
        try {
            const res = await axios.get(
                "http://localhost:3000/api/hotels",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setHotels(res.data.hotels);
        } catch (error) {
            console.log(error);
            alert(
                error.response?.data?.message ||
                "Failed to load hotels"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHotels();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Delete this hotel?"
        );

        if (!confirmDelete) return;

        try {
            await axios.delete(
                `http://localhost:3000/api/hotels/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("Hotel Deleted Successfully");

            setHotels((prev) =>
                prev.filter((hotel) => hotel._id !== id)
            );

        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Delete Failed"
            );
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[70vh] text-2xl font-semibold">
                Loading Hotels...
            </div>
        );
    }

    return (
        <div className="p-8">

            <div className="flex items-center justify-between mb-8">

                <h1 className="text-3xl font-bold">
                    Hotel List
                </h1>

                <Link to="/admin/add-hotel">

                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">

                        + Add Hotel

                    </button>

                </Link>

            </div>

            <div className="overflow-x-auto bg-white rounded-xl shadow">

                <table className="w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="p-4 text-left">
                                Image
                            </th>

                            <th className="p-4 text-left">
                                Hotel
                            </th>

                            <th className="p-4 text-left">
                                City
                            </th>

                            <th className="p-4 text-left">
                                Price
                            </th>

                            <th className="p-4 text-left">
                                Rating
                            </th>

                            <th className="p-4 text-center">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {hotels.map((hotel) => (<tr
                            key={hotel._id}
                            className="border-b hover:bg-gray-50 transition"
                        >

                            <td className="p-4">

                                <img
                                    src={hotel.image}
                                    alt={hotel.name}
                                    className="w-24 h-16 rounded-lg object-cover"
                                />

                            </td>

                            <td className="p-4 font-semibold">
                                {hotel.name}
                            </td>

                            <td className="p-4">
                                {hotel.city}
                            </td>

                            <td className="p-4">
                                ₹{hotel.pricePerNight}
                            </td>

                            <td className="p-4">
                                ⭐ {hotel.rating || 0}
                            </td>

                            <td className="p-4">

                                <div className="flex justify-center gap-3">

                                    <Link
                                        to={`/admin/edit/${hotel._id}`}
                                    >

                                        <button className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-lg transition">

                                            <FaEdit />

                                        </button>

                                    </Link>

                                    <button
                                        onClick={() =>
                                            handleDelete(hotel._id)
                                        }
                                        className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-lg transition"
                                    >

                                        <FaTrash />

                                    </button>

                                </div>

                            </td>

                        </tr>

                        ))}

                        {hotels.length === 0 && (

                            <tr>

                                <td
                                    colSpan="6"
                                    className="text-center py-12 text-gray-500 text-lg"
                                >

                                    No Hotels Found

                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default HotelList;