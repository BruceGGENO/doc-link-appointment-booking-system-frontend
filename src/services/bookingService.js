import api from "../api/api";

export const getAllBookings = () =>
    api.get("/bookings/all");

export const getBookingsByStatus = (status) =>
    api.get("/bookings/by-status", {
        params: { status }
    });

export const saveBooking = (booking) =>
    api.post("/bookings/save", booking);