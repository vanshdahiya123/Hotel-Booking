import axios from "axios";

const BASE_URL = "https://demohotelsapi.pythonanywhere.com";

export const getHotels = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/hotels/`);
    console.log("API Response:", response.data);
    return response.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getHotelById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/hotels/${id}/`);
    console.log("Hotel Details:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching hotel:", error);
    return null;
  }
};