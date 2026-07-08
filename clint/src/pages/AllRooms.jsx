import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import RoomCard from "../components/RoomCard";
import RoomFilters from "../components/RoomFilters";
import { getAllHotels } from "../services/hotelService";


const AllRooms = () => {
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const [hotels, setHotels] = useState([]);

  const [searchParams] = useSearchParams();
  const destination = searchParams.get("destination");

  const fetchHotels = async () => {
    try {
      const data = await getAllHotels();
      setHotels(data.hotels);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  // Filtering
  let filteredRooms = [...hotels];

  // Destination Search
  if (destination) {
    filteredRooms = filteredRooms.filter((hotel) =>
      hotel.city
        ?.toLowerCase()
        .includes(destination.toLowerCase())
    );
  }

  // Room Type Filter
  if (selectedTypes.length > 0) {
    filteredRooms = filteredRooms.filter((hotel) =>
      selectedTypes.includes(hotel.roomType)
    );
  }

  // Sorting
  if (sortBy === "low") {
    filteredRooms.sort(
      (a, b) => a.pricePerNight - b.pricePerNight
    );
  }

  if (sortBy === "high") {
    filteredRooms.sort(
      (a, b) => b.pricePerNight - a.pricePerNight
    );
  }

  return (
    <>
      {/* Hero */}
      <section
        className="relative h-[60vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-white text-center px-5">
          <h1 className="text-5xl lg:text-7xl font-bold">
            Luxury Hotels
          </h1>

          <p className="mt-5 text-lg max-w-2xl">
            Discover premium hotels and luxury rooms with
            world-class hospitality.
          </p>

          <div className="mt-6 flex gap-2">
            <span>Home</span>
            <span>/</span>
            <span className="font-semibold text-blue-300">
              Hotels
            </span>
          </div>
        </div>
      </section>

      {/* Rooms */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <h2 className="text-4xl font-serif mb-2">
          Hotel Rooms
        </h2>

        {destination && (
          <p className="text-blue-600 font-semibold mb-4">
            Search Result for: {destination}
          </p>
        )}

        <p className="text-gray-500 mb-8">
          Take advantage of our limited-time offers and
          special packages.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
          <RoomCard hotels={filteredRooms} />

          <RoomFilters
            selectedTypes={selectedTypes}
            setSelectedTypes={setSelectedTypes}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>
      </div>
    </>
  );
};

export default AllRooms;