import api from "../api/api";

export const getAllConsultationRooms = () =>
    api.get("/consultation-rooms/all");

export const createConsultationRoom = (data) =>
    api.post("/consultation-rooms/save", data);

export const updateConsultationRoom = (id, data) =>
    api.put(`/consultation-rooms/update/${id}`, data);

export const deleteConsultationRoom = (id) =>
    api.delete(`/consultation-rooms/delete/${id}`);

export const getFreeConsultationRooms = () =>
    api.get("/consultation-rooms/free");

