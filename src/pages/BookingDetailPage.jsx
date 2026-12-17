
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import {
    ArrowLeft,
    ArrowUpRight,
    CalendarDays,
    ClipboardList,
    Users,
    Stethoscope,
    FilePlus,
    History,
    AlertCircle,
    CheckCircle,
    LoaderCircle,
    Plus,
    ShieldCheck,
} from "lucide-react";

import {
    getBookingById,
} from "../services/bookingService";

import {
    saveConsultationNote,
} from "../services/consultationNoteService";


const initialForm = {
    diagnosis: "",
    advice: "",
    followUpDays: "",
};


const statusStyles = {
    REQUESTED: "bg-amber-100 text-amber-700",
    ACCEPTED: "bg-blue-100 text-blue-700",
    ATTENDED: "bg-green-100 text-green-700",
    DECLINED: "bg-red-100 text-red-700",
};


const inputStyles = `
    w-full rounded-xl border border-slate-200
    bg-white px-4 py-3 text-sm text-slate-700
    placeholder:text-slate-400
    outline-none transition-all
    focus:border-primary focus:ring-2
    focus:ring-primary/20
    disabled:opacity-50
`;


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


export default function BookingDetailPage() {

    const { id } = useParams();

    const [booking, setBooking] = useState(null);

    const [form, setForm] = useState(initialForm);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");


    // Load booking information
    useEffect(() => {

        let active = true;

        async function loadBooking() {

            setLoading(true);
            setBooking(null);
            setError("");
            setSuccess("");
            setForm(initialForm);

            try {

                const response = await getBookingById(id);

                if (active) {
                    setBooking(response.data);
                }

            } catch (error) {

                if (active) {
                    setError(readError(error));
                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        }

        loadBooking();

        return () => {
            active = false;
        };

    }, [id]);


    // Handle form input changes
    function handleChange(event) {

        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

    }


    // Save consultation note
    async function handleSubmit(event) {

        event.preventDefault();

        if (saving || booking?.status !== "ATTENDED") {
            return;
        }

        setError("");
        setSuccess("");

        if (!form.diagnosis.trim() || !form.advice.trim()) {

            setError("Please enter the diagnosis and advice.");

            return;
        }

        const followUpDays = Number(form.followUpDays);

        if (
            form.followUpDays === "" ||
            !Number.isInteger(followUpDays) ||
            followUpDays < 0 ||
            followUpDays > 2147483647
        ) {

            setError(
                "Follow-up days must be a valid non-negative whole number."
            );

            return;
        }

        setSaving(true);

        try {

            const payload = {
                diagnosis: form.diagnosis.trim(),
                advice: form.advice.trim(),
                followUpDays,
            };

            const response = await saveConsultationNote(
                id,
                payload
            );

            setSuccess(response.data);

            setForm(initialForm);

        } catch (error) {

            setError(readError(error));

        } finally {

            setSaving(false);

        }
    }


    return (

        <div className="space-y-6">

            {/* Back to bookings */}

            <Link
                to="/bookings"
                className="inline-flex items-center gap-2
                           text-sm font-medium text-primary
                           hover:underline"
            >
                <ArrowLeft size={18} />

                Back to bookings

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
                        Booking details
                    </h1>

                    <p className="mt-3 text-sm text-slate-500">
                        View booking information and record
                        consultation notes in DocLink.
                    </p>

                </div>

                <div
                    className="rounded-2xl bg-primary/10
                               p-5 text-primary"
                >
                    <CalendarDays size={30} />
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


            {/* Loading state */}

            {loading && (

                <div
                    className="flex items-center justify-center
                               gap-3 rounded-2xl border
                               border-slate-200 bg-white p-12
                               text-sm text-slate-500"
                >
                    <LoaderCircle
                        size={22}
                        className="animate-spin text-primary"
                    />

                    Loading booking details...

                </div>

            )}


            {/* Booking content */}

            {!loading && booking && (

                <>

                    {/* Booking information */}

                    <section
                        className="rounded-2xl border
                                   border-slate-200 bg-white
                                   p-6 shadow-sm"
                    >

                        <div className="mb-6 flex items-center gap-3">

                            <div
                                className="rounded-xl bg-primary/10
                                           p-3 text-primary"
                            >
                                <ClipboardList size={22} />
                            </div>

                            <h2
                                className="text-lg font-semibold
                                           text-slate-800"
                            >
                                Booking information
                            </h2>

                        </div>


                        <div
                            className="grid grid-cols-1 gap-5
                                       sm:grid-cols-2"
                        >

                            {/* Booking date */}

                            <div
                                className="rounded-xl border
                                           border-slate-200 p-5"
                            >

                                <div
                                    className="flex items-center gap-2
                                               text-sm text-slate-500"
                                >
                                    <CalendarDays
                                        size={17}
                                        className="text-primary"
                                    />

                                    Booking date

                                </div>

                                <p
                                    className="mt-3 font-semibold
                                               text-slate-800"
                                >
                                    {booking.bookingDate || "—"}
                                </p>

                            </div>


                            {/* Booking status */}

                            <div
                                className="rounded-xl border
                                           border-slate-200 p-5"
                            >

                                <div
                                    className="flex items-center gap-2
                                               text-sm text-slate-500"
                                >
                                    <ShieldCheck
                                        size={17}
                                        className="text-primary"
                                    />

                                    Booking status

                                </div>

                                <div className="mt-3">

                                    <span
                                        className={`inline-flex
                                            rounded-full px-3 py-1.5
                                            text-xs font-semibold
                                            ${statusStyles[booking.status]
                                            || "bg-slate-100 text-slate-600"
                                            }`}
                                    >
                                        {booking.status}

                                    </span>

                                </div>

                            </div>


                            {/* Member information */}

                            <div
                                className="rounded-xl border
                                           border-slate-200 p-5"
                            >

                                <div
                                    className="flex items-center gap-2
                                               text-sm text-slate-500"
                                >
                                    <Users
                                        size={17}
                                        className="text-primary"
                                    />

                                    Member

                                </div>

                                <p
                                    className="mt-3 font-semibold
                                               text-slate-800"
                                >
                                    {booking.member?.firstName}{" "}
                                    {booking.member?.lastName}
                                </p>

                                <p className="mt-1 text-sm text-slate-500">
                                    {booking.member?.memberNumber}
                                </p>

                            </div>


                            {/* Practitioner information */}

                            <div
                                className="rounded-xl border
                                           border-slate-200 p-5"
                            >

                                <div
                                    className="flex items-center gap-2
                                               text-sm text-slate-500"
                                >
                                    <Stethoscope
                                        size={17}
                                        className="text-primary"
                                    />

                                    Practitioner

                                </div>

                                <p
                                    className="mt-3 font-semibold
                                               text-slate-800"
                                >
                                    {booking.practitioner?.firstName}{" "}
                                    {booking.practitioner?.lastName}
                                </p>

                                <p className="mt-1 text-sm text-slate-500">
                                    {booking.practitioner?.licenseNumber}
                                </p>

                            </div>

                        </div>


                        {/* Booking reason */}

                        <div
                            className="mt-5 rounded-xl
                                       bg-slate-50 p-5"
                        >

                            <p className="text-sm text-slate-500">
                                Reason for consultation
                            </p>

                            <p className="mt-2 text-sm text-slate-800">
                                {booking.reason || "No reason provided."}
                            </p>

                        </div>

                    </section>


                    {/* Consultation note section */}

                    <section
                        className="rounded-2xl border
                                   border-slate-200 bg-white
                                   p-6 shadow-sm"
                    >

                        <div className="mb-6 flex items-center gap-3">

                            <div
                                className="rounded-xl bg-primary/10
                                           p-3 text-primary"
                            >
                                <FilePlus size={22} />
                            </div>

                            <div>

                                <h2
                                    className="text-lg font-semibold
                                               text-slate-800"
                                >
                                    Add consultation note
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Record the outcome of the consultation.
                                </p>

                            </div>

                        </div>


                        {booking.status === "ATTENDED" ? (

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-5"
                            >

                                {/* Diagnosis */}

                                <div>

                                    <label
                                        htmlFor="diagnosis"
                                        className="mb-2 block text-sm
                                                   font-medium text-slate-700"
                                    >
                                        Diagnosis
                                    </label>

                                    <textarea
                                        id="diagnosis"
                                        name="diagnosis"
                                        value={form.diagnosis}
                                        onChange={handleChange}
                                        placeholder="Enter diagnosis"
                                        rows={3}
                                        required
                                        disabled={saving}
                                        className={`${inputStyles} resize-y`}
                                    />

                                </div>


                                {/* Advice */}

                                <div>

                                    <label
                                        htmlFor="advice"
                                        className="mb-2 block text-sm
                                                   font-medium text-slate-700"
                                    >
                                        Advice
                                    </label>

                                    <textarea
                                        id="advice"
                                        name="advice"
                                        value={form.advice}
                                        onChange={handleChange}
                                        placeholder="Enter advice given to the member"
                                        rows={4}
                                        required
                                        disabled={saving}
                                        className={`${inputStyles} resize-y`}
                                    />

                                </div>


                                {/* Follow-up days */}

                                <div className="max-w-sm">

                                    <label
                                        htmlFor="followUpDays"
                                        className="mb-2 block text-sm
                                                   font-medium text-slate-700"
                                    >
                                        Follow-up days
                                    </label>

                                    <input
                                        id="followUpDays"
                                        type="number"
                                        name="followUpDays"
                                        value={form.followUpDays}
                                        onChange={handleChange}
                                        placeholder="Enter number of days"
                                        min="0"
                                        max="2147483647"
                                        step="1"
                                        required
                                        disabled={saving}
                                        className={inputStyles}
                                    />

                                </div>


                                {/* Submit button */}

                                <div className="flex justify-end">

                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="inline-flex items-center
                                                   justify-center gap-2
                                                   rounded-xl bg-primary
                                                   px-6 py-3 text-sm
                                                   font-semibold text-white
                                                   shadow-sm transition-all
                                                   hover:opacity-90
                                                   disabled:cursor-not-allowed
                                                   disabled:opacity-50"
                                    >

                                        {saving ? (

                                            <LoaderCircle
                                                size={18}
                                                className="animate-spin"
                                            />

                                        ) : (

                                            <Plus size={18} />

                                        )}

                                        {saving
                                            ? "Saving..."
                                            : "Save consultation note"}

                                    </button>

                                </div>

                            </form>

                        ) : (

                            <div
                                className="flex items-center gap-3
                                           rounded-xl border
                                           border-amber-200
                                           bg-amber-50 p-5
                                           text-sm text-amber-700"
                            >

                                <AlertCircle
                                    size={20}
                                    className="shrink-0"
                                />

                                Consultation notes are only for
                                ATTENDED bookings

                            </div>

                        )}

                    </section>


                    {/* Link to member consultation history */}

                    {booking.member?.memberNumber && (

                        <Link
                            to={`/members/${encodeURIComponent(
                                booking.member.memberNumber
                            )}/consultation-notes`}
                            className="flex items-center gap-4
                                       rounded-2xl border
                                       border-slate-200 bg-white
                                       p-6 shadow-sm transition-all
                                       hover:border-primary/30
                                       hover:bg-primary/5"
                        >

                            <div
                                className="rounded-xl bg-primary/10
                                           p-3 text-primary"
                            >
                                <History size={23} />
                            </div>

                            <div className="flex-1">

                                <p
                                    className="font-semibold
                                               text-primary"
                                >
                                    See all the consultation notes
                                    of this member
                                </p>

                                <p className="mt-1 text-sm text-slate-500">
                                    View member consultation history.
                                </p>

                            </div>

                            <ArrowUpRight
                                size={20}
                                className="shrink-0 text-primary"
                            />

                        </Link>

                    )}

                </>

            )}

        </div>

    );

}
