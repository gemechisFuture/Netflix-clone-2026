import axios from "axios";

const instance = axios.create({
  baseURL: "https://themoviedb.org",
});

export default instance;
