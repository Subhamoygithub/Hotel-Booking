import React from "react";
import { exclusiveOffers } from "../assets/assets";

const ExclusiveOffers = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold">Exclusive Offers</h2>
          <p className="text-gray-500 mt-2">
            Take advantage of our limited-time offers and special packages.
          </p>
        </div>

        <button className="text-blue-600 font-medium">
          View All Offers →
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {exclusiveOffers.map((offer) => (
          <div
            key={offer.id}
            className="relative h-56 rounded-xl overflow-hidden"
          >
            <img
              src={offer.image}
              alt={offer.title}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/50 p-5 flex flex-col justify-start text-white">
              <span className="bg-white text-black text-xs px-3 py-1 rounded-full w-fit mb-3">
                {offer.priceOff}%
              </span>

              <h3 className="text-xl font-semibold">
                {offer.title}
              </h3>

              <p className="text-sm mt-2">
                {offer.description}
              </p>

              <button className=" absolute bottom-4 left-4  text-sm font-medium ">
                View Offers →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExclusiveOffers;