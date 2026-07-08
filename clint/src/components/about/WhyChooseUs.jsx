import {
  FaHotel,
  FaShieldAlt,
  FaHeadset,
  FaMoneyBillWave,
} from "react-icons/fa";

const data = [
  {
    icon: <FaHotel />,
    title: "Luxury Hotels",
    desc: "Explore hand-picked luxury hotels and resorts across the world.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Booking",
    desc: "Your payment and booking information are protected with top security.",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    desc: "Friendly customer support whenever you need assistance.",
  },
  {
    icon: <FaMoneyBillWave />,
    title: "Best Price",
    desc: "We guarantee competitive prices with exclusive discounts.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="uppercase tracking-[5px] text-blue-600 font-semibold">
            Why Choose Us
          </span>

          <h2 className="text-5xl font-bold mt-5">
            Experience The Difference
          </h2>

          <p className="text-gray-500 mt-5 max-w-3xl mx-auto">
            We make your travel experience memorable with premium hotels,
            secure booking, excellent customer support and unbeatable prices.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {data.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-3 transition duration-300"
            >

              <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-3xl">

                {item.icon}

              </div>

              <h3 className="text-2xl font-bold mt-6">

                {item.title}

              </h3>

              <p className="text-gray-500 mt-4 leading-7">

                {item.desc}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;