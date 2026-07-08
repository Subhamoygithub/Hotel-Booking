import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { AuthContext } from "../context/AuthContext";
import {  useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const { user, logout } = useContext(AuthContext);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  const navLinks = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Hotels",
      path: "/hotels",
    },
    {
      name: "Experience",
      path: "/experience",
    },
    {
      name: "About",
      path: "/about",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate("/login");
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled || !isHomePage
          ? "bg-white/90 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 lg:px-10">

        {/* Logo */}

        <Link to="/">
          <img
            src={assets.logo}
            alt="logo"
            className={`h-10 transition ${isScrolled && "invert opacity-90"
              }`}
          />
        </Link>

        {/* Desktop Menu */}

        <div className="hidden md:flex items-center gap-8">

          {navLinks.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative pb-1 transition ${isScrolled
                  ? "text-gray-800"
                  : "text-white"
                } ${isActive
                  ? "font-semibold"
                  : ""
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}

                  <span
                    className={`absolute left-0 bottom-0 h-[2px] transition-all duration-300 ${isScrolled
                        ? "bg-black"
                        : "bg-white"
                      } ${isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                      }`}
                  ></span>
                </>
              )}
            </NavLink>

          ))}

          {user && (
            <Link to="/my-bookings">
              <button
                className={`border rounded-full px-5 py-2 transition ${isScrolled
                    ? "border-black text-black hover:bg-black hover:text-white"
                    : "border-white text-white hover:bg-white hover:text-black"
                  }`}
              >
                My Bookings
              </button>
            </Link>
          )}

        </div>

        {/* Right Section */}

        <div className="hidden md:flex items-center gap-5">

          <img
            src={assets.searchIcon}
            alt="search"
            onClick={() => navigate("/hotels")}
            className={`h-6 cursor-pointer transition ${isScrolled && "invert"
              }`}
          />
          {user ? (
            <div className="flex items-center gap-4">

              {/* Avatar */}

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold uppercase shadow">

                  {user.username.charAt(0)}

                </div>

                <div>

                  <h4
                    className={`font-semibold ${isScrolled
                        ? "text-black"
                        : "text-white"
                      }`}
                  >
                    {user.username}
                  </h4>

                  <p
                    className={`text-xs ${isScrolled
                        ? "text-gray-500"
                        : "text-gray-200"
                      }`}
                  >
                    {user.role}
                  </p>

                </div>

              </div>

              {/* Dashboard */}

              {user.role === "admin" && (
                <Link to="/admin">
                  <button
                    className={`px-5 py-2 rounded-full transition ${isScrolled
                        ? "bg-black text-white hover:bg-gray-800"
                        : "bg-white text-black hover:bg-gray-200"
                      }`}
                  >
                    Dashboard
                  </button>
                </Link>
              )}

              {/* Logout */}

              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full transition"
              >
                Logout
              </button>

            </div>
          ) : (
            <Link to="/login">
              <button
                className={`px-8 py-2 rounded-full transition ${isScrolled
                    ? "bg-black text-white hover:bg-gray-800"
                    : "bg-white text-black hover:bg-gray-200"
                  }`}
              >
                Login
              </button>
            </Link>
          )}

        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setIsMenuOpen(true)}
          className="md:hidden"
        >
          <img
            src={assets.menuIcon}
            alt="menu"
            className={`h-5 ${isScrolled && "invert"
              }`}
          />
        </button>

      </div>

      {/* Mobile Menu */}

      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white flex flex-col items-center justify-center gap-7 transition-all duration-500 md:hidden ${isMenuOpen
            ? "translate-x-0"
            : "-translate-x-full"
          }`}
      >

        {/* Close */}

        <button
          className="absolute top-5 right-5"
          onClick={() => setIsMenuOpen(false)}
        >
          <img
            src={assets.closeIcon}
            alt="close"
            className="h-6"
          />
        </button>

        {/* User */}

        {user && (
          <div className="flex flex-col items-center gap-3">

            <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold uppercase">

              {user.username.charAt(0)}

            </div>

            <h2 className="font-bold text-xl">
              {user.username}
            </h2>

            <p className="text-gray-500">
              {user.role}
            </p>

          </div>
        )}

        {/* Navigation */}
        {navLinks.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              `text-xl transition ${isActive
                ? "text-blue-600 font-semibold"
                : "text-gray-700 hover:text-blue-600"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}

        {/* My Bookings */}

        {user && (
          <Link
            to="/my-bookings"
            onClick={() => setIsMenuOpen(false)}
          >
            <button className="border border-gray-400 px-6 py-2 rounded-full hover:bg-gray-100 transition">
              My Bookings
            </button>
          </Link>
        )}

        {/* Dashboard */}

        {user?.role === "admin" && (
          <Link
            to="/admin"
            onClick={() => setIsMenuOpen(false)}
          >
            <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
              Dashboard
            </button>
          </Link>
        )}

        {/* Login / Logout */}

        {user ? (
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full transition"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            onClick={() => setIsMenuOpen(false)}
          >
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full transition">
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;