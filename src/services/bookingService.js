import api from "../api/api";

export const getAllBookings = () =>
    api.get("/bookings/all");

export const getBookingsByStatus = (status) =>
    api.get("/bookings/by-status", {
        params: { status }
    });

export const saveBooking = (booking) =>
    api.post("/bookings/save", booking);

export const updateBookingStatus = (id, status) =>
    api.patch(`/bookings/${id}/status`, null, {
        params: { status },
    });

export const deleteBooking = (id) =>
    api.delete(`/bookings/delete/${id}`);

export const getBookingById = (id) =>
    api.get(`/bookings/${id}`);