import api from "../api/api";

export const saveConsultationNote = (bookingId, note) =>
    api.post("/consultation-notes/save", note, {
        params: { bookingId },
    });

export const getConsultationNotesByMember = (memberNumber) =>
    api.get(
        `/consultation-notes/member/${encodeURIComponent(memberNumber)}`
    );

export const deleteConsultationNote = (id) =>
    api.delete(`/consultation-notes/delete/${id}`);