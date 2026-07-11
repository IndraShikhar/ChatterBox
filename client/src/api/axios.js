import axios from "axios";
import Cookies from "js-cookie";

const API = process.env.NEXT_PUBLIC_API_URL;
console.log(API);



const axiosInstance = axios.create({
    baseURL: API,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = Cookies.get("token");
        console.log('token', token)
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) => {
        if (response.data?.token) {
            Cookies.set("token", response.data.token);
            localStorage.setItem("token", response.data.token);
        }
        return response
    },
    (error) => {
        // if (error.response.status === 401 || error.response.status === 403) {
        //     Cookies.remove("token");
        // }
        return Promise.reject(error);
    }
);

export default axiosInstance;