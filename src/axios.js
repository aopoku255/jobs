import axios from "axios";

const baseUrl = axios.create({
  baseURL: "https://api.npoint.io/7e64cc332afeba990369",
  headers: {
    "Content-Type": "application/json",
  },
});

export default baseUrl;
