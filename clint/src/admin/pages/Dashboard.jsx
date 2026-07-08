
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaHotel,
  FaUsers,
  FaCalendarCheck,
  FaRupeeSign,
} from "react-icons/fa";

const Dashboard = () => {
  const token = localStorage.getItem("token");

  const [stats, setStats] = useState({
    totalHotels: 0,
    totalUsers: 0,
    totalBookings: 0,
    totalRevenue: 0,
  });

  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/admin/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(res.data.stats);
      setRecentBookings(res.data.recentBookings);

    } catch (error) {
      console.log(error);
    }
  };

  const cards = [
    {
      title: "Total Hotels",
      value: stats.totalHotels,
      icon: <FaHotel size={28} />,
      color: "bg-blue-500",
    },
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: <FaUsers size={28} />,
      color: "bg-green-500",
    },
    {
      title: "Total Bookings",
      value: stats.totalBookings,
      icon: <FaCalendarCheck size={28} />,
      color: "bg-yellow-500",
    },
    {
      title: "Revenue",
      value: `₹${stats.totalRevenue}`,
      icon: <FaRupeeSign size={28} />,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      {/* Stats */}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        {cards.map((card, index) => (

          <div
            key={index}
            className={`${card.color} rounded-xl text-white p-6 shadow-lg`}
          >

            <div className="flex justify-between items-center">

              <div>

                <p className="text-sm">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold mt-3">
                  {card.value}
                </h2>

              </div>

              {card.icon}

            </div>

          </div>

        ))}

      </div>

      {/* Recent Bookings */}

      <div className="bg-white shadow-lg rounded-xl mt-10 p-6">

        <h2 className="text-2xl font-bold mb-6">
          Recent Bookings
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left py-3">
                  Hotel
                </th>

                <th className="text-left py-3">
                  User
                </th>

                <th className="text-left py-3">
                  Guests
                </th>

                <th className="text-left py-3">
                  Price
                </th>

                <th className="text-left py-3">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {recentBookings.map((booking) => (

                <tr
                  key={booking._id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4">
                    {booking.hotel?.name}
                  </td>

                  <td>
                    {booking.user?.username}
                  </td>

                  <td>
                    {booking.guests}
                  </td>

                  <td>
                    ₹{booking.totalPrice}
                  </td>

                  <td>

                    <span
                      className={`px-4 py-1 rounded-full text-sm font-medium ${
                        booking.status === "Confirmed"
                          ? "bg-green-100 text-green-700"
                          : booking.status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {booking.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;

