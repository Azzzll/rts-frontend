import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth'; // Ваш бэкенд URL

export const authAPI = {
  // Методы аутентификации
  login: (email, password) => {
    return axios.post(`${API_URL}/login`, { email, password });
  },

  register: (email, password, name) => {
    return axios.post(`${API_URL}/register`, { email, password, name });
  },
};
