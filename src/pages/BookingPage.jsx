
import { useEffect, useState } from "react";
import { Link } from "react-router";

import {
    CalendarDays,
    Filter,
    Plus,
    AlertCircle,
    CheckCircle,
    Check,
    X,
    Trash2,
    LoaderCircle,
} from "lucide-react";


import {
    getAllBookings,
    getBookingsByStatus,
    updateBookingStatus,
    deleteBooking,
} from "../services/bookingService";

import { readError } from "../api/api";


const statusStyles = {
    REQUESTED: "bg-orange-100 text-orange-700",
    ACCEPTED: "bg-blue-100 text-blue-700",
    ATTENDED: "bg-green-100 text-green-700",
    DECLINED: "bg-red-100 text-red-700",
};


const actionButtonStyles = `
    inline-flex items-center justify-center gap-1.5
    rounded-lg border px-3 py-2
    text-xs font-semibold
    transition-all duration-200
    disabled:cursor-not-allowed
    disabled:opacity-50
`;


export default function BookingPage() {

    const [bookings, setBookings] = useState([]);

    const [status, setStatus] = useState("ALL");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    const [processing, setProcessing] = useState(false);

    const [refreshKey, setRefreshKey] = useState(0);




    useEffect(() => {

        let active = true;

        async function loadBookings() {

            setLoading(true);
            setError("");

            try {

                const response =
                    status === "ALL"
                        ? await getAllBookings()
                        : await getBookingsByStatus(status);

                if (active) {
                    setBookings(response.data);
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

        loadBookings();

        return () => {
            active = false;
        };

    }, [status, refreshKey]);

    async function handleStatusChange(id, newStatus) {

        if (processing || loading) return;

        setError("");
        setSuccess("");
        setProcessing(true);

        try {

            const response = await updateBookingStatus(
                id,
                newStatus
            );

            setSuccess(response.data);

            setRefreshKey((previous) => previous + 1);

        } catch (error) {

            setError(readError(error));

        } finally {

            setProcessing(false);

        }
    }


    async function handleDelete(id) {

        if (processing || loading) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete this booking?"
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");
        setProcessing(true);

        try {

            const response = await deleteBooking(id);

            setSuccess(response.data);

            setRefreshKey((previous) => previous + 1);

        } catch (error) {

            setError(readError(error));

        } finally {

            setProcessing(false);

        }
    }



    return (
        <div className="space-y-6">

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
                        Bookings
                    </h1>

                    <p className="mt-3 text-sm text-slate-500">
                        View and manage consultation bookings
                        in DocLink.
                    </p>
                </div>

                <div
                    className="flex h-16 w-16 items-center
                           justify-center rounded-2xl
                           bg-primary-light text-primary"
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
                    <AlertCircle size={19} />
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
                    <CheckCircle size={19} className="shrink-0" />

                    {success}
                </div>
            )}


            {/* Status filter */}
            <section
                className="rounded-2xl border border-slate-200
                       bg-white p-6 shadow-sm"
            >
                <div className="mb-5 flex items-center gap-3">

                    <div
                        className="flex h-10 w-10 items-center
                               justify-center rounded-xl
                               bg-primary-light text-primary"
                    >
                        <Filter size={21} />
                    </div>

                    <h2 className="text-lg font-semibold text-slate-800">
                        Filter bookings
                    </h2>

                </div>

                <div className="max-w-sm">

                    <label
                        htmlFor="bookingStatus"
                        className="mb-2 block text-sm
                               font-medium text-slate-600"
                    >
                        Booking status
                    </label>

                    <select
                        id="bookingStatus"
                        value={status}
                        onChange={(event) =>
                            setStatus(event.target.value)
                        }
                        className="w-full rounded-xl border
                               border-slate-200 bg-white
                               px-4 py-3 text-sm text-slate-700
                               outline-none transition-all
                               focus:border-primary
                               focus:ring-2 focus:ring-primary/20"
                    >
                        <option value="ALL">All</option>
                        <option value="REQUESTED">REQUESTED</option>
                        <option value="ACCEPTED">ACCEPTED</option>
                        <option value="ATTENDED">ATTENDED</option>
                        <option value="DECLINED">DECLINED</option>
                    </select>

                </div>
            </section>

            {/* Bookings table */}
            <section
                className="overflow-hidden rounded-2xl
                       border border-slate-200 bg-white
                       shadow-sm"
            >

                {/* Table heading */}
                <div
                    className="flex flex-wrap items-center
                           justify-between gap-4
                           border-b border-slate-100
                           px-6 py-5"
                >
                    <div className="flex items-center gap-3">

                        <CalendarDays
                            size={22}
                            className="text-primary"
                        />

                        <div>
                            <h2
                                className="text-lg font-semibold
                                       text-slate-800"
                            >
                                All bookings
                            </h2>

                            {!loading && !error && (
                                <p className="mt-1 text-xs text-slate-500">
                                    {bookings.length}{" "}
                                    {bookings.length === 1
                                        ? "booking"
                                        : "bookings"} found
                                </p>
                            )}
                        </div>

                    </div>

                    <Link
                        to="/bookings/new"
                        className="inline-flex items-center
                               justify-center gap-2
                               rounded-xl bg-primary
                               px-5 py-3 text-sm font-semibold
                               text-white shadow-sm
                               transition-all hover:opacity-90"
                    >
                        <Plus size={18} />
                        New booking
                    </Link>

                </div>

                {processing && (
                    <div className="flex items-center gap-2
                    text-sm text-primary">

                        <LoaderCircle
                            size={17}
                            className="animate-spin"
                        />

                        Processing booking...

                    </div>
                )}


                {/* Table content */}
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

                                <th className="px-6 py-4">
                                    Booking date
                                </th>

                                <th className="px-6 py-4">
                                    Member
                                </th>

                                <th className="px-6 py-4">
                                    Practitioner
                                </th>

                                <th className="px-6 py-4">
                                    Reason
                                </th>

                                <th className="px-6 py-4">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {loading ? (

                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-6 py-12
                                               text-center
                                               text-slate-500"
                                    >
                                        Loading bookings...
                                    </td>
                                </tr>

                            ) : error ? (

                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-6 py-12
                                               text-center
                                               text-slate-500"
                                    >
                                        Unable to load bookings.
                                    </td>
                                </tr>

                            ) : bookings.length === 0 ? (

                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-6 py-12
                                               text-center
                                               text-slate-500"
                                    >
                                        No bookings found.
                                    </td>
                                </tr>

                            ) : (

                                bookings.map((booking, index) => (

                                    <tr
                                        key={booking.id}
                                        className="text-slate-700
                                               transition-colors
                                               hover:bg-slate-50"
                                    >

                                        <td className="px-6 py-4 text-slate-500">
                                            {index + 1}
                                        </td>

                                        <td className="whitespace-nowrap px-6 py-4">
                                            <Link
                                                to={`/bookings/${booking.id}`}
                                                className="font-medium
                                                       text-primary
                                                       hover:underline"
                                            >
                                                {booking.bookingDate}
                                            </Link>
                                        </td>

                                        <td className="px-6 py-4">
                                            {booking.member?.firstName}
                                        </td>

                                        <td className="px-6 py-4">
                                            {booking.practitioner?.firstName}
                                        </td>

                                        <td className="px-6 py-4">
                                            {booking.reason}
                                        </td>

                                        <td className="px-6 py-4">

                                            <span
                                                className={`inline-flex
                                                whitespace-nowrap
                                                rounded-full px-3 py-1.5
                                                text-xs font-semibold
                                                ${statusStyles[booking.status]
                                                    || "bg-slate-100 text-slate-600"
                                                    }`}
                                            >
                                                {booking.status}
                                            </span>

                                        </td>


                                        {/* R12: Booking actions */}
                                        <td className="px-6 py-4">

                                            <div className="flex flex-wrap items-center
                    justify-end gap-2">

                                                {/* Accept a requested booking */}
                                                {booking.status === "REQUESTED" && (

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleStatusChange(
                                                                booking.id,
                                                                "ACCEPTED"
                                                            )
                                                        }
                                                        disabled={processing || loading}
                                                        className={`${actionButtonStyles}
                    border-blue-200 bg-blue-50
                    text-blue-600 hover:bg-blue-100`}
                                                    >
                                                        <Check size={14} />

                                                        ACCEPTED

                                                    </button>

                                                )}

                                                {/* Mark an accepted booking as attended */}
                                                {booking.status === "ACCEPTED" && (

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleStatusChange(
                                                                booking.id,
                                                                "ATTENDED"
                                                            )
                                                        }
                                                        disabled={processing || loading}
                                                        className={`${actionButtonStyles}
                    border-green-200 bg-green-50
                    text-green-600 hover:bg-green-100`}
                                                    >
                                                        <CheckCircle size={14} />

                                                        ATTENDED

                                                    </button>

                                                )}

                                                {/* Decline a requested or accepted booking */}
                                                {(booking.status === "REQUESTED" ||
                                                    booking.status === "ACCEPTED") && (

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleStatusChange(
                                                                    booking.id,
                                                                    "DECLINED"
                                                                )
                                                            }
                                                            disabled={processing || loading}
                                                            className={`${actionButtonStyles}
                    border-red-200 bg-red-50
                    text-red-600 hover:bg-red-100`}
                                                        >
                                                            <X size={14} />

                                                            DECLINED

                                                        </button>

                                                    )}

                                                {/* Delete booking */}
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(booking.id)}
                                                    disabled={processing || loading}
                                                    className={`${actionButtonStyles}
                border-red-200 bg-white
                text-red-600 hover:bg-red-50`}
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

            </section>

        </div>
    );


}
