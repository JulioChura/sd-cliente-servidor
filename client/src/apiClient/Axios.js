import axios from "axios";


const instance = axios.create({
  baseURL: process.env.API_URL || process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// Interceptor para token JWT
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

instance.interceptors.response.use(
  // Automatically unpack the successful response
  response => response.data,
  // Automatically log a failed response and then pass it along
  error => {
    console.error(error);
    return Promise.reject(error);
  }
);

export default instance;
