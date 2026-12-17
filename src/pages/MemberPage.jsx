
import { useEffect, useState } from "react";
import { Link } from "react-router"

import {
    Users,
    UserPlus,
    Plus,
    Pencil,
    Trash2,
    X,
    CheckCircle2,
    AlertCircle,
    Search,
    History
} from "lucide-react";

import {
    getAllMembers,
    createMember,
    updateMember,
    deleteMember,
    searchMembersByLastName,
} from "../services/memberService";

import { readError } from "../api/api";

const initialForm = {
    firstName: "",
    lastName: "",
    memberNumber: "",
    phone: "",
    email: "",
};

function MemberPage() {
    const [members, setMembers] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [searchTerm, setSearchTerm] = useState("");
    const [activeSearch, setActiveSearch] = useState("");

    async function loadMembers(lastName = "") {
        setLoading(true);
        setError("");

        try {
            const response = lastName
                ? await searchMembersByLastName(lastName)
                : await getAllMembers();

            setMembers(response.data);
            setActiveSearch(lastName);

        } catch (error) {
            setError(readError(error));

        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadMembers();
    }, []);

    function handleChange(e) {
        setForm((previousForm) => ({
            ...previousForm,
            [e.target.name]: e.target.value,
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
            memberNumber: form.memberNumber.trim(),
            phone: form.phone.trim(),
            email: form.email.trim(),
        };

        if (Object.values(data).some((value) => !value)) {
            setError("All fields are required.");
            return;
        }

        setSaving(true);

        try {
            let response;

            if (editingId !== null) {
                response = await updateMember(editingId, data);
            } else {
                response = await createMember(data);
            }

            setMessage(response.data);

            resetForm();

            await loadMembers(activeSearch);
        } catch (error) {
            setError(readError(error));
        } finally {
            setSaving(false);
        }
    }

    function handleEdit(member) {
        setEditingId(member.id);

        setForm({
            firstName: member.firstName,
            lastName: member.lastName,
            memberNumber: member.memberNumber,
            phone: member.phone,
            email: member.email,
        });

        setMessage("");
        setError("");
    }

    function handleCancel() {
        resetForm();

        setMessage("");
        setError("");
    }

    async function handleDelete(member) {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${member.firstName} ${member.lastName}?`
        );

        if (!confirmed) {
            return;
        }

        setMessage("");
        setError("");
        setSaving(true);

        try {
            const response = await deleteMember(member.id);

            setMessage(response.data);

            if (editingId === member.id) {
                resetForm();
            }

            await loadMembers(activeSearch);
        } catch (error) {
            setError(readError(error));
        } finally {
            setSaving(false);
        }
    }

    async function handleSearch(e) {
        e.preventDefault();

        setMessage("");

        const lastName = searchTerm.trim();

        if (!lastName) {
            setError("Please enter a last name to search.");
            return;
        }

        await loadMembers(lastName);
    }

    async function handleClearSearch() {
        setSearchTerm("");
        setMessage("");
        setError("");

        await loadMembers();
    }

    const inputClass =
        "w-full rounded-xl border border-slate-200 " +
        "bg-white px-4 py-3 text-sm text-slate-800 " +
        "outline-none transition-all " +
        "placeholder:text-slate-400 " +
        "focus:border-primary focus:ring-2 " +
        "focus:ring-primary/10 disabled:bg-slate-50";

    const labelClass =
        "mb-2 block text-sm font-medium text-slate-700";

    return (
        <div className="space-y-6">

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
                        Members
                    </h1>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Register and manage member information in DocLink.
                    </p>
                </div>

                <div
                    className="hidden h-16 w-16 shrink-0
                     items-center justify-center rounded-2xl
                     bg-primary-light text-primary sm:flex"
                >
                    <Users size={32} strokeWidth={1.7} />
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
                            <UserPlus size={20} />
                        )}
                    </div>

                    <h2 className="text-lg font-semibold text-slate-800">
                        {editingId !== null
                            ? "Edit member"
                            : "Add member"}
                    </h2>

                </div>

                <form onSubmit={handleSubmit} className="mt-5">

                    <div
                        className="grid grid-cols-1 gap-5
                       sm:grid-cols-2 xl:grid-cols-3"
                    >

                        {/* First name */}
                        <div>
                            <label htmlFor="firstName" className={labelClass}>
                                First name
                            </label>

                            <input
                                id="firstName"
                                name="firstName"
                                type="text"
                                value={form.firstName}
                                onChange={handleChange}
                                placeholder="Enter first name"
                                required
                                disabled={saving || loading}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="lastName" className={labelClass}>
                                Last name
                            </label>

                            <input
                                id="lastName"
                                name="lastName"
                                type="text"
                                value={form.lastName}
                                onChange={handleChange}
                                placeholder="Enter last name"
                                required
                                disabled={saving || loading}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="memberNumber" className={labelClass}>
                                Member number
                            </label>

                            <input
                                id="memberNumber"
                                name="memberNumber"
                                type="text"
                                value={form.memberNumber}
                                onChange={handleChange}
                                placeholder="e.g. DL-10050"
                                required
                                disabled={saving || loading}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="phone" className={labelClass}>
                                Phone number
                            </label>

                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={form.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                required
                                disabled={saving || loading}
                                className={inputClass}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label htmlFor="email" className={labelClass}>
                                Email address
                            </label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
                                required
                                disabled={saving || loading}
                                className={inputClass}
                            />
                        </div>

                    </div>

                    <div className="mt-6 flex flex-wrap justify-end gap-3">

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
                                    ? "Update member"
                                    : "Save member"}
                        </button>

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
                    <Users size={21} className="text-primary" />

                    <h2 className="text-lg font-semibold text-slate-800">
                        All members
                    </h2>
                </div>


                <div className="border-b border-slate-100 p-6">

                    <form onSubmit={handleSearch}>

                        <label
                            htmlFor="searchLastName"
                            className={labelClass}
                        >
                            Search by last name
                        </label>

                        <div className="flex flex-col gap-3 sm:flex-row">

                            {/* Search input */}
                            <div className="relative min-w-0 flex-1">

                                <Search
                                    size={19}
                                    className="pointer-events-none absolute left-4
                     top-1/2 -translate-y-1/2
                     text-slate-400"
                                />

                                <input
                                    id="searchLastName"
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Enter member's last name"
                                    disabled={loading || saving}
                                    className="w-full rounded-xl border
                     border-slate-200 bg-white
                     py-3 pl-12 pr-4 text-sm
                     text-slate-800 outline-none
                     transition-all
                     placeholder:text-slate-400
                     focus:border-primary
                     focus:ring-2 focus:ring-primary/10
                     disabled:bg-slate-50"
                                />

                            </div>

                            {/* Search button */}
                            <button
                                type="submit"
                                disabled={loading || saving}
                                className="inline-flex items-center
                   justify-center gap-2 rounded-xl
                   bg-primary px-5 py-3
                   text-sm font-medium text-white
                   shadow-sm transition-colors
                   hover:bg-primary-dark
                   disabled:cursor-not-allowed
                   disabled:opacity-50"
                            >
                                <Search size={17} />
                                Search
                            </button>

                            <button
                                type="button"
                                onClick={handleClearSearch}
                                disabled={
                                    loading ||
                                    saving ||
                                    (!searchTerm && !activeSearch)
                                }
                                className="inline-flex items-center
                   justify-center gap-2 rounded-xl
                   border border-slate-200
                   bg-white px-5 py-3
                   text-sm font-medium text-slate-600
                   transition-colors hover:bg-slate-50
                   disabled:cursor-not-allowed
                   disabled:opacity-50"
                            >
                                <X size={17} />
                                Clear
                            </button>

                        </div>

                    </form>

                    {/* Search results summary */}
                    {activeSearch && !loading && (
                        <div
                            className="mt-4 flex items-center gap-2
                 rounded-lg bg-primary-light
                 px-4 py-3 text-sm text-primary"
                        >
                            <Search size={16} className="shrink-0" />

                            <span>
                                {members.length}{" "}
                                {members.length === 1 ? "member" : "members"}{" "}
                                found for "{activeSearch}"
                            </span>
                        </div>
                    )}

                </div>


                {loading ? (
                    <p className="p-6 text-sm text-slate-500">
                        Loading...
                    </p>
                ) : (
                    <div className="overflow-x-auto">

                        <table
                            className="w-full min-w-[850px]
                         text-left text-sm"
                        >

                            <thead
                                className="border-b border-slate-200
                           bg-primary-light/60 text-xs
                           uppercase tracking-wider
                           text-slate-500"
                            >
                                <tr>
                                    <th className="px-4 py-4">#</th>

                                    <th className="px-4 py-4">First name</th>

                                    <th className="px-4 py-4">Last name</th>

                                    <th className="px-4 py-4">Member number</th>

                                    <th className="px-4 py-4">Phone</th>

                                    <th className="px-4 py-4">Email</th>

                                    <th className="px-4 py-4 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {members.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-6 py-10 text-center
                                 text-slate-500"
                                        >
                                            {activeSearch
                                                ? `No members found with the last name "${activeSearch}".`
                                                : "No members to display."}
                                        </td>
                                    </tr>
                                ) : (
                                    members.map((member, index) => (
                                        <tr
                                            key={member.id}
                                            className={`transition-colors ${editingId === member.id
                                                ? "bg-primary-light"
                                                : "hover:bg-slate-50"
                                                }`}
                                        >

                                            <td className="px-4 py-4 text-slate-500">
                                                {index + 1}
                                            </td>

                                            <td className="px-4 py-4 font-medium text-slate-700">
                                                {member.firstName}
                                            </td>

                                            <td className="px-4 py-4 text-slate-700">
                                                {member.lastName}
                                            </td>

                                            <td className="px-4 py-4 font-medium text-primary">
                                                {member.memberNumber}
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                                                {member.phone}
                                            </td>

                                            <td className="px-4 py-4 text-slate-600">
                                                {member.email}
                                            </td>

                                            <td className="px-4 py-4">

                                                <div className="flex justify-end gap-2">

                                                    <Link
                                                        to={`/members/${encodeURIComponent(
                                                            member.memberNumber
                                                        )}/consultation-notes`}
                                                        className="inline-flex items-center gap-2
               rounded-lg bg-primary/10
               px-3 py-2 text-xs font-medium
               text-primary transition-all
               hover:bg-primary/20"
                                                    >

                                                        <History size={16} />

                                                        History

                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleEdit(member)}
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
                                                        onClick={() => handleDelete(member)}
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

export default MemberPage;
