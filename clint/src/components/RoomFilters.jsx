import React from "react";

const RoomFilters = ({
    selectedTypes,
    setSelectedTypes,
    sortBy,
    setSortBy

}) => {
    const roomTypes = [
        "Single Bed",
        "Double Bed",
    ];

    const handleTypeChange = (type) => {
        setSelectedTypes((prev) =>
            prev.includes(type)
                ? prev.filter((item) => item !== type)
                : [...prev, type]
        );
    };

    return (
        <div className="border rounded-xl p-5 h-fit sticky top-24">

            <div className="flex justify-between items-center mb-5">
                <h2 className="font-semibold text-lg">
                    Filters
                </h2>

                <button
                    onClick={() => setSelectedTypes([])}
                    className="text-blue-600 text-sm"
                >
                    Clear
                </button>
            </div>

            <div>
                {/* <h3 className="font-medium mb-3">
                    Room Type
                </h3> */}

                {/* <div className="space-y-3">
                    {roomTypes.map((type) => (
                        <label
                            key={type}
                            className="flex items-center gap-2"
                        >
                            <input
                                type="checkbox"
                                checked={selectedTypes.includes(type)}
                                onChange={() =>
                                    handleTypeChange(type)
                                }
                            />

                            <span>{type}</span>
                        </label>
                    ))}
                </div> */}
            </div>
            {/* sort by prize low to high and high to low */}
            <h3 className="font-medium mt-6 mb-3">
                Sort By
            </h3>

            <div className="space-y-3">
                <label className="flex items-center gap-2">
                    <input
                        type="radio"
                        name="sort"
                        value="low"
                        checked={sortBy === "low"}
                        onChange={(e) => setSortBy(e.target.value)}
                    />
                    Price Low to High
                </label>

                <label className="flex items-center gap-2">
                    <input
                        type="radio"
                        name="sort"
                        value="high"
                        checked={sortBy === "high"}
                        onChange={(e) => setSortBy(e.target.value)}
                    />
                    Price High to Low
                </label>
            </div>

        </div>
    );
};

export default RoomFilters;