
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    Stethoscope,
    UserPlus,
    Plus,
    Pencil,
    Trash2,
    X,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

import {
    getAllPractitioners,
    createPractitioner,
    updatePractitioner,
    deletePractitioner,
} from "../services/practitionerService";

import { readError } from "../api/api";

const initialForm = {
    firstName: "",
    lastName: "",
    licenseNumber: "",
};
const labelClass =
    "mb-2 block text-sm font-medium text-slate-700";

const inputClass =
    "w-full rounded-xl border border-slate-200 " +
    "bg-white px-4 py-3 text-sm text-slate-800 " +
    "outline-none transition-all " +
    "placeholder:text-slate-400 " +
    "focus:border-primary focus:ring-2 " +
    "focus:ring-primary/10 disabled:bg-slate-50";


export default function PractitionerPage() {

    const [practitioners, setPractitioners] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    async function loadPractitioners() {
        setLoading(true);
        setError("");

        try {
            const response = await getAllPractitioners();
            setPractitioners(response.data);

        } catch (error) {
            setError(readError(error));

        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadPractitioners();
    }, []);

    function handleChange(e) {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    function resetForm() {
        setForm(initialForm);
        setEditingId(null);
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setMessage("");
        setError("");

        const data = {
            firstName: form.firstName.trim(),
            lastName: form.lastName.trim(),
            licenseNumber: form.licenseNumber.trim(),
        };

        if (
            !data.firstName ||
            !data.lastName ||
            !data.licenseNumber
        ) {
            setError("Please complete all the required fields.");
            return;
        }

        setSaving(true);

        try {
            let response;

            if (editingId) {
                response = await updatePractitioner(
                    editingId,
                    data
                );
            } else {
                response = await createPractitioner(data);
            }

            setMessage(response.data);

            resetForm();
            await loadPractitioners();

        } catch (error) {
            setError(readError(error));

        } finally {
            setSaving(false);
        }
    }

    function handleEdit(practitioner) {
        setMessage("");
        setError("");

        setEditingId(practitioner.id);

        setForm({
            firstName: practitioner.firstName,
            lastName: practitioner.lastName,
            licenseNumber: practitioner.licenseNumber,
        });
    }

    function handleCancel() {
        resetForm();
        setMessage("");
        setError("");
    }
    async function handleDelete(practitioner) {

        const confirmed = window.confirm(
            `Are you sure you want to delete ${practitioner.firstName
            } ${practitioner.lastName}?`
        );

        if (!confirmed) return;

        setMessage("");
        setError("");
        setSaving(true);

        try {
            const response = await deletePractitioner(
                practitioner.id
            );

            setMessage(response.data);

            if (editingId === practitioner.id) {
                resetForm();
            }

            await loadPractitioners();

        } catch (error) {
            setError(readError(error));

        } finally {
            setSaving(false);
        }
    }


    return (
        <div className="space-y-6">

            {/* Page heading */}
            <section
                className="flex items-center justify-between
                 gap-4 rounded-2xl border
                 border-primary/20 bg-white
                 p-8 shadow-sm"
            >
                <div>
                    <h1
                        className="text-3xl font-bold
                     tracking-wide text-primary"
                    >
                        Practitioners
                    </h1>

                    <p className="mt-3 text-sm text-slate-500">
                        Register and manage healthcare practitioners
                        in DocLink.
                    </p>
                </div>

                <div
                    className="flex h-16 w-16 shrink-0
                   items-center justify-center
                   rounded-2xl bg-primary-light
                   text-primary"
                >
                    <Stethoscope size={30} />
                </div>
            </section>

            {/* Success message */}
            {message && (
                <div
                    role="status"
                    className="flex items-center gap-3
                   rounded-xl border border-green-200
                   bg-green-50 px-4 py-3
                   text-sm text-green-700"
                >
                    <CheckCircle2 size={19} />
                    {message}
                </div>
            )}

            {/* Error message */}
            {error && (
                <div
                    role="alert"
                    className="flex items-center gap-3
                   rounded-xl border border-red-200
                   bg-red-50 px-4 py-3
                   text-sm text-red-600"
                >
                    <AlertCircle size={19} />
                    {error}
                </div>
            )}

            {/* Practitioner form */}
            <section
                className="rounded-2xl border
                 border-slate-200 bg-white p-6"
            >
                <div className="mb-6 flex items-center gap-3">

                    <div
                        className="flex h-10 w-10 items-center
                     justify-center rounded-xl
                     bg-primary-light text-primary"
                    >
                        {editingId ? (
                            <Pencil size={20} />
                        ) : (
                            <UserPlus size={20} />
                        )}
                    </div>

                    <h2 className="text-lg font-semibold text-slate-800">
                        {editingId
                            ? "Edit practitioner"
                            : "Add practitioner"}
                    </h2>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="grid gap-5 md:grid-cols-3">

                        {/* First name */}
                        <div>
                            <label
                                htmlFor="firstName"
                                className={labelClass}
                            >
                                First name
                            </label>

                            <input
                                id="firstName"
                                name="firstName"
                                type="text"
                                value={form.firstName}
                                onChange={handleChange}
                                placeholder="Enter first name"
                                className={inputClass}
                                disabled={saving}
                                required
                            />
                        </div>

                        {/* Last name */}
                        <div>
                            <label
                                htmlFor="lastName"
                                className={labelClass}
                            >
                                Last name
                            </label>

                            <input
                                id="lastName"
                                name="lastName"
                                type="text"
                                value={form.lastName}
                                onChange={handleChange}
                                placeholder="Enter last name"
                                className={inputClass}
                                disabled={saving}
                                required
                            />
                        </div>

                        {/* License number */}
                        <div>
                            <label
                                htmlFor="licenseNumber"
                                className={labelClass}
                            >
                                License number
                            </label>

                            <input
                                id="licenseNumber"
                                name="licenseNumber"
                                type="text"
                                value={form.licenseNumber}
                                onChange={handleChange}
                                placeholder="Enter license number"
                                className={inputClass}
                                disabled={saving}
                                required
                            />
                        </div>

                    </div>

                    {/* Form buttons */}
                    <div
                        className="mt-6 flex flex-wrap
                     justify-end gap-3"
                    >
                        {editingId && (
                            <button
                                type="button"
                                onClick={handleCancel}
                                disabled={saving}
                                className="inline-flex items-center
                         justify-center gap-2
                         rounded-xl border
                         border-slate-200 px-5 py-3
                         text-sm font-medium
                         text-slate-600
                         hover:bg-slate-50
                         disabled:opacity-50"
                            >
                                <X size={17} />
                                Cancel
                            </button>
                        )}

                        <button
                            type="submit"
                            disabled={saving || loading}
                            className="inline-flex items-center
                       justify-center gap-2
                       rounded-xl bg-primary
                       px-5 py-3 text-sm
                       font-medium text-white
                       shadow-sm transition-colors
                       hover:bg-primary-dark
                       disabled:cursor-not-allowed
                       disabled:opacity-50"
                        >
                            {editingId ? (
                                <Pencil size={17} />
                            ) : (
                                <Plus size={18} />
                            )}

                            {saving
                                ? "Please wait..."
                                : editingId
                                    ? "Update practitioner"
                                    : "Save practitioner"}
                        </button>
                    </div>

                </form>
            </section>

            {/* Practitioners table */}
            <section
                className="overflow-hidden rounded-2xl
                 border border-slate-200 bg-white"
            >
                <div
                    className="flex items-center gap-3
                   border-b border-slate-100
                   px-6 py-5"
                >
                    <Stethoscope
                        size={21}
                        className="text-primary"
                    />

                    <h2
                        className="text-lg font-semibold
                     text-slate-800"
                    >
                        All practitioners
                    </h2>
                </div>

                {loading ? (

                    <div
                        className="p-10 text-center
                     text-sm text-slate-500"
                    >
                        Loading practitioners...
                    </div>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left text-sm">

                            <thead
                                className="border-b border-slate-100
                         bg-primary-light text-xs
                         uppercase tracking-wider
                         text-slate-500"
                            >
                                <tr>
                                    <th className="px-6 py-4">#</th>
                                    <th className="px-6 py-4">First name</th>
                                    <th className="px-6 py-4">Last name</th>
                                    <th className="px-6 py-4">License number</th>
                                    <th className="px-6 py-4">Consultation room</th>
                                    <th className="px-6 py-4">Medical fields</th>
                                    <th className="px-6 py-4 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {practitioners.length === 0 ? (

                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-6 py-12 text-center
                               text-slate-500"
                                        >
                                            No practitioners to display.
                                        </td>
                                    </tr>

                                ) : (

                                    practitioners.map((p, index) => (

                                        <tr
                                            key={p.id}
                                            className="transition-colors
                               hover:bg-slate-50"
                                        >
                                            <td className="px-6 py-4 text-slate-500">
                                                {index + 1}
                                            </td>

                                            {/* Link required by R7 */}
                                            <td className="px-6 py-4">
                                                <Link
                                                    to={`/practitioners/${p.id}`}
                                                    className="font-semibold
                                   text-primary
                                   hover:underline"
                                                >
                                                    {p.firstName}
                                                </Link>
                                            </td>

                                            <td className="px-6 py-4 text-slate-700">
                                                {p.lastName}
                                            </td>

                                            <td className="px-6 py-4 text-slate-700">
                                                {p.licenseNumber}
                                            </td>

                                            {/* Consultation room */}
                                            <td className="px-6 py-4 text-slate-700">
                                                {p.consultationRoom
                                                    ? p.consultationRoom.roomNumber
                                                    : "-"}
                                            </td>

                                            {/* Medical fields */}
                                            <td className="px-6 py-4 text-slate-700">
                                                {p.medicalFields
                                                    ?.map((field) => field.name)
                                                    .join(", ") || "-"}
                                            </td>

                                            {/* Actions */}
                                            <td className="px-6 py-4">
                                                <div
                                                    className="flex items-center
                                   justify-end gap-2"
                                                >
                                                    <button
                                                        type="button"
                                                        onClick={() => handleEdit(p)}
                                                        disabled={saving}
                                                        title="Edit practitioner"
                                                        aria-label={`Edit ${p.firstName}`}
                                                        className="rounded-lg
                                     bg-primary-light
                                     p-2.5 text-primary
                                     transition-colors
                                     hover:bg-primary/15
                                     disabled:opacity-50"
                                                    >
                                                        <Pencil size={17} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(p)}
                                                        disabled={saving}
                                                        title="Delete practitioner"
                                                        aria-label={`Delete ${p.firstName}`}
                                                        className="rounded-lg
                                     bg-red-50 p-2.5
                                     text-red-600
                                     transition-colors
                                     hover:bg-red-100
                                     disabled:opacity-50"
                                                    >
                                                        <Trash2 size={17} />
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
