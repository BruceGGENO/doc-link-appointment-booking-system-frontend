import api from "../api/api";

export const getAllPractitioners = () =>
    api.get("/practitioners/all");

export const createPractitioner = (data) =>
    api.post("/practitioners/save", data);

export const updatePractitioner = (id, data) =>
    api.put(`/practitioners/update/${id}`, data);

export const deletePractitioner = (id) =>
    api.delete(`/practitioners/delete/${id}`);

export const getPractitionerById = (id) =>
    api.get(`/practitioners/${id}`);
