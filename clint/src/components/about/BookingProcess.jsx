import {
  FaSearch,
  FaBed,
  FaCreditCard,
  FaSmile,
} from "react-icons/fa";

const process = [
  {
    icon: <FaSearch />,
    title: "Search Hotels",
    desc: "Browse hundreds of premium hotels and find your perfect stay.",
  },
  {
    icon: <FaBed />,
    title: "Choose Room",
    desc: "Compare rooms, amenities, ratings and choose what suits you.",
  },
  {
    icon: <FaCreditCard />,
    title: "Secure Booking",
    desc: "Book safely using our encrypted payment system.",
  },
  {
    icon: <FaSmile />,
    title: "Enjoy Your Stay",
    desc: "Relax and enjoy an unforgettable travel experience.",
  },
];

const BookingProcess = () => {
  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="uppercase tracking-[5px] text-blue-600 font-semibold">
            Booking Process
          </span>

          <h2 className="text-5xl font-bold mt-5">
            Book Your Dream Stay
          </h2>

          <p className="text-gray-500 mt-4">
            Booking your hotel has never been easier.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {process.map((item, index) => (

            <div
              key={index}
              className="relative bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-3 transition duration-300"
            >

              <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-4xl">

                {item.icon}

              </div>

              <h3 className="text-2xl font-bold mt-6">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-4 leading-7">
                {item.desc}
              </p>

              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">

                {index + 1}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default BookingProcess;