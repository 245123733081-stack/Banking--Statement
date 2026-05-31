import axios from "axios";
const api=axios.create(
    {
        baseURL:import.meta=axios.env.VITE_API_URL
    }
);
export default api
