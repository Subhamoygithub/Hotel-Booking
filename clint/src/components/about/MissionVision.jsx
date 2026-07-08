import {
  FaBullseye,
  FaGlobe,
  FaHeart,
} from "react-icons/fa";

const MissionVision = () => {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="uppercase tracking-[5px] text-blue-600 font-semibold">
            Our Purpose
          </span>

          <h2 className="text-5xl font-bold mt-5">

            Mission • Vision • Values

          </h2>

        </div>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Mission */}

          <div className="bg-gradient-to-br from-blue-50 to-white rounded-3xl shadow-lg p-10">

            <FaBullseye className="text-5xl text-blue-600" />

            <h2 className="text-3xl font-bold mt-6">

              Mission

            </h2>

            <p className="text-gray-600 mt-5 leading-8">

              Our mission is to simplify hotel booking while offering
              travelers secure reservations, affordable luxury,
              and unforgettable hospitality experiences.

            </p>

          </div>

          {/* Vision */}

          <div className="bg-gradient-to-br from-purple-50 to-white rounded-3xl shadow-lg p-10">

            <FaGlobe className="text-5xl text-purple-600" />

            <h2 className="text-3xl font-bold mt-6">

              Vision

            </h2>

            <p className="text-gray-600 mt-5 leading-8">

              To become the world's most trusted online hotel booking
              platform by connecting millions of travelers with
              exceptional accommodations.

            </p>

          </div>

          {/* Values */}

          <div className="bg-gradient-to-br from-pink-50 to-white rounded-3xl shadow-lg p-10">

            <FaHeart className="text-5xl text-pink-500" />

            <h2 className="text-3xl font-bold mt-6">

              Our Values

            </h2>

            <ul className="space-y-3 mt-6 text-gray-600">

              <li>✔ Customer First</li>

              <li>✔ Transparency</li>

              <li>✔ Trust & Integrity</li>

              <li>✔ Innovation</li>

              <li>✔ Quality Service</li>

            </ul>

          </div>

        </div>

      </div>

    </section>
  );
};

export default MissionVision;