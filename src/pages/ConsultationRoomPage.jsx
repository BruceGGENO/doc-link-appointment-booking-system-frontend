
import { useEffect, useState } from "react";

import {
    DoorOpen,
    Plus,
    Pencil,
    Trash2,
    X,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

import {
    getAllConsultationRooms,
    createConsultationRoom,
    updateConsultationRoom,
    deleteConsultationRoom,
    getFreeConsultationRooms,
} from "../services/consultationRoomService";

import { readError } from "../api/api";

function ConsultationRoomPage() {
    const [consultationRooms, setConsultationRooms] = useState([]);

    const [form, setForm] = useState({
        roomNumber: "",
        name: "",
    });

    const [editingId, setEditingId] = useState(null);
    const [filter, setFilter] = useState("all");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Load consultation rooms
    async function loadConsultationRooms(selectedFilter) {
        setLoading(true);
        setError("");

        try {
            let response;

            if (selectedFilter === "free") {
                response = await getFreeConsultationRooms();
            } else {
                response = await getAllConsultationRooms();
            }

            setConsultationRooms(response.data);
        } catch (error) {
            setConsultationRooms([]);
            setError(readError(error));
        } finally {
            setLoading(false);
        }
    }

    // Load all consultation rooms when the page opens
    useEffect(() => {
        loadConsultationRooms("all");
    }, []);

    // Handle input changes
    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previousForm) => ({
            ...previousForm,
            [name]: value,
        }));
    }

    // Reset the form
    function resetForm() {
        setForm({
            roomNumber: "",
            name: "",
        });

        setEditingId(null);
    }

    // Create or update a consultation room
    async function handleSubmit(event) {
        event.preventDefault();

        setMessage("");
        setError("");

        if (!form.roomNumber.trim() || !form.name.trim()) {
            setError("Room number and room name are required.");
            return;
        }

        if (!Number.isInteger(Number(form.roomNumber))) {
            setError("Room number must be a whole number.");
            return;
        }

        setSaving(true);

        try {
            const data = {
                roomNumber: Number(form.roomNumber),
                name: form.name.trim(),
            };

            let response;

            if (editingId !== null) {
                response = await updateConsultationRoom(editingId, data);
            } else {
                response = await createConsultationRoom(data);
            }

            setMessage(response.data);

            resetForm();

            await loadConsultationRooms(filter);
        } catch (error) {
            setError(readError(error));
        } finally {
            setSaving(false);
        }
    }

    // Populate the form for editing
    function handleEdit(room) {
        setEditingId(room.id);

        setForm({
            roomNumber: String(room.roomNumber),
            name: room.name,
        });

        setMessage("");
        setError("");
    }

    // Cancel editing
    function handleCancel() {
        resetForm();

        setMessage("");
        setError("");
    }

    // Delete a consultation room
    async function handleDelete(room) {
        const confirmed = window.confirm(
            `Are you sure you want to delete room ${room.roomNumber} (${room.name})?`
        );

        if (!confirmed) {
            return;
        }

        setMessage("");
        setError("");
        setSaving(true);

        try {
            const response = await deleteConsultationRoom(room.id);

            setMessage(response.data);

            if (editingId === room.id) {
                resetForm();
            }

            await loadConsultationRooms(filter);
        } catch (error) {
            setError(readError(error));
        } finally {
            setSaving(false);
        }
    }

    // Switch between all rooms and free rooms
    function handleFilter(selectedFilter) {
        setFilter(selectedFilter);
        setMessage("");

        resetForm();

        loadConsultationRooms(selectedFilter);
    }

    return (
        <div className="space-y-6">

            {/* Page heading */}
            <section
                className="flex items-center justify-between gap-4
                   rounded-2xl border border-primary-border
                   bg-white p-6 shadow-sm
                   shadow-primary/10 sm:p-8"
            >
                <div>
                    <h1
                        className="text-2xl font-bold tracking-wide
                       text-primary sm:text-3xl"
                    >
                        Consultation rooms
                    </h1>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Manage consultation rooms and view available rooms.
                    </p>
                </div>

                <div
                    className="hidden h-16 w-16 shrink-0
                     items-center justify-center rounded-2xl
                     bg-primary-light text-primary sm:flex"
                >
                    <DoorOpen size={32} strokeWidth={1.7} />
                </div>
            </section>

            {/* Success message */}
            {message && (
                <div
                    role="status"
                    className="flex items-center gap-3 rounded-xl
                     border border-green-200 bg-green-50
                     px-4 py-3 text-sm text-green-700"
                >
                    <CheckCircle2 size={19} className="shrink-0" />
                    <span>{message}</span>
                </div>
            )}

            {/* Error message */}
            {error && (
                <div
                    role="alert"
                    className="flex items-center gap-3 rounded-xl
                     border border-red-200 bg-red-50
                     px-4 py-3 text-sm text-red-700"
                >
                    <AlertCircle size={19} className="shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {/* Add and edit form */}
            <section
                className="rounded-2xl border border-slate-200
                   bg-white p-6"
            >
                <div className="flex items-center gap-3">

                    <div
                        className="flex h-9 w-9 items-center justify-center
                       rounded-lg bg-primary-light text-primary"
                    >
                        {editingId !== null ? (
                            <Pencil size={18} />
                        ) : (
                            <Plus size={20} />
                        )}
                    </div>

                    <h2 className="text-lg font-semibold text-slate-800">
                        {editingId !== null
                            ? "Edit consultation room"
                            : "Add consultation room"}
                    </h2>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mt-5 flex flex-col gap-4
                     xl:flex-row xl:items-end"
                >

                    {/* Room number */}
                    <div className="min-w-0 xl:w-1/4">

                        <label
                            htmlFor="roomNumber"
                            className="mb-2 block text-sm font-medium
                         text-slate-700"
                        >
                            Room number
                        </label>

                        <input
                            id="roomNumber"
                            name="roomNumber"
                            type="number"
                            step="1"
                            value={form.roomNumber}
                            onChange={handleChange}
                            placeholder="e.g. 205"
                            required
                            disabled={saving || loading}
                            className="w-full rounded-xl border
                         border-slate-200 bg-white
                         px-4 py-3 text-sm text-slate-800
                         outline-none transition-all
                         placeholder:text-slate-400
                         focus:border-primary
                         focus:ring-2 focus:ring-primary/10
                         disabled:bg-slate-50"
                        />

                    </div>

                    {/* Room name */}
                    <div className="min-w-0 flex-1">

                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-medium
                         text-slate-700"
                        >
                            Room name
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Enter room name"
                            required
                            disabled={saving || loading}
                            className="w-full rounded-xl border
                         border-slate-200 bg-white
                         px-4 py-3 text-sm text-slate-800
                         outline-none transition-all
                         placeholder:text-slate-400
                         focus:border-primary
                         focus:ring-2 focus:ring-primary/10
                         disabled:bg-slate-50"
                        />

                    </div>

                    {/* Form buttons */}
                    <div className="flex flex-wrap gap-2">

                        <button
                            type="submit"
                            disabled={saving || loading}
                            className="inline-flex items-center justify-center
                         gap-2 rounded-xl bg-primary
                         px-6 py-3 text-sm font-medium
                         text-white shadow-sm
                         transition-colors hover:bg-primary-dark
                         disabled:cursor-not-allowed
                         disabled:opacity-50"
                        >
                            {editingId !== null ? (
                                <Pencil size={17} />
                            ) : (
                                <Plus size={18} />
                            )}

                            {saving
                                ? "Please wait..."
                                : editingId !== null
                                    ? "Update"
                                    : "Save"}
                        </button>

                        {editingId !== null && (
                            <button
                                type="button"
                                onClick={handleCancel}
                                disabled={saving}
                                className="inline-flex items-center gap-2
                           rounded-xl border border-slate-200
                           px-5 py-3 text-sm font-medium
                           text-slate-600 transition-colors
                           hover:bg-slate-50
                           disabled:opacity-50"
                            >
                                <X size={17} />
                                Cancel
                            </button>
                        )}

                    </div>
                </form>
            </section>

            {/* Consultation rooms table */}
            <section
                className="overflow-hidden rounded-2xl
                   border border-slate-200 bg-white"
            >

                {/* Table heading and filters */}
                <div className="space-y-4 border-b border-slate-100 p-6">

                    <div className="flex items-center gap-3">
                        <DoorOpen size={21} className="text-primary" />

                        <h2 className="text-lg font-semibold text-slate-800">
                            {filter === "free"
                                ? "Free consultation rooms"
                                : "All consultation rooms"}
                        </h2>
                    </div>

                    {/* Filter buttons */}
                    <div className="flex flex-wrap gap-2">

                        <button
                            type="button"
                            onClick={() => handleFilter("all")}
                            disabled={loading || saving}
                            aria-pressed={filter === "all"}
                            className={`rounded-lg border px-4 py-2.5
                          text-sm font-medium transition-colors
                          disabled:opacity-50 ${filter === "all"
                                    ? "border-primary bg-primary text-white"
                                    : "border-primary-border bg-primary-light text-primary hover:bg-primary-border/50"
                                }`}
                        >
                            All consultation rooms
                        </button>

                        <button
                            type="button"
                            onClick={() => handleFilter("free")}
                            disabled={loading || saving}
                            aria-pressed={filter === "free"}
                            className={`rounded-lg border px-4 py-2.5
                          text-sm font-medium transition-colors
                          disabled:opacity-50 ${filter === "free"
                                    ? "border-primary bg-primary text-white"
                                    : "border-primary-border bg-primary-light text-primary hover:bg-primary-border/50"
                                }`}
                        >
                            Free consultation rooms
                        </button>

                    </div>
                </div>

                {loading ? (
                    <p className="p-6 text-sm text-slate-500">
                        Loading...
                    </p>
                ) : (
                    <div className="overflow-x-auto">

                        <table className="w-full text-left text-sm">

                            <thead
                                className="border-b border-slate-200
                           bg-primary-light/60 text-xs
                           uppercase tracking-wider
                           text-slate-500"
                            >
                                <tr>
                                    <th className="w-16 px-6 py-4">#</th>

                                    <th className="px-6 py-4">
                                        Room number
                                    </th>

                                    <th className="px-6 py-4">
                                        Room name
                                    </th>

                                    <th className="px-6 py-4 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {consultationRooms.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-6 py-10 text-center
                                 text-slate-500"
                                        >
                                            {error
                                                ? "Unable to load consultation rooms."
                                                : filter === "free"
                                                    ? "No free consultation rooms available."
                                                    : "No consultation rooms to display."}
                                        </td>
                                    </tr>
                                ) : (
                                    consultationRooms.map((room, index) => (
                                        <tr
                                            key={room.id}
                                            className={`transition-colors ${editingId === room.id
                                                    ? "bg-primary-light"
                                                    : "hover:bg-slate-50"
                                                }`}
                                        >

                                            <td className="px-6 py-4 text-slate-500">
                                                {index + 1}
                                            </td>

                                            <td className="px-6 py-4 font-semibold text-slate-700">
                                                {room.roomNumber}
                                            </td>

                                            <td className="px-6 py-4 font-medium text-slate-700">
                                                {room.name}
                                            </td>

                                            <td className="px-6 py-4">

                                                <div className="flex justify-end gap-2">

                                                    {/* Edit button */}
                                                    <button
                                                        type="button"
                                                        onClick={() => handleEdit(room)}
                                                        disabled={saving}
                                                        className="inline-flex items-center
                                       gap-2 rounded-lg border
                                       border-primary-border
                                       bg-primary-light
                                       px-3 py-2 text-xs
                                       font-medium text-primary
                                       transition-colors
                                       hover:bg-primary-border/50
                                       disabled:opacity-50"
                                                    >
                                                        <Pencil size={14} />
                                                        Edit
                                                    </button>

                                                    {/* Delete button */}
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(room)}
                                                        disabled={saving}
                                                        className="inline-flex items-center
                                       gap-2 rounded-lg border
                                       border-red-200 bg-red-50
                                       px-3 py-2 text-xs
                                       font-medium text-red-600
                                       transition-colors
                                       hover:bg-red-100
                                       disabled:opacity-50"
                                                    >
                                                        <Trash2 size={14} />
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>
                                        </tr>
                                    ))
                                )}

                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}

export default ConsultationRoomPage;
