const stats = [
  {
    number: "15K+",
    title: "Happy Guests",
  },
  {
    number: "500+",
    title: "Luxury Hotels",
  },
  {
    number: "100+",
    title: "Cities",
  },
  {
    number: "10+",
    title: "Years Experience",
  },
];

const Statistics = () => {
  return (
    <section className="py-24 bg-blue-600">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {stats.map((item, index) => (

            <div
              key={index}
              className="text-center text-white"
            >

              <h2 className="text-6xl font-bold">

                {item.number}

              </h2>

              <p className="text-xl mt-4">

                {item.title}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Statistics;