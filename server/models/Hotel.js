import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    pricePerNight: {
      type: Number,
      required: true,
    },

    rating: {
      type: Number,
      default: 0,
    },
    image: {
      type: String,
      required: true,
    },

    badge: {
      type: String,
      enum: ["Best Seller", "New", ""],
      default: "",
    },

    description: {
      type: String,
      default: "",
    },
    
    galleryImages: {
      type: [String],
      default: [],
    },

    amenities: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

const Hotel = mongoose.model("Hotel", hotelSchema);

export default Hotel;
