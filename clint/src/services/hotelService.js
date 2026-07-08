import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api",
});

export const getAllHotels = async () => {
  const response = await API.get("/hotels");
  return response.data;
};

export const getHotelById = async (id) => {
  const response = await API.get(`/hotels/${id}`);
  return response.data;
};