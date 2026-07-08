import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHotel,
  FaHome,
  FaPlusCircle,
  FaList,
  FaSignOutAlt,
} from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout, user } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuItems = [
    {
      title: "Dashboard",
      path: "/admin",
      icon: <FaHome />,
    },
    {
      title: "Add Hotel",
      path: "/admin/add-hotel",
      icon: <FaPlusCircle />,
    },
    {
      title: "Hotel List",
      path: "/admin/hotels",
      icon: <FaList />,
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white flex flex-col">

      {/* Logo */}

      <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-700">

        <FaHotel className="text-3xl text-blue-500" />

        <div>
          <h2 className="text-xl font-bold">
            Hotel Admin
          </h2>

          <p className="text-xs text-gray-400">
            Welcome {user?.username}
          </p>
        </div>

      </div>

      {/* Menu */}

      <div className="flex-1 px-4 py-6 space-y-3">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/admin"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-800 text-gray-300"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>

            <span>{item.title}</span>
          </NavLink>
        ))}

      </div>

      {/* Logout */}

      <div className="p-4 border-t border-gray-700">

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 py-3 rounded-lg transition"
        >
          <FaSignOutAlt />

          Logout
        </button>

      </div>
    </aside>
  );
};

export default Sidebar;