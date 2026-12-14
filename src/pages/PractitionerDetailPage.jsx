
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import {
    ArrowLeft,
    Stethoscope,
    Users,
    DoorOpen,
    HeartPulse,
    AlertCircle,
    ShieldCheck,
    Settings,
    Plus,
    ArrowLeftRight,
    CheckCircle,
} from "lucide-react";

import {
    getPractitionerById,
    addMedicalFieldToPractitioner,
    changeConsultationRoom,
} from "../services/practitionerService";

import {
    getMembersOfPractitioner,
} from "../services/memberService";

import {
    getAllMedicalFields,
} from "../services/medicalFieldService";

import {
    getFreeConsultationRooms,
} from "../services/consultationRoomService";

import { readError } from "../api/api";


export default function PractitionerDetailPage() {

    const { id } = useParams();

    const [practitioner, setPractitioner] = useState(null);
    const [members, setMembers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    const [medicalFields, setMedicalFields] = useState([]);
    const [freeRooms, setFreeRooms] = useState([]);

    const [selectedMedicalField, setSelectedMedicalField] =
        useState("");

    const [selectedRoomNumber, setSelectedRoomNumber] =
        useState("");

    const [success, setSuccess] = useState("");
    const [assignmentError, setAssignmentError] = useState("");

    const [loadingOptions, setLoadingOptions] = useState(true);
    const [addingField, setAddingField] = useState(false);
    const [changingRoom, setChangingRoom] = useState(false);


    useEffect(() => {

        let active = true;

        async function loadPractitionerDetails() {

            setLoading(true);
            setError("");
            setPractitioner(null);
            setMembers([]);

            try {

                // Retrieve the practitioner
                const practitionerResponse =
                    await getPractitionerById(id);

                if (!active) return;

                setPractitioner(practitionerResponse.data);

                // Retrieve associated members
                const membersResponse =
                    await getMembersOfPractitioner(id);

                if (!active) return;

                setMembers(membersResponse.data);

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

        loadPractitionerDetails();

        return () => {
            active = false;
        };

    }, [id]);


    // R9: Load assignment options
    useEffect(() => {
        let active = true;

        async function loadAssignmentOptions() {
            setLoadingOptions(true);
            setAssignmentError("");
            setSuccess("");

            setSelectedMedicalField("");
            setSelectedRoomNumber("");

            setMedicalFields([]);
            setFreeRooms([]);

            try {
                const [fieldsResponse, roomsResponse] =
                    await Promise.all([
                        getAllMedicalFields(),
                        getFreeConsultationRooms(),
                    ]);

                if (!active) return;

                setMedicalFields(fieldsResponse.data);
                setFreeRooms(roomsResponse.data);

            } catch (error) {
                if (active) {
                    setAssignmentError(readError(error));
                }

            } finally {
                if (active) {
                    setLoadingOptions(false);
                }
            }
        }

        loadAssignmentOptions();

        return () => {
            active = false;
        };

    }, [id]);


    async function refreshPractitioner() {
        const response = await getPractitionerById(id);

        setPractitioner(response.data);
    }

    async function refreshFreeRooms() {
        const response = await getFreeConsultationRooms();

        setFreeRooms(response.data);
    }


    async function handleAddMedicalField(event) {
        event.preventDefault();

        setAssignmentError("");
        setSuccess("");

        if (!selectedMedicalField) {
            setAssignmentError("Please select a medical field.");
            return;
        }

        setAddingField(true);

        try {
            const response = await addMedicalFieldToPractitioner(
                id,
                selectedMedicalField
            );

            setSuccess(response.data);

            setSelectedMedicalField("");

            await refreshPractitioner();

        } catch (error) {
            setAssignmentError(readError(error));

        } finally {
            setAddingField(false);
        }
    }


    async function handleChangeConsultationRoom(event) {
        event.preventDefault();

        setAssignmentError("");
        setSuccess("");

        if (!selectedRoomNumber) {
            setAssignmentError(
                "Please select a consultation room."
            );
            return;
        }

        setChangingRoom(true);

        try {
            const response = await changeConsultationRoom(
                id,
                Number(selectedRoomNumber)
            );

            setSuccess(response.data);

            setSelectedRoomNumber("");

            await Promise.all([
                refreshPractitioner(),
                refreshFreeRooms(),
            ]);

        } catch (error) {
            setAssignmentError(readError(error));

        } finally {
            setChangingRoom(false);
        }
    }



    return (
        <div className="space-y-6">

            {/* Back navigation */}
            <Link
                to="/practitioners"
                className="inline-flex items-center gap-2
                 text-sm font-medium text-primary
                 transition-colors hover:underline"
            >
                <ArrowLeft size={18} />
                Back to practitioners
            </Link>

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

            {/* Loading state */}
            {loading && (
                <div
                    className="rounded-2xl border
                   border-slate-200 bg-white
                   p-12 text-center
                   text-sm text-slate-500"
                >
                    Loading practitioner details...
                </div>
            )}

            {!loading && practitioner && (
                <>

                    {/* Practitioner profile */}
                    <section
                        className="flex flex-wrap items-center
                     justify-between gap-5
                     rounded-2xl border
                     border-primary/20 bg-white
                     p-8 shadow-sm"
                    >

                        <div className="flex items-center gap-5">

                            {/* Practitioner initials */}
                            <div
                                className="flex h-20 w-20 shrink-0
                         items-center justify-center
                         rounded-2xl bg-primary-light
                         text-3xl font-bold text-primary"
                            >
                                {practitioner.firstName?.charAt(0)}
                                {practitioner.lastName?.charAt(0)}
                            </div>

                            <div>

                                <h1
                                    className="text-3xl font-bold
                           tracking-wide text-primary"
                                >
                                    {practitioner.firstName}{" "}
                                    {practitioner.lastName}
                                </h1>

                                <p className="mt-2 text-sm text-slate-500">
                                    Practitioner profile
                                </p>

                                <div
                                    className="mt-3 flex items-center
                           gap-2 text-sm text-slate-600"
                                >
                                    <ShieldCheck
                                        size={17}
                                        className="text-primary"
                                    />

                                    License number:{" "}

                                    <span className="font-semibold">
                                        {practitioner.licenseNumber}
                                    </span>
                                </div>

                            </div>
                        </div>

                        <div
                            className="flex h-14 w-14 items-center
                       justify-center rounded-2xl
                       bg-primary-light text-primary"
                        >
                            <Stethoscope size={28} />
                        </div>

                    </section>

                    {/* Information cards */}
                    <div className="grid gap-5 md:grid-cols-3">

                        {/* Consultation room */}
                        <section
                            className="rounded-2xl border
                       border-slate-200 bg-white
                       p-6 shadow-sm"
                        >
                            <div
                                className="flex h-11 w-11 items-center
                         justify-center rounded-xl
                         bg-primary-light text-primary"
                            >
                                <DoorOpen size={23} />
                            </div>

                            <h2
                                className="mt-5 text-sm font-medium
                         text-slate-500"
                            >
                                Consultation room
                            </h2>

                            <p
                                className="mt-2 text-2xl font-bold
                         text-primary"
                            >
                                {practitioner.consultationRoom
                                    ? practitioner.consultationRoom.roomNumber
                                    : "Not assigned"}
                            </p>

                            <p className="mt-2 text-sm text-slate-500">
                                {practitioner.consultationRoom
                                    ? practitioner.consultationRoom.name
                                    : "No consultation room assigned"}
                            </p>

                        </section>

                        {/* Medical fields */}
                        <section
                            className="rounded-2xl border
                       border-slate-200 bg-white
                       p-6 shadow-sm"
                        >
                            <div
                                className="flex h-11 w-11 items-center
                         justify-center rounded-xl
                         bg-primary-light text-primary"
                            >
                                <HeartPulse size={23} />
                            </div>

                            <h2
                                className="mt-5 text-sm font-medium
                         text-slate-500"
                            >
                                Medical fields
                            </h2>

                            <p
                                className="mt-2 text-2xl font-bold
                         text-primary"
                            >
                                {practitioner.medicalFields?.length || 0}
                                {" "}specialties
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2">

                                {practitioner.medicalFields?.length > 0 ? (

                                    practitioner.medicalFields.map((field) => (

                                        <span
                                            key={field.id}
                                            className="rounded-lg
                               bg-primary-light
                               px-3 py-1.5 text-xs
                               font-medium text-primary"
                                        >
                                            {field.name}
                                        </span>

                                    ))

                                ) : (

                                    <p className="text-sm text-slate-500">
                                        No medical fields assigned
                                    </p>

                                )}

                            </div>
                        </section>

                        {/* Associated members */}
                        <section
                            className="rounded-2xl border
                       border-slate-200 bg-white
                       p-6 shadow-sm"
                        >
                            <div
                                className="flex h-11 w-11 items-center
                         justify-center rounded-xl
                         bg-primary-light text-primary"
                            >
                                <Users size={23} />
                            </div>

                            <h2
                                className="mt-5 text-sm font-medium
                         text-slate-500"
                            >
                                Associated members
                            </h2>

                            <p
                                className="mt-2 text-2xl font-bold
                         text-primary"
                            >
                                {error ? "Unavailable" : `${members.length} members`}
                            </p>

                            <p className="mt-2 text-sm text-slate-500">
                                Members of this practitioner
                            </p>

                        </section>

                    </div>


                    {/* R9: Manage practitioner assignments */}
                    <section
                        className="rounded-2xl border border-slate-200
               bg-white p-6 shadow-sm"
                    >

                        {/* Section heading */}
                        <div className="mb-6 flex items-center gap-3">

                            <div
                                className="flex h-11 w-11 shrink-0
                       items-center justify-center
                       rounded-xl bg-primary-light
                       text-primary"
                            >
                                <Settings size={22} />
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold text-slate-800">
                                    Manage practitioner assignments
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Assign medical specialties and update
                                    the consultation room.
                                </p>
                            </div>

                        </div>

                        {/* Success message */}
                        {success && (
                            <div
                                role="status"
                                className="mb-5 flex items-center gap-3
                       rounded-xl border border-green-200
                       bg-green-50 px-4 py-3
                       text-sm text-green-700"
                            >
                                <CheckCircle size={19} />
                                {success}
                            </div>
                        )}

                        {/* Assignment error */}
                        {assignmentError && (
                            <div
                                role="alert"
                                className="mb-5 flex items-center gap-3
                       rounded-xl border border-red-200
                       bg-red-50 px-4 py-3
                       text-sm text-red-600"
                            >
                                <AlertCircle size={19} />
                                {assignmentError}
                            </div>
                        )}

                        <div className="grid gap-6 xl:grid-cols-2">

                            {/* Add medical field */}
                            <form
                                onSubmit={handleAddMedicalField}
                                className="space-y-4 rounded-xl
                       border border-slate-200 p-5"
                            >

                                <div className="flex items-center gap-2">
                                    <HeartPulse
                                        size={21}
                                        className="text-primary"
                                    />

                                    <h3 className="font-semibold text-slate-700">
                                        Medical field
                                    </h3>
                                </div>

                                <div>
                                    <label
                                        htmlFor="medicalField"
                                        className="mb-2 block text-sm
                               font-medium text-slate-600"
                                    >
                                        Select a medical field
                                    </label>

                                    <select
                                        id="medicalField"
                                        value={selectedMedicalField}
                                        onChange={(event) =>
                                            setSelectedMedicalField(
                                                event.target.value
                                            )
                                        }
                                        disabled={
                                            loadingOptions ||
                                            addingField ||
                                            changingRoom
                                        }
                                        required
                                        className="w-full rounded-xl border
                               border-slate-200 bg-white
                               px-4 py-3 text-sm text-slate-700
                               outline-none transition-all
                               focus:border-primary
                               focus:ring-2 focus:ring-primary/20
                               disabled:opacity-50"
                                    >

                                        <option value="">
                                            {loadingOptions
                                                ? "Loading medical fields..."
                                                : "Select a medical field"}
                                        </option>

                                        {medicalFields.map((field) => (
                                            <option
                                                key={field.id}
                                                value={field.id}
                                            >
                                                {field.name}
                                            </option>
                                        ))}

                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    disabled={
                                        loadingOptions ||
                                        addingField ||
                                        changingRoom ||
                                        !selectedMedicalField
                                    }
                                    className="inline-flex w-full items-center
                           justify-center gap-2 rounded-xl
                           bg-primary px-5 py-3 text-sm
                           font-semibold text-white shadow-sm
                           transition-all hover:opacity-90
                           disabled:cursor-not-allowed
                           disabled:opacity-50"
                                >
                                    <Plus size={18} />

                                    {addingField
                                        ? "Adding medical field..."
                                        : "Add medical field"}
                                </button>

                            </form>

                            {/* Change consultation room */}
                            <form
                                onSubmit={handleChangeConsultationRoom}
                                className="space-y-4 rounded-xl
                       border border-slate-200 p-5"
                            >

                                <div className="flex items-center gap-2">
                                    <DoorOpen
                                        size={21}
                                        className="text-primary"
                                    />

                                    <h3 className="font-semibold text-slate-700">
                                        Consultation room
                                    </h3>
                                </div>

                                <div>
                                    <label
                                        htmlFor="consultationRoom"
                                        className="mb-2 block text-sm
                               font-medium text-slate-600"
                                    >
                                        Select a free consultation room
                                    </label>

                                    <select
                                        id="consultationRoom"
                                        value={selectedRoomNumber}
                                        onChange={(event) =>
                                            setSelectedRoomNumber(
                                                event.target.value
                                            )
                                        }
                                        disabled={
                                            loadingOptions ||
                                            addingField ||
                                            changingRoom ||
                                            freeRooms.length === 0
                                        }
                                        required
                                        className="w-full rounded-xl border
                               border-slate-200 bg-white
                               px-4 py-3 text-sm text-slate-700
                               outline-none transition-all
                               focus:border-primary
                               focus:ring-2 focus:ring-primary/20
                               disabled:opacity-50"
                                    >

                                        <option value="">
                                            {loadingOptions
                                                ? "Loading consultation rooms..."
                                                : freeRooms.length === 0
                                                    ? "No free consultation rooms"
                                                    : "Select a consultation room"}
                                        </option>

                                        {freeRooms.map((room) => (
                                            <option
                                                key={room.id}
                                                value={room.roomNumber}
                                            >
                                                Room {room.roomNumber} - {room.name}
                                            </option>
                                        ))}

                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    disabled={
                                        loadingOptions ||
                                        addingField ||
                                        changingRoom ||
                                        !selectedRoomNumber
                                    }
                                    className="inline-flex w-full items-center
                           justify-center gap-2 rounded-xl
                           bg-primary px-5 py-3 text-sm
                           font-semibold text-white shadow-sm
                           transition-all hover:opacity-90
                           disabled:cursor-not-allowed
                           disabled:opacity-50"
                                >
                                    <ArrowLeftRight size={18} />

                                    {changingRoom
                                        ? "Changing consultation room..."
                                        : "Change consultation room"}
                                </button>

                            </form>

                        </div>

                    </section>


                    {/* Members table */}
                    <section
                        className="overflow-hidden rounded-2xl
                     border border-slate-200 bg-white"
                    >

                        <div
                            className="flex items-center gap-3
                       border-b border-slate-100
                       px-6 py-5"
                        >
                            <Users
                                size={21}
                                className="text-primary"
                            />

                            <h2
                                className="text-lg font-semibold
                         text-slate-800"
                            >
                                Members of this practitioner
                            </h2>
                        </div>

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
                                        <th className="px-6 py-4">Member number</th>
                                        <th className="px-6 py-4">Phone</th>
                                        <th className="px-6 py-4">Email</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">

                                    {error ? (

                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="px-6 py-12 text-center
                                 text-slate-500"
                                            >
                                                Unable to load associated members.
                                            </td>
                                        </tr>

                                    ) : members.length === 0 ? (

                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="px-6 py-12 text-center
                                 text-slate-500"
                                            >
                                                No members associated with this
                                                practitioner.
                                            </td>
                                        </tr>

                                    ) : (

                                        members.map((member, index) => (

                                            <tr
                                                key={member.id}
                                                className="text-slate-700
                                 transition-colors
                                 hover:bg-slate-50"
                                            >

                                                <td className="px-6 py-4 text-slate-500">
                                                    {index + 1}
                                                </td>

                                                <td className="px-6 py-4 font-medium">
                                                    {member.firstName}
                                                </td>

                                                <td className="px-6 py-4">
                                                    {member.lastName}
                                                </td>

                                                <td className="px-6 py-4">
                                                    {member.memberNumber}
                                                </td>

                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {member.phone}
                                                </td>

                                                <td className="px-6 py-4">
                                                    {member.email}
                                                </td>

                                            </tr>

                                        ))

                                    )}


                                </tbody>
                            </table>
                        </div>

                    </section>

                </>
            )}

        </div>
    );

}
