import { FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "Sarah Johnson",
    location: "New York, USA",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    review:
      "Absolutely amazing experience! The booking process was quick and the hotel exceeded all expectations. Highly recommended.",
  },
  {
    name: "David Miller",
    location: "London, UK",
    image: "https://randomuser.me/api/portraits/men/42.jpg",
    review:
      "Everything was perfect from booking to check-out. Clean rooms, friendly staff and excellent customer support.",
  },
  {
    name: "Sophia Wilson",
    location: "Sydney, Australia",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
    review:
      "I've booked several hotels using StayEase. Every experience has been smooth and hassle-free.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="uppercase tracking-[5px] text-blue-600 font-semibold">
            Testimonials
          </span>

          <h2 className="text-5xl font-bold mt-4">
            What Our Guests Say
          </h2>

          <p className="text-gray-500 mt-4">
            Thousands of happy travelers trust StayEase.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {reviews.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-3 transition duration-300"
            >

              <div className="flex items-center gap-4">

                <img
                  src={item.image}
                  alt=""
                  className="w-16 h-16 rounded-full object-cover"
                />

                <div>

                  <h3 className="font-bold text-xl">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {item.location}
                  </p>

                </div>

              </div>

              <div className="flex gap-1 mt-6 text-yellow-500">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <p className="text-gray-600 leading-8 mt-6">
                "{item.review}"
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Testimonials;