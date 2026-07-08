import { Link } from "react-router-dom";

const HeroAbout = () => {
  return (
    <section
      className="relative h-[90vh] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1974&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl px-6">

        <span className="uppercase tracking-[8px] text-blue-300 text-sm">
          Welcome To StayEase
        </span>

        <h1 className="text-5xl md:text-7xl font-bold mt-6 leading-tight">
          Luxury Stays,
          <br />
          Exceptional Experiences
        </h1>

        <p className="mt-8 text-lg text-gray-200 leading-8">
          We connect travelers with the world's finest hotels,
          delivering unforgettable experiences through seamless,
          secure, and affordable booking.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <Link
            to="/hotels"
            className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-full font-semibold"
          >
            Explore Rooms
          </Link>

          {/* <Link
            to="/contact"
            className="border border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-full font-semibold"
          >
            Contact Us
          </Link> */}

        </div>

      </div>
    </section>
  );
};

export default HeroAbout;