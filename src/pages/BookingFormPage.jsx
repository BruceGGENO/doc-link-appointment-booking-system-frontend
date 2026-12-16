
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

import {
    ArrowLeft,
    CalendarPlus,
    Plus,
    AlertCircle,
    Info,
    LoaderCircle,
} from "lucide-react";

import { getAllMembers } from "../services/memberService";

import {
    getAllPractitioners,
} from "../services/practitionerService";

import { saveBooking } from "../services/bookingService";

import { readError } from "../api/api";


const inputStyles = `
    w-full rounded-xl border border-slate-200
    bg-white px-4 py-3 text-sm text-slate-700
    outline-none transition-all
    placeholder:text-slate-400
    focus:border-primary
    focus:ring-2 focus:ring-primary/20
    disabled:cursor-not-allowed
    disabled:bg-slate-50
    disabled:opacity-60
`;

const labelStyles = `
    mb-2 block text-sm font-medium text-slate-600
`;


export default function BookingFormPage() {

    const navigate = useNavigate();

    const [members, setMembers] = useState([]);

    const [practitioners, setPractitioners] = useState([]);

    const [form, setForm] = useState({
        memberId: "",
        practitionerId: "",
        bookingDate: "",
        reason: "",
    });

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");

    const [loadFailed, setLoadFailed] = useState(false);


    useEffect(() => {

        let active = true;

        async function loadFormData() {

            setLoading(true);
            setError("");
            setLoadFailed(false);

            try {

                const [membersResponse, practitionersResponse] =
                    await Promise.all([
                        getAllMembers(),
                        getAllPractitioners(),
                    ]);

                if (!active) return;

                setMembers(membersResponse.data);

                setPractitioners(practitionersResponse.data);

            } catch (error) {

                if (active) {
                    setError(readError(error));
                    setLoadFailed(true);
                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        }

        loadFormData();

        return () => {
            active = false;
        };

    }, []);

    function handleChange(event) {

        const { name, value } = event.target;

        setForm((previousForm) => ({
            ...previousForm,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {

        event.preventDefault();

        if (saving || loading || loadFailed) return;

        setError("");

        if (!form.reason.trim()) {
            setError("Please enter a reason for the consultation.");
            return;
        }

        setSaving(true);

        try {

            const booking = {
                bookingDate: form.bookingDate,
                reason: form.reason.trim(),

                member: {
                    id: form.memberId,
                },

                practitioner: {
                    id: form.practitionerId,
                },
            };

            await saveBooking(booking);

            navigate("/bookings");

        } catch (error) {

            setError(readError(error));

        } finally {

            setSaving(false);

        }
    }


    return (
        <div className="space-y-6">

            {/* Back navigation */}
            <Link
                to="/bookings"
                className="inline-flex items-center gap-2
                       text-sm font-medium text-primary
                       transition-all hover:opacity-75"
            >
                <ArrowLeft size={18} />
                Back to bookings
            </Link>

            {/* Page header */}
            <section
                className="flex flex-wrap items-center
                       justify-between gap-5 rounded-2xl
                       border border-primary/20 bg-white
                       p-8 shadow-sm"
            >
                <div>
                    <h1
                        className="text-3xl font-bold
                               tracking-wide text-primary"
                    >
                        New booking
                    </h1>

                    <p className="mt-3 text-sm text-slate-500">
                        Schedule a consultation for a member
                        in DocLink.
                    </p>
                </div>

                <div
                    className="flex h-16 w-16 items-center
                           justify-center rounded-2xl
                           bg-primary-light text-primary"
                >
                    <CalendarPlus size={30} />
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
                    <AlertCircle size={19} />
                    {error}
                </div>
            )}

            {/* Booking form */}
            <section
                className="rounded-2xl border border-slate-200
                       bg-white p-6 shadow-sm"
            >

                {/* Form heading */}
                <div className="mb-6 flex items-center gap-3">

                    <div
                        className="flex h-10 w-10 items-center
                               justify-center rounded-xl
                               bg-primary-light text-primary"
                    >
                        <CalendarPlus size={21} />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-slate-800">
                            Booking information
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Complete the details of the consultation.
                        </p>
                    </div>

                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Member and practitioner */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                        {/* Member dropdown */}
                        <div>

                            <label
                                htmlFor="memberId"
                                className={labelStyles}
                            >
                                Member
                            </label>

                            <select
                                id="memberId"
                                name="memberId"
                                value={form.memberId}
                                onChange={handleChange}
                                disabled={loading || saving || loadFailed}
                                required
                                className={inputStyles}
                            >
                                <option value="">
                                    {loading
                                        ? "Loading members..."
                                        : "Select a member"}
                                </option>

                                {members.map((member) => (
                                    <option
                                        key={member.id}
                                        value={member.id}
                                    >
                                        {member.firstName}{" "}
                                        {member.lastName}
                                        {" — "}
                                        {member.memberNumber}
                                    </option>
                                ))}

                            </select>

                        </div>

                        {/* Practitioner dropdown */}
                        <div>

                            <label
                                htmlFor="practitionerId"
                                className={labelStyles}
                            >
                                Practitioner
                            </label>

                            <select
                                id="practitionerId"
                                name="practitionerId"
                                value={form.practitionerId}
                                onChange={handleChange}
                                disabled={loading || saving || loadFailed}
                                required
                                className={inputStyles}
                            >
                                <option value="">
                                    {loading
                                        ? "Loading practitioners..."
                                        : "Select a practitioner"}
                                </option>

                                {practitioners.map((practitioner) => (
                                    <option
                                        key={practitioner.id}
                                        value={practitioner.id}
                                    >
                                        {practitioner.firstName}{" "}
                                        {practitioner.lastName}
                                    </option>
                                ))}

                            </select>

                        </div>

                    </div>

                    {/* Booking date */}
                    <div className="max-w-md">

                        <label
                            htmlFor="bookingDate"
                            className={labelStyles}
                        >
                            Booking date
                        </label>

                        <input
                            type="date"
                            id="bookingDate"
                            name="bookingDate"
                            value={form.bookingDate}
                            onChange={handleChange}
                            disabled={saving}
                            required
                            className={inputStyles}
                        />

                    </div>

                    {/* Consultation reason */}
                    <div>

                        <label
                            htmlFor="reason"
                            className={labelStyles}
                        >
                            Reason for consultation
                        </label>

                        <textarea
                            id="reason"
                            name="reason"
                            value={form.reason}
                            onChange={handleChange}
                            placeholder="Enter the reason for the consultation..."
                            rows={4}
                            disabled={saving}
                            required
                            className={`${inputStyles} resize-y`}
                        />

                    </div>

                    {/* Status information */}
                    <div
                        className="flex items-start gap-3
                               rounded-xl bg-primary-light
                               px-4 py-4 text-sm text-primary"
                    >
                        <Info size={19} className="mt-0.5 shrink-0" />

                        <p>
                            New bookings are automatically assigned
                            the <strong>REQUESTED</strong> status.
                        </p>
                    </div>

                    {/* Form buttons */}
                    <div
                        className="flex flex-wrap items-center
                               justify-end gap-3
                               border-t border-slate-100 pt-6"
                    >

                        <button
                            type="button"
                            onClick={() => navigate("/bookings")}
                            disabled={saving}
                            className="rounded-xl border
                                   border-slate-200 px-5 py-3
                                   text-sm font-medium
                                   text-slate-600 transition-all
                                   hover:bg-slate-50
                                   disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={
                                loading ||
                                saving ||
                                loadFailed ||
                                members.length === 0 ||
                                practitioners.length === 0
                            }
                            className="inline-flex items-center
                                   justify-center gap-2
                                   rounded-xl bg-primary
                                   px-5 py-3 text-sm
                                   font-semibold text-white
                                   shadow-sm transition-all
                                   hover:opacity-90
                                   disabled:cursor-not-allowed
                                   disabled:opacity-50"
                        >
                            {saving ? (
                                <>
                                    <LoaderCircle
                                        size={18}
                                        className="animate-spin"
                                    />
                                    Creating booking...
                                </>
                            ) : (
                                <>
                                    <Plus size={18} />
                                    Create booking
                                </>
                            )}
                        </button>

                    </div>

                </form>

            </section>

        </div>
    );



}
