import api from "../api/api";

export const saveConsultationNote = (bookingId, note) =>
    api.post("/consultation-notes/save", note, {
        params: { bookingId },
    });