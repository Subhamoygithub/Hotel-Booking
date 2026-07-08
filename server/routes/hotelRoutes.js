import express from "express";
import { createhotel, getHotels,getHotelbyId, updateHotel,deleteHotel } from "../controllers/hotelController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import authorize from "../controllers/roleMiddleware.js";
import upload from "../middleware/upload.js";



const hotelRouter=express.Router();


hotelRouter.post(
  "/",
  authMiddleware,
  authorize("admin",),
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "galleryImages", maxCount: 5 },
  ]),
  createhotel
);
hotelRouter.get("/", getHotels);
hotelRouter.get("/:id", getHotelbyId);
hotelRouter.put("/:id",authMiddleware,authorize("admin",),updateHotel);
hotelRouter.delete(
  "/:id",
  authMiddleware,
  authorize("admin"),
  deleteHotel
);



export default hotelRouter;
