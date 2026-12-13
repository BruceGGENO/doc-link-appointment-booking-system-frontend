import { useEffect, useState } from "react";

import { HeartPulse, Plus, Pencil, Trash2, X, CheckCircle2, AlertCircle, } from "lucide-react";

import { getAllMedicalFields, createMedicalField, updateMedicalField, deleteMedicalField } from "../services/medicalFieldService";

import { readError } from "../api/api";

function MedicalFieldPage() {
    const [medicalFields, setMedicalFields] = useState([]);
    const [name, setName] = useState("");
    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    async function loadMedicalFields() {
        setLoading(true);
        setError("");

        try {
            const response = await getAllMedicalFields();
            setMedicalFields(response.data);
        } catch (error) {
            setError(readError(error));
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadMedicalFields();
    }, []);

    function resetForm() {
        setName("");
        setEditingId(null);
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setMessage("");
        setError("");

        if (!name.trim()) {
            setError("Medical field name is required.");
            return;
        }

        setSaving(true);

        try {
            const data = {
                name: name.trim(),
            };

            let response;

            if (editingId !== null) {
                response = await updateMedicalField(editingId, data);
            } else {
                response = await createMedicalField(data);
            }

            setMessage(response.data);

            resetForm();

            await loadMedicalFields();
        } catch (error) {
            setError(readError(error));
        } finally {
            setSaving(false);
        }
    }

    function handleEdit(field) {
        setEditingId(field.id);
        setName(field.name);

        setMessage("");
        setError("");
    }

    function handleCancel() {
        resetForm();

        setMessage("");
        setError("");
    }

    async function handleDelete(field) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${field.name}"?`
        );

        if (!confirmed) {
            return;
        }

        setMessage("");
        setError("");
        setSaving(true);

        try {
            const response = await deleteMedicalField(field.id);

            setMessage(response.data);

            if (editingId === field.id) {
                resetForm();
            }

            await loadMedicalFields();
        } catch (error) {
            setError(readError(error));
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="space-y-6">

            <section
                className="flex items-center justify-between gap-4
                   rounded-2xl 
                   bg-white p-6 shadow-sm
                   shadow-primary sm:p-8"
            >
                <div>
                    <h1
                        className="text-2xl font-bold tracking-wide
                       text-primary sm:text-3xl"
                    >
                        Medical fields
                    </h1>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Manage medical specialties available in DocLink.
                    </p>
                </div>

                <div
                    className="hidden h-16 w-16 shrink-0
                     items-center justify-center rounded-2xl
                     text-primary sm:flex"
                >
                    <HeartPulse size={32} strokeWidth={1.7} />
                </div>
            </section>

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
                            ? "Edit medical field"
                            : "Add medical field"}
                    </h2>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mt-5 flex flex-col gap-4
                     sm:flex-row sm:items-end"
                >
                    <div className="min-w-0 flex-1">
                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-medium
                         text-slate-700"
                        >
                            Medical field name
                        </label>

                        <input
                            id="name"
                            type="text"
                            name="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter medical field name"
                            required
                            disabled={saving}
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

                    <div className="flex flex-wrap gap-2">

                        <button
                            type="submit"
                            disabled={saving}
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

            <section
                className="overflow-hidden rounded-2xl
                   border border-slate-200 bg-white"
            >
                <div
                    className="flex items-center gap-3
                     border-b border-slate-100 px-6 py-5"
                >
                    <HeartPulse size={21} className="text-primary" />

                    <h2 className="text-lg font-semibold text-slate-800">
                        All medical fields
                    </h2>
                </div>

                {loading ? (
                    <p className="p-6 text-sm text-slate-500">
                        Loading...
                    </p>
                ) : (
                    <div className="overflow-x-auto">

                        <table className="w-full text-left text-sm">

                            {/* Table headings */}
                            <thead
                                className="border-b border-slate-200
                           bg-primary-light/60 text-md
                           uppercase tracking-wider
                           text-slate-500"
                            >
                                <tr>
                                    <th className="w-16 px-6 py-4">#</th>

                                    <th className="px-6 py-4">
                                        Medical field name
                                    </th>

                                    <th className="px-6 py-4 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {medicalFields.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={3}
                                            className="px-6 py-10 text-center
                                 text-slate-500"
                                        >
                                            No medical fields to display.
                                        </td>
                                    </tr>
                                ) : (
                                    medicalFields.map((field, index) => (
                                        <tr
                                            key={field.id}
                                            className={`transition-colors ${editingId === field.id
                                                ? "bg-primary-light"
                                                : "hover:bg-slate-50"
                                                }`}
                                        >
                                            <td className="px-6 py-4 text-slate-500 text-lg">
                                                {index + 1}
                                            </td>

                                            <td
                                                className="px-6 py-4 font-medium
                                   text-slate-700 text-lg"
                                            >
                                                {field.name}
                                            </td>

                                            <td className="px-6 py-4 text-lg">
                                                <div className="flex justify-end gap-2">

                                                    {/* Edit button */}
                                                    <button
                                                        type="button"
                                                        onClick={() => handleEdit(field)}
                                                        disabled={saving}
                                                        className="inline-flex items-center
                                       gap-2 rounded-lg border
                                       border-primary-border
                                       bg-primary-light
                                       px-3 py-2
                                       font-medium text-primary
                                       transition-colors
                                       hover:bg-primary-border/50
                                       disabled:opacity-50  text-md"
                                                    >
                                                        <Pencil size={14} />
                                                        Edit
                                                    </button>

                                                    {/* Delete button */}
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(field)}
                                                        disabled={saving}
                                                        className="inline-flex items-center
                                       gap-2 rounded-lg border
                                       border-red-200 bg-red-50
                                       px-3 py-2 text-md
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

export default MedicalFieldPage;
