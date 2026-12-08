// Import Axios to make API requests.
import axios from "axios";

// Create an Axios instance for our product API.
const api = axios.create({
  baseURL: "https://fakestoreapi.com",
});

// Create a function to fetch all products.
export const getAllProducts = () => {

  // Send a GET request to the products endpoint.
  return api.get("/products");

};