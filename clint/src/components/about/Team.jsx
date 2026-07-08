import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const team = [
  {
    name: "John Smith",
    role: "Founder & CEO",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Emily Watson",
    role: "Hotel Manager",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Michael Lee",
    role: "Marketing Head",
    image:
      "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Sophia Brown",
    role: "Customer Support",
    image:
      "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const Team = () => {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="uppercase tracking-[5px] text-blue-600 font-semibold">
            Our Team
          </span>

          <h2 className="text-5xl font-bold mt-5">

            Meet Our Experts

          </h2>

          <p className="text-gray-500 mt-4">

            Passionate people dedicated to making every journey memorable.

          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {team.map((member, index) => (

            <div
              key={index}
              className="bg-gray-50 rounded-3xl overflow-hidden shadow-lg hover:-translate-y-3 transition duration-300"
            >

              <img
                src={member.image}
                alt={member.name}
                className="w-full h-80 object-cover"
              />

              <div className="p-6 text-center">

                <h3 className="text-2xl font-bold">
                  {member.name}
                </h3>

                <p className="text-blue-600 mt-2">
                  {member.role}
                </p>

                <div className="flex justify-center gap-4 mt-6">

                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:scale-110 transition cursor-pointer">
                    <FaFacebookF />
                  </div>

                  <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center hover:scale-110 transition cursor-pointer">
                    <FaTwitter />
                  </div>

                  <div className="w-10 h-10 rounded-full bg-blue-800 text-white flex items-center justify-center hover:scale-110 transition cursor-pointer">
                    <FaLinkedinIn />
                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Team;