
import axios from "axios";

// Common Axios configuration for all API requests
const api = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true, //JWT is now stored in an HttpOnly cookie instead of localStorage.
});

export default api;
