import api from "../api/api";

export const getAllBookings = () =>
    api.get("/bookings/all");