import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import {
    ArrowLeft,
    History,
    UserRound,
    ClipboardList,
    Trash2,
    AlertCircle,
    CheckCircle,
    LoaderCircle,
    CalendarDays,
    FileText,
} from "lucide-react";

import {
    getConsultationNotesByMember,
    deleteConsultationNote,
} from "../services/consultationNoteService";


function readError(error) {

    if (!error.response) {
        return "Cannot reach the server. Is Spring Boot running?";
    }

    const { status, data } = error.response;

    if (typeof data === "string" && data.trim()) {
        return data;
    }

    return data?.message
        || data?.detail
        || data?.error
        || `Request failed (${status}).`;
}


export default function MemberHistoryPage() {

    const { memberNumber } = useParams();

    const [notes, setNotes] = useState([]);

    const [loading, setLoading] = useState(true);

    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");


    // Load consultation history
    async function loadNotes() {

        setLoading(true);
        setError("");

        try {

            const response =
                await getConsultationNotesByMember(memberNumber);

            setNotes(response.data);

        } catch (error) {

            setNotes([]);
            setError(readError(error));

        } finally {

            setLoading(false);

        }
    }


    // Reload when the member number changes
    useEffect(() => {

        setSuccess("");
        setNotes([]);
        loadNotes();

    }, [memberNumber]);


    // Delete a consultation note
    async function handleDelete(id) {

        if (deletingId !== null) {
            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to delete this consultation note?"
        );

        if (!confirmed) {
            return;
        }

        setError("");
        setSuccess("");
        setDeletingId(id);

        try {

            const response =
                await deleteConsultationNote(id);

            setSuccess(response.data);

            await loadNotes();

        } catch (error) {

            setError(readError(error));

        } finally {

            setDeletingId(null);

        }
    }


    return (

        <div className="space-y-6">

            {/* Back to members */}

            <Link
                to="/members"
                className="inline-flex items-center gap-2
                           text-sm font-medium text-primary
                           hover:underline"
            >

                <ArrowLeft size={18} />

                Back to members

            </Link>


            {/* Page header */}

            <section
                className="flex flex-wrap items-center
                           justify-between gap-6 rounded-2xl
                           border border-primary/20
                           bg-white p-8 shadow-sm"
            >

                <div>

                    <h1
                        className="text-3xl font-bold
                                   tracking-wide text-primary"
                    >
                        Consultation history
                    </h1>

                    <p className="mt-3 text-sm text-slate-500">
                        View and manage member consultation
                        notes in DocLink.
                    </p>

                </div>

                <div
                    className="rounded-2xl bg-primary/10
                               p-5 text-primary"
                >
                    <History size={30} />
                </div>

            </section>


            {/* Error message */}

            {error && (

                <div
                    role="alert"
                    className="flex items-center gap-3
                               rounded-xl border border-red-200
                               bg-red-50 px-4 py-3
                               text-sm text-red-600"
                >

                    <AlertCircle
                        size={19}
                        className="shrink-0"
                    />

                    {error}

                </div>

            )}


            {/* Success message */}

            {success && (

                <div
                    role="status"
                    className="flex items-center gap-3
                               rounded-xl border border-green-200
                               bg-green-50 px-4 py-3
                               text-sm text-green-700"
                >

                    <CheckCircle
                        size={19}
                        className="shrink-0"
                    />

                    {success}

                </div>

            )}


            {/* Member summary */}

            <section
                className="grid grid-cols-1 gap-5
                           sm:grid-cols-2"
            >

                {/* Member number */}

                <div
                    className="flex items-center gap-4
                               rounded-2xl border border-slate-200
                               bg-white p-6 shadow-sm"
                >

                    <div
                        className="rounded-xl bg-primary/10
                                   p-4 text-primary"
                    >
                        <UserRound size={25} />
                    </div>

                    <div>

                        <p className="text-sm text-slate-500">
                            Member number
                        </p>

                        <p
                            className="mt-1 break-all text-xl
                                       font-semibold text-slate-800"
                        >
                            {memberNumber}
                        </p>

                    </div>

                </div>


                {/* Total consultation notes */}

                <div
                    className="flex items-center gap-4
                               rounded-2xl border border-slate-200
                               bg-white p-6 shadow-sm"
                >

                    <div
                        className="rounded-xl bg-primary/10
                                   p-4 text-primary"
                    >
                        <FileText size={25} />
                    </div>

                    <div>

                        <p className="text-sm text-slate-500">
                            Total consultation notes
                        </p>

                        <p
                            className="mt-1 text-2xl
                                       font-bold text-primary"
                        >
                            {loading || error ? "—" : notes.length}
                        </p>

                    </div>

                </div>

            </section>


            {/* Consultation notes table */}

            <section
                className="overflow-hidden rounded-2xl
                           border border-slate-200
                           bg-white shadow-sm"
            >

                {/* Table header */}

                <div
                    className="flex items-center gap-3
                               border-b border-slate-100 p-6"
                >

                    <div
                        className="rounded-xl bg-primary/10
                                   p-3 text-primary"
                    >
                        <ClipboardList size={22} />
                    </div>

                    <div>

                        <h2
                            className="text-lg font-semibold
                                       text-slate-800"
                        >
                            Consultation notes
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {loading
                                ? "Loading consultation history..."
                                : `${notes.length} consultation note(s) found`}
                        </p>

                    </div>

                </div>


                {/* Loading state */}

                {loading ? (

                    <div
                        className="flex items-center
                                   justify-center gap-3
                                   p-12 text-sm text-slate-500"
                    >

                        <LoaderCircle
                            size={22}
                            className="animate-spin text-primary"
                        />

                        Loading consultation notes...

                    </div>

                ) : error && notes.length === 0 ? (

                    <div
                        className="p-12 text-center
                                   text-sm text-slate-500"
                    >
                        Unable to display consultation history.
                    </div>

                ) : notes.length === 0 ? (

                    /* Empty state */

                    <div
                        className="flex flex-col items-center
                                   justify-center gap-4 p-12"
                    >

                        <div
                            className="rounded-full bg-primary/10
                                       p-5 text-primary"
                        >
                            <ClipboardList size={32} />
                        </div>

                        <p
                            className="text-base font-medium
                                       text-slate-600"
                        >
                            No consultation note yet
                        </p>

                        <p
                            className="text-center text-sm
                                       text-slate-400"
                        >
                            Consultation notes will appear here
                            after an attended booking.
                        </p>

                    </div>

                ) : (

                    /* Responsive table */

                    <div className="overflow-x-auto">

                        <table
                            className="w-full min-w-[850px]
                                       text-left text-sm"
                        >

                            <thead
                                className="bg-primary/5
                                           text-xs uppercase
                                           tracking-wider
                                           text-slate-500"
                            >

                                <tr>

                                    <th className="px-6 py-4">
                                        #
                                    </th>

                                    <th className="px-6 py-4">
                                        Written date
                                    </th>

                                    <th className="px-6 py-4">
                                        Diagnosis
                                    </th>

                                    <th className="px-6 py-4">
                                        Advice
                                    </th>

                                    <th className="px-6 py-4">
                                        Follow-up days
                                    </th>

                                    <th className="px-6 py-4">
                                        Actions
                                    </th>

                                </tr>

                            </thead>


                            <tbody
                                className="divide-y divide-slate-100"
                            >

                                {notes.map((note, index) => (

                                    <tr
                                        key={note.id}
                                        className="transition-colors
                                                   hover:bg-slate-50"
                                    >

                                        {/* Row number */}

                                        <td
                                            className="px-6 py-5
                                                       text-slate-500"
                                        >
                                            {index + 1}
                                        </td>


                                        {/* Written date */}

                                        <td
                                            className="whitespace-nowrap
                                                       px-6 py-5"
                                        >

                                            <div
                                                className="flex items-center
                                                           gap-2 font-medium
                                                           text-primary"
                                            >

                                                <CalendarDays size={16} />

                                                {note.writtenDate || "—"}

                                            </div>

                                        </td>


                                        {/* Diagnosis */}

                                        <td
                                            className="max-w-xs
                                                       whitespace-pre-wrap
                                                       break-words
                                                       px-6 py-5
                                                       font-medium
                                                       text-slate-800"
                                        >
                                            {note.diagnosis || "—"}
                                        </td>


                                        {/* Advice */}

                                        <td
                                            className="max-w-sm
                                                       whitespace-pre-wrap
                                                       break-words
                                                       px-6 py-5
                                                       text-slate-600"
                                        >
                                            {note.advice || "—"}
                                        </td>


                                        {/* Follow-up days */}

                                        <td
                                            className="whitespace-nowrap
                                                       px-6 py-5"
                                        >

                                            <span
                                                className="inline-flex
                                                           rounded-full
                                                           bg-primary/10
                                                           px-3 py-1.5
                                                           text-xs
                                                           font-semibold
                                                           text-primary"
                                            >

                                                {note.followUpDays}{" "}
                                                {note.followUpDays === 1
                                                    ? "day"
                                                    : "days"}

                                            </span>

                                        </td>


                                        {/* Delete action */}

                                        <td className="px-6 py-5">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleDelete(note.id)
                                                }
                                                disabled={
                                                    deletingId !== null
                                                }
                                                className="inline-flex
                                                           items-center
                                                           gap-2 rounded-lg
                                                           bg-red-50
                                                           px-3 py-2
                                                           text-xs
                                                           font-medium
                                                           text-red-600
                                                           transition-all
                                                           hover:bg-red-100
                                                           disabled:opacity-50"
                                            >

                                                {deletingId === note.id ? (

                                                    <LoaderCircle
                                                        size={16}
                                                        className="animate-spin"
                                                    />

                                                ) : (

                                                    <Trash2 size={16} />

                                                )}

                                                {deletingId === note.id
                                                    ? "Deleting..."
                                                    : "Delete"}

                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

        </div>

    );

}
