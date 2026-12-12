import api from "../api/api";

export const getAllMedicalFields = () =>
    api.get("/medical-fields/all");

export const createMedicalField = (data) =>
    api.post("/medical-fields/save", data);

export const updateMedicalField = (id, data) =>
    api.put(`/medical-fields/update/${id}`, data);

export const deleteMedicalField = (id) =>
    api.delete(`/medical-fields/delete/${id}`);