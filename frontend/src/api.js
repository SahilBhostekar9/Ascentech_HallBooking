import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/bookings/';

export const getBookings = () => axios.get(API_URL);
export const createBooking = (data) => axios.post(API_URL, data);
export const deleteBooking = (id) => axios.delete(`${API_URL}${id}/`);
export const updateBooking = (id, data) => axios.put(`${API_URL}${id}/`, data);
export const getBooking = (id) => axios.get(`${API_URL}${id}/`);