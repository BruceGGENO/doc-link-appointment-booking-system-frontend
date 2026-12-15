import api from "../api/api";

export const getAllMembers = () =>
    api.get("/members/all");

export const createMember = (data) =>
    api.post("/members/save", data);

export const updateMember = (id, data) =>
    api.put(`/members/update/${id}`, data);

export const deleteMember = (id) =>
    api.delete(`/members/delete/${id}`);

export const searchMembersByLastName = (lastName) =>
    api.get("/members/by-last-name", {
        params: { lastName },
    });

export const getMembersOfPractitioner = (practitionerId) =>
    api.get(`/members/of-practitioner/${practitionerId}`);