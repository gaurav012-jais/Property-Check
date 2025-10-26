import axios from "axios";

const API = "http://localhost:5000/properties";

export const getProperties = () => axios.get(API);
export const addProperty = (data) => axios.post(API, data);
export const deleteProperty = (id) => axios.delete(`${API}/${id}`);
export const updateProperty = (id, data) => axios.put(`${API}/${id}`, data);
