import axios from "axios";

const API_URL = "http://localhost:8080/api/properties";

export const propertyApi = {
  list: () => axios.get(API_URL),
  get: (id) => axios.get(`${API_URL}/${id}`),
  create: (data) => axios.post(API_URL, data),
  update: (id, data) => axios.put(`${API_URL}/${id}`, data),
  remove: (id) => axios.delete(`${API_URL}/${id}`),
};
