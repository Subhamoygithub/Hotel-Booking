import {
  FaCheckCircle,
  FaHotel,
  FaShieldAlt,
  FaStar,
} from "react-icons/fa";

const features = [
  "Luxury Hotels",
  "Secure Booking",
  "24/7 Customer Support",
  "Best Price Guarantee",
];

const WhoWeAre = () => {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Image */}

        <div className="relative">

          <img
            src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1974&auto=format&fit=crop"
            alt=""
            className="rounded-3xl shadow-2xl"
          />

          <div className="absolute -bottom-8 -right-8 bg-blue-600 text-white p-8 rounded-3xl shadow-xl">

            <h2 className="text-5xl font-bold">
              10+
            </h2>

            <p className="mt-2">
              Years Of Experience
            </p>

          </div>

        </div>

        {/* Right */}

        <div>

          <span className="text-blue-600 uppercase tracking-[5px] font-semibold">
            Who We Are
          </span>

          <h2 className="text-5xl font-bold text-gray-900 mt-5 leading-tight">
            Your Trusted Partner
            <br />
            For Perfect Hotel Stays
          </h2>

          <p className="mt-8 text-gray-600 leading-8">
            StayEase is a premium hotel booking platform created to
            make travel simple, secure, and unforgettable.
            We partner with top-rated hotels across the globe,
            helping travelers discover exceptional accommodations
            at the best prices.
          </p>

          <div className="grid sm:grid-cols-2 gap-5 mt-10">

            {features.map((item, index) => (

              <div
                key={index}
                className="flex items-center gap-3"
              >

                <FaCheckCircle className="text-blue-600 text-xl" />

                <span className="font-medium text-gray-700">
                  {item}
                </span>

              </div>

            ))}

          </div>

          <div className="grid grid-cols-3 gap-6 mt-12">

            <div className="text-center p-5 rounded-2xl bg-gray-100">

              <FaHotel className="mx-auto text-3xl text-blue-600" />

              <h3 className="text-3xl font-bold mt-3">
                500+
              </h3>

              <p className="text-gray-500">
                Hotels
              </p>

            </div>

            <div className="text-center p-5 rounded-2xl bg-gray-100">

              <FaStar className="mx-auto text-3xl text-yellow-500" />

              <h3 className="text-3xl font-bold mt-3">
                4.9
              </h3>

              <p className="text-gray-500">
                Rating
              </p>

            </div>

            <div className="text-center p-5 rounded-2xl bg-gray-100">

              <FaShieldAlt className="mx-auto text-3xl text-green-600" />

              <h3 className="text-3xl font-bold mt-3">
                100%
              </h3>

              <p className="text-gray-500">
                Secure
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default WhoWeAre;