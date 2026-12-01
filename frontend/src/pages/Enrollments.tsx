import { Button } from "@/components/ui/button";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

import {
    UserPlus,
    Search,
    ClipboardList,
    Trash2,
    Pencil,
    CalendarDays,
    User,
    BriefcaseBusiness,
    HardHat,
    ClipboardCheck,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/Store/store";
import {
    getAllEnrollments,
    updateEnrollmentStatus,
    removeFarmerFromProgram,
    getMyEnrollments,
} from "@/Slices/programFarmerSlice";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Enrollments = () => {

    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState("");

    const enrollments = useSelector(
        (state: any) => state.programFarmers.enrollments
    );


    const loading = useSelector(
        (state: any) => state.programFarmers.loading
    );

    const user = useSelector(
        (state: any) => state.auth.user
    )

    const isTechnician = user?.type === "TECHNICIAN"

    const filteredEnrollments = enrollments.filter((enrollment: any) => {

        const search = searchTerm.toLowerCase();

        return (
            String(enrollment.farmerName || "").toLowerCase().includes(search) ||
            String(enrollment.farmerId || "").toLowerCase().includes(search) ||
            String(enrollment.programName || "").toLowerCase().includes(search) ||
            String(enrollment.technicianName || "").toLowerCase().includes(search)
        );
    });

    const handleDelete = async (id: number) => {

        const enrollment = enrollments.find(
            (item: any) => item.id === id
        );

        if (!enrollment) return;

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this enrollment?"
        );

        if (!confirmDelete) return;

        console.log("FULL ENROLLMENT:", enrollment);
        console.log("Program DB ID:", enrollment.programDBId);
        console.log("Farmer DB ID:", enrollment.famerDBId);

        if (
            !enrollment.programDBId ||
            !enrollment.famerDBId
        ) {
            console.error("Program ID or Farmer ID is missing");
            return;
        }

        try {

            await dispatch(
                removeFarmerFromProgram({
                    program_id: Number(enrollment.programDBId),
                    farmer_id: Number(enrollment.famerDBId),
                })
            ).unwrap();

            toast.success("Enrollment deleted successfully");

            dispatch(isTechnician ? getMyEnrollments() : getAllEnrollments());

        } catch (err: any) {

            console.error("Failed to delete Enrollment:", err);

            toast.error("Failed to delete enrollment");
        }
    };

    const handleEnrollmentDetails = async (id: number) => {
        navigate(`/program-farmers/enrollment/${id}`);
    }

    const handleStatusUpdate = (id: number) => {

        const enrollment = enrollments.find(
            (item: any) => item.id === id
        );

        if (!enrollment) return;

        const newStatus =
            enrollment.status === "Active"
                ? "Completed"
                : enrollment.status === "Completed"
                    ? "Cancelled"
                    : "Active";

        dispatch(
            updateEnrollmentStatus({
                id,
                enrollmentStatus: newStatus,
            })
        );
    };

    useEffect(() => {

        if (isTechnician) {
            dispatch(getMyEnrollments());
        } else {
            dispatch(getAllEnrollments());
        }

    }, [dispatch, isTechnician]);

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-22 ml-54 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl">

                {/* Header */}

                <div className="mb-8 flex flex-col gap-5">

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div>

                            <div className="flex items-center gap-3">

                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">

                                    <ClipboardCheck className="h-5 w-5 text-blue-600" />

                                </div>

                                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                                    Enrollments
                                </h1>

                            </div>

                            <p className="mt-2 text-sm text-slate-500">
                                Manage farmer enrollments and their program status.
                            </p>

                        </div>

                        {(isTechnician) && (
                            <Button
                                type="button"
                                className="
                                h-10
                                rounded-lg
                                bg-[#1F4E79]
                                px-5
                                text-sm
                                font-semibold
                                text-white
                                shadow-sm
                                transition-all
                                hover:bg-[#173A5C]
                                hover:shadow-md
                                active:scale-95
                            "
                                onClick={() => navigate("/enrollFarmer")}
                            >
                                <UserPlus className="mr-2 h-4 w-4" />
                                Enroll Farmer
                            </Button>
                        )}


                    </div>

                    {/* Search */}

                    <div className="relative w-full max-w-md">

                        <Search
                            className="
                                absolute
                                left-3
                                top-1/2
                                h-4
                                w-4
                                -translate-y-1/2
                                text-slate-400
                            "
                        />

                        <Input
                            type="text"
                            placeholder="Search by farmer, program or technician"
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                            className="
                                h-10
                                rounded-lg
                                border-slate-200
                                bg-white
                                pl-10
                                shadow-sm
                                focus-visible:ring-1
                                focus-visible:ring-blue-500
                            "
                        />

                    </div>

                </div>

                <Separator className="mb-8" />

                {/* Enrollment Table */}

                <Card className="overflow-hidden border-slate-200 bg-white shadow-sm">

                    <CardHeader className="border-b border-slate-100 px-6 py-5">

                        <div className="flex items-center justify-between">

                            <div>

                                <CardTitle className="text-lg font-semibold text-slate-900">
                                    Enrollment Records
                                </CardTitle>

                                <CardDescription className="mt-1">
                                    View and manage all farmer program enrollments.
                                </CardDescription>

                            </div>

                            {/* Record Count */}

                            {!loading && (
                                <div className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700">
                                    {filteredEnrollments.length} Records
                                </div>
                            )}

                            {loading && (
                                <Skeleton className="h-7 w-20 rounded-full" />
                            )}

                        </div>

                    </CardHeader>

                    <CardContent className="p-0">

                        {/* Loading Skeleton */}

                        {loading ? (

                            <div className="overflow-x-auto">

                                <table className="w-full min-w-250">

                                    <thead>

                                        <tr className="border-b border-slate-200 bg-slate-50">

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                Farmer
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                Program
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                Technician
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                Enrollment Date
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                Status
                                            </th>

                                            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                Actions
                                            </th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {Array.from({ length: 5 }).map((_, index) => (

                                            <tr
                                                key={index}
                                                className="border-b border-slate-100"
                                            >

                                                {/* Farmer */}

                                                <td className="px-6 py-4">

                                                    <div className="flex items-center gap-3">

                                                        <Skeleton className="h-9 w-9 rounded-full" />

                                                        <div className="space-y-2">

                                                            <Skeleton className="h-4 w-28" />

                                                            <Skeleton className="h-3 w-14" />

                                                        </div>

                                                    </div>

                                                </td>

                                                {/* Program */}

                                                <td className="px-6 py-4">

                                                    <div className="flex items-center gap-2">

                                                        <Skeleton className="h-4 w-4 rounded" />

                                                        <Skeleton className="h-4 w-36" />

                                                    </div>

                                                </td>

                                                {/* Technician */}

                                                <td className="px-6 py-4">

                                                    <div className="flex items-center gap-2">

                                                        <Skeleton className="h-4 w-4 rounded" />

                                                        <Skeleton className="h-4 w-24" />

                                                    </div>

                                                </td>

                                                {/* Date */}

                                                <td className="px-6 py-4">

                                                    <div className="flex items-center gap-2">

                                                        <Skeleton className="h-4 w-4 rounded" />

                                                        <Skeleton className="h-4 w-24" />

                                                    </div>

                                                </td>

                                                {/* Status */}

                                                <td className="px-6 py-4">

                                                    <Skeleton className="h-6 w-20 rounded-full" />

                                                </td>

                                                {/* Actions */}

                                                <td className="px-6 py-4">

                                                    <div className="flex justify-end gap-2">

                                                        <Skeleton className="h-8 w-20 rounded-md" />

                                                        <Skeleton className="h-8 w-9 rounded-md" />

                                                    </div>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        ) : filteredEnrollments.length === 0 ? (

                            /* Empty State */

                            <div className="flex flex-col items-center justify-center py-16">

                                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">

                                    <ClipboardList className="h-7 w-7 text-blue-600" />

                                </div>

                                <h3 className="text-lg font-semibold text-slate-900">
                                    No Enrollments Found
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                    No enrollment records match your search.
                                </p>

                            </div>

                        ) : (

                            /* Enrollment Records */

                            <div className="overflow-x-auto">

                                <table className="w-full min-w-250">

                                    <thead>

                                        <tr className="border-b border-slate-200 bg-slate-50">

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                Farmer
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                Program
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                Technician
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                Enrollment Date
                                            </th>

                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                Status
                                            </th>

                                            {isTechnician && (
                                                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                                                    Actions
                                                </th>
                                            )}


                                        </tr>

                                    </thead>

                                    <tbody>

                                        {filteredEnrollments.map(
                                            (enrollment: any, index: number) => (

                                                <tr
                                                    key={enrollment.id}
                                                    onClick={(e) => {
                                                        handleEnrollmentDetails(enrollment.id)
                                                    }}
                                                    className={`
                                                        transition-colors
                                                        hover:bg-slate-50
                                                        ${index !==
                                                            filteredEnrollments.length - 1
                                                            ? "border-b border-slate-100"
                                                            : ""
                                                        }
                                                    `}
                                                >

                                                    {/* Farmer */}

                                                    <td className="px-6 py-4">

                                                        <div className="flex items-center gap-3">

                                                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50">

                                                                <User className="h-4 w-4 text-blue-600" />

                                                            </div>

                                                            <div>

                                                                <p className="text-sm font-semibold text-slate-900">
                                                                    {enrollment.farmerName}
                                                                </p>

                                                                <p className="text-xs text-slate-500">
                                                                    {enrollment.farmerId}
                                                                </p>

                                                            </div>

                                                        </div>

                                                    </td>

                                                    {/* Program */}

                                                    <td className="px-6 py-4">

                                                        <div className="flex items-center gap-2">

                                                            <BriefcaseBusiness className="h-4 w-4 text-slate-400" />

                                                            <span className="text-sm font-medium text-slate-700">
                                                                {enrollment.programName}
                                                            </span>

                                                        </div>

                                                    </td>

                                                    {/* Technician */}

                                                    <td className="px-6 py-4">

                                                        <div className="flex items-center gap-2">

                                                            <HardHat className="h-4 w-4 text-slate-400" />

                                                            <span className="text-sm text-slate-700">
                                                                {enrollment.technicianName}
                                                            </span>

                                                        </div>

                                                    </td>

                                                    {/* Date */}

                                                    <td className="px-6 py-4">

                                                        <div className="flex items-center gap-2">

                                                            <CalendarDays className="h-4 w-4 text-slate-400" />

                                                            <span className="text-sm text-slate-700">
                                                                {enrollment.enrollmentDate}
                                                            </span>

                                                        </div>

                                                    </td>

                                                    {/* Status */}

                                                    <td className="px-6 py-4">

                                                        <span
                                                            className={`
                                                                inline-flex
                                                                rounded-full
                                                                px-3
                                                                py-1
                                                                text-xs
                                                                font-semibold
                                                                ${enrollment.status ===
                                                                    "Active"
                                                                    ? "bg-green-50 text-green-700"
                                                                    : enrollment.status ===
                                                                        "Completed"
                                                                        ? "bg-blue-50 text-blue-700"
                                                                        : "bg-red-50 text-red-700"
                                                                }
                                                            `}
                                                        >
                                                            {enrollment.status}
                                                        </span>

                                                    </td>

                                                    {/* Actions */}

                                                    {(isTechnician) && (
                                                        <td className="px-6 py-4">

                                                            <div className="flex justify-end gap-2">

                                                                <Button
                                                                    type="button"
                                                                    variant="outline"
                                                                    size="sm"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation(),
                                                                            handleStatusUpdate(
                                                                                enrollment.id
                                                                            )
                                                                    }
                                                                    }
                                                                    className="
                                                                    h-8
                                                                    border-slate-200
                                                                    text-slate-600
                                                                    hover:bg-slate-100
                                                                "
                                                                >

                                                                    <Pencil className="mr-1.5 h-3.5 w-3.5" />

                                                                    Status

                                                                </Button>

                                                                <Button
                                                                    type="button"
                                                                    variant="outline"
                                                                    size="sm"
                                                                    onClick={() =>
                                                                        handleDelete(
                                                                            enrollment.id
                                                                        )
                                                                    }
                                                                    className="
                                                                    h-8
                                                                    border-red-200
                                                                    text-red-600
                                                                    hover:bg-red-50
                                                                    hover:text-red-700
                                                                "
                                                                >

                                                                    <Trash2 className="h-3.5 w-3.5" />

                                                                </Button>

                                                            </div>

                                                        </td>
                                                    )}

                                                </tr>

                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </CardContent>

                </Card>

            </div>

        </div>
    );
};

export default Enrollments;
