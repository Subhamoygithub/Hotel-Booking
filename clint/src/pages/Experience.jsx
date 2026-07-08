import React from "react";
import {
  FaSwimmingPool,
  FaWifi,
  FaSpa,
  FaUtensils,
  FaParking,
} from "react-icons/fa";
import { MdBedroomParent } from "react-icons/md";

const experiences = [
  {
    icon: <MdBedroomParent size={45} />,
    title: "Luxury Rooms",
    description:
      "Relax in spacious rooms designed with modern elegance and premium comfort.",
  },
  {
    icon: <FaSwimmingPool size={45} />,
    title: "Infinity Pool",
    description:
      "Enjoy breathtaking views while swimming in our luxury rooftop infinity pool.",
  },
  {
    icon: <FaUtensils size={45} />,
    title: "Fine Dining",
    description:
      "Taste world-class cuisines prepared by award-winning chefs.",
  },
  {
    icon: <FaSpa size={45} />,
    title: "Spa & Wellness",
    description:
      "Rejuvenate your body and mind with our exclusive wellness treatments.",
  },
  {
    icon: <FaWifi size={45} />,
    title: "High-Speed WiFi",
    description:
      "Stay connected with complimentary ultra-fast internet throughout the hotel.",
  },
  {
    icon: <FaParking size={45} />,
    title: "Free Parking",
    description:
      "Secure and spacious parking available for all hotel guests.",
  },
];

const Experience = () => {
  return (
    <>
      {/* Hero Banner */}

      <section
        className="relative h-[60vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">

          <p className="uppercase tracking-[6px] text-blue-300 font-semibold">
            Premium Hospitality
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold mt-5">
            Luxury Experience
          </h1>

          <p className="mt-6 text-lg lg:text-xl max-w-3xl leading-8">
            Experience world-class comfort, luxury accommodations,
            fine dining, spa treatments and unforgettable moments
            crafted especially for you.
          </p>

          {/* Breadcrumb */}

          <div className="mt-8 flex items-center gap-3 text-lg">

            <span>Home</span>

            <span>/</span>

            <span className="font-semibold text-blue-300">
              Experience
            </span>

          </div>

        </div>
      </section>

      {/* Experience Section */}

      <section className="py-20 bg-gray-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <p className="text-blue-600 font-semibold uppercase tracking-widest">
              Luxury Experience
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-3">
              Experience Our Hotel
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto mt-5">
              Discover a perfect blend of luxury, comfort,
              and unforgettable hospitality designed to make
              every stay extraordinary.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {experiences.map((item, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition duration-500 hover:-translate-y-3"
              >

                <div className="w-20 h-20 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition">

                  {item.icon}

                </div>

                <h3 className="text-2xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-500 leading-7">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>
    </>
  );
};

export default Experience;