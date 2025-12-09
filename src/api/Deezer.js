import axios from "axios";

const BASE_URL = "https://deezerdevs-deezer.p.rapidapi.com";

const options = {
  headers: {
    "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
    "X-RapidAPI-Host": "deezerdevs-deezer.p.rapidapi.com",
  },
};

export const searchSongs = async (query) => {
  try {
    const res = await axios.get(`${BASE_URL}/search?q=${query}`, options);
    return res.data.data;
  } catch (err) {
    console.error(err);
    return [];
  }
};
