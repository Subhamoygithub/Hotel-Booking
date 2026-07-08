import Hotel from "../models/Hotel.js";
import cloudinary from "../configs/cloudinary.js";
import fs from "fs";

// create hotel

export const createhotel = async (req, res) => {
  try {
    const {
      name,
      city,
      address,
      pricePerNight,
      badge,
      description,
      amenities,
    } = req.body;

    if (!req.files || !req.files.image) {
      return res.status(400).json({
        success: false,
        message: "Main hotel image is required",
      });
    }

    // Main Image Upload
    const mainImage = req.files.image[0];

    const mainImageUpload = await cloudinary.uploader.upload(mainImage.path, {
      folder: "uploads",
    });

    fs.unlinkSync(mainImage.path);

    // Gallery Images Upload
    const galleryImages = [];

    if (req.files.galleryImages) {
      for (const file of req.files.galleryImages) {
        const result = await cloudinary.uploader.upload(file.path, {
          folder: "uploads",
        });

        galleryImages.push(result.secure_url);

        fs.unlinkSync(file.path);
      }
    }

    // Amenities String -> Array
    let amenitiesArray = [];

    if (amenities) {
      amenitiesArray = Array.isArray(amenities)
        ? amenities
        : amenities.split(",").map((item) => item.trim());
    }
    const hotel = await Hotel.create({
      owner: req.user.id,
      name,
      city,
      address,
      pricePerNight,
      image: mainImageUpload.secure_url,
      galleryImages,
      amenities: amenitiesArray,
      badge,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Hotel Created Successfully",
      hotel,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// get-all-hotels

export const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Hotels fetched successfully",
      hotels,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// get by id

export const getHotelbyId = async (req, res) => {
  try {
    const { id } = req.params;
    const hotel = await Hotel.findById(id).populate(
      "owner",
      "username email image role",
    );

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Hotel fetched successfully",
      hotel,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// update hotel
export const updateHotel = async (req, res) => {
  try {
    const { id } = req.params;

    const editHotel = await Hotel.findById(id);

    if (!editHotel) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found",
      });
    }

    // Permission check
    if (
      req.user.role !== "admin" &&
      editHotel.owner.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }
    const { name, city, address, pricePerNight, image, badge, description } =
      req.body;

    if (name !== undefined) editHotel.name = name;
    if (city !== undefined) editHotel.city = city;
    if (address !== undefined) editHotel.address = address;
    if (pricePerNight !== undefined) editHotel.pricePerNight = pricePerNight;
    if (image !== undefined) editHotel.image = image;
    if (badge !== undefined) editHotel.badge = badge;
    if (description !== undefined) editHotel.description = description;

    // Save
    await editHotel.save();

    res.status(200).json({
      success: true,
      message: "Hotel updated successfully",
      editHotel,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//  delete hotel

export const deleteHotel = async (req, res) => {
  try {
    const { id } = req.params;

    // Hotel find
    const hotel = await Hotel.findById(id);

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found",
      });
    }

    // Permission Check
    if (req.user.role !== "admin" && hotel.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    // Delete Hotel
    await Hotel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Hotel deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
