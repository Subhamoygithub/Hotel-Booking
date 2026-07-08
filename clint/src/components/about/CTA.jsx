import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="rounded-[40px] overflow-hidden bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-600 p-16 text-center text-white">

          <h2 className="text-5xl font-bold">
            Ready For Your Next Adventure?
          </h2>

          <p className="mt-6 text-lg text-blue-100 max-w-3xl mx-auto leading-8">

            Discover premium hotels, luxury resorts and unforgettable
            travel experiences with StayEase.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <Link
              to="/hotels"
              className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold hover:scale-105 transition"
            >
              Book Your Stay
            </Link>

            {/* <Link
              to="/contact"
              className="border border-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-blue-700 transition"
            >
              Contact Us
            </Link> */}

          </div>

        </div>

      </div>

    </section>
  );
};

export default CTA;