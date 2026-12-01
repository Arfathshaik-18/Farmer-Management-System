import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

import {
    UserPlus,
    User,
    BriefcaseBusiness,
    MapPin,
    Phone,
    ArrowLeft,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

import AccessDenied from "./AccessDenied";

import { getFarmers } from "@/Slices/farmerSlice";
import { getPrograms } from "@/Slices/programSlice";
import {
    getProgramFarmers,
    addProgramFarmer,
} from "@/Slices/programFarmerSlice";

import type { AppDispatch } from "@/Store/store";

const EnrollFarmer = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    // ---------------------------------------
    // Form state
    // ---------------------------------------

    const [programId, setProgramId] = useState<number | "">("");
    const [farmerId, setFarmerId] = useState<number | "">("");
    const [status, setStatus] = useState("Active");

    const [submitting, setSubmitting] = useState(false);

    // ---------------------------------------
    // Redux state
    // ---------------------------------------

    const farmers = useSelector(
        (state: any) => state.farmers.farmers
    );

    const programs = useSelector(
        (state: any) => state.programs.programs
    );

    const programFarmers = useSelector(
        (state: any) => state.programFarmers.programFarmers
    );

    const farmersLoading = useSelector(
        (state: any) => state.farmers.loading
    );

    const programsLoading = useSelector(
        (state: any) => state.programs.loading
    );

    const programFarmersLoading = useSelector(
        (state: any) => state.programFarmers.loading
    );

    const user = useSelector(
        (state : any) => state.auth.user
    )

    const loading =
        farmersLoading ||
        programsLoading;

    // ---------------------------------------
    // Load farmers and programs
    // ---------------------------------------

    useEffect(() => {

        dispatch(getPrograms());
        dispatch(getFarmers());

    }, [dispatch]);

    // ---------------------------------------
    // Load farmers already enrolled
    // when program changes
    // ---------------------------------------

    useEffect(() => {

        if (programId) {

            setFarmerId("");

            dispatch(
                getProgramFarmers(Number(programId))
            );
        }

    }, [programId, dispatch]);

    // ---------------------------------------
    // Find active farmers who are NOT
    // already enrolled in selected program
    // ---------------------------------------

    const availableFarmers = useMemo(() => {

        if (!programId) {
            return [];
        }

        const enrolledFarmerIds = programFarmers.map(
            (item: any) =>
                Number(
                    item.farmer?.id ??
                    item.farmer_id ??
                    item.famerDBId
                )
        );

        return farmers.filter((farmer: any) => {

            const isActive =
                farmer.status === "Active";

            const isAlreadyEnrolled =
                enrolledFarmerIds.includes(
                    Number(farmer.id)
                );

            return isActive && !isAlreadyEnrolled;
        });

    }, [
        farmers,
        programFarmers,
        programId,
    ]);

    // ---------------------------------------
    // Selected farmer details
    // ---------------------------------------

    const selectedFarmer = useMemo(() => {

        if (!farmerId) {
            return null;
        }

        return (
            farmers.find(
                (farmer: any) =>
                    Number(farmer.id) === Number(farmerId)
            ) || null
        );

    }, [farmers, farmerId]);

    // ---------------------------------------
    // Selected program
    // ---------------------------------------

    const selectedProgram = useMemo(() => {

        if (!programId) {
            return null;
        }

        return (
            programs.find(
                (program: any) =>
                    Number(program.id) === Number(programId)
            ) || null
        );

    }, [programs, programId]);

    // ---------------------------------------
    // Submit enrollment
    // ---------------------------------------

    const handleSubmit = async (e: any) => {

        e.preventDefault();

        if (!programId) {
            toast.error("Please select a program");
            return;
        }

        if (!farmerId) {
            toast.error("Please select a farmer");
            return;
        }

        setSubmitting(true);

        try {

            await dispatch(
                addProgramFarmer({
                    programId: Number(programId),
                    farmerId: Number(farmerId),
                })
            ).unwrap();

            toast.success(
                "Farmer enrolled successfully"
            );

            await dispatch(
                getProgramFarmers(Number(programId))
            );

            setProgramId("");
            setFarmerId("");
            setStatus("Active");

            navigate("/enrollments");

        } catch (error: any) {

            console.error(
                "Enrollment failed:",
                error
            );

            toast.error(
                error?.message ||
                error ||
                "Failed to enroll farmer"
            );

        } finally {

            setSubmitting(false);
        }
    };

    // ---------------------------------------
    // Cancel
    // ---------------------------------------

    const handleCancel = () => {
        navigate("/enrollments");
    };

    if (user.role !== "Technician") {
    return <AccessDenied />;
  }

    return (

        <div className="min-h-screen bg-slate-50 px-4 py-22 ml-54 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-4xl">

                {/* Header */}

                <div className="mb-8">

                    <Button
                        type="button"
                        variant="ghost"
                        className="mb-4 -ml-2 text-slate-600"
                        onClick={handleCancel}
                        disabled={submitting}
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />

                        Back to Enrollments
                    </Button>

                    <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50">

                            <UserPlus className="h-5 w-5 text-blue-600" />

                        </div>

                        <div>

                            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                                Enroll Farmer
                            </h1>

                            <p className="mt-1 text-sm text-slate-500">
                                Enroll a farmer into a program.
                            </p>

                        </div>

                    </div>

                </div>

                {/* Form Card */}

                <Card className="border-slate-200 bg-white shadow-sm">

                    <CardHeader className="px-6 py-5">

                        <CardTitle className="text-lg">
                            Enrollment Details
                        </CardTitle>

                        <CardDescription>
                            Select a program and farmer to create
                            a new enrollment.
                        </CardDescription>

                    </CardHeader>

                    <Separator />

                    <CardContent className="px-6 py-6">

                        {loading ? (

                            /* -------------------------------- */
                            /* Loading Skeleton */
                            /* -------------------------------- */

                            <div className="space-y-6">

                                {/* Program Skeleton */}

                                <div className="space-y-2">

                                    <Skeleton className="h-4 w-20" />

                                    <Skeleton className="h-10 w-full rounded-md" />

                                </div>

                                {/* Farmer Skeleton */}

                                <div className="space-y-2">

                                    <Skeleton className="h-4 w-20" />

                                    <Skeleton className="h-10 w-full rounded-md" />

                                </div>

                                {/* Farmer Details Skeleton */}

                                <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">

                                    <div className="mb-4 flex items-center gap-2">

                                        <Skeleton className="h-4 w-4 rounded" />

                                        <Skeleton className="h-4 w-28" />

                                    </div>

                                    <div className="grid gap-5 sm:grid-cols-2">

                                        <div className="space-y-2">
                                            <Skeleton className="h-3 w-16" />
                                            <Skeleton className="h-4 w-20" />
                                        </div>

                                        <div className="space-y-2">
                                            <Skeleton className="h-3 w-12" />
                                            <Skeleton className="h-4 w-28" />
                                        </div>

                                        <div className="space-y-2">
                                            <Skeleton className="h-3 w-12" />
                                            <Skeleton className="h-4 w-28" />
                                        </div>

                                        <div className="space-y-2">
                                            <Skeleton className="h-3 w-14" />
                                            <Skeleton className="h-4 w-24" />
                                        </div>

                                        <div className="space-y-2 sm:col-span-2">
                                            <Skeleton className="h-3 w-16" />
                                            <Skeleton className="h-4 w-full" />
                                        </div>

                                    </div>

                                </div>

                                {/* Program Details Skeleton */}

                                <div className="rounded-lg border border-slate-200 bg-white p-5">

                                    <div className="mb-3 flex items-center gap-2">

                                        <Skeleton className="h-4 w-4 rounded" />

                                        <Skeleton className="h-4 w-32" />

                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">

                                        <div className="space-y-2">
                                            <Skeleton className="h-3 w-16" />
                                            <Skeleton className="h-4 w-36" />
                                        </div>

                                        <div className="space-y-2">
                                            <Skeleton className="h-3 w-12" />
                                            <Skeleton className="h-4 w-16" />
                                        </div>

                                        <div className="space-y-2">
                                            <Skeleton className="h-3 w-20" />
                                            <Skeleton className="h-4 w-24" />
                                        </div>

                                        <div className="space-y-2">
                                            <Skeleton className="h-3 w-16" />
                                            <Skeleton className="h-4 w-24" />
                                        </div>

                                    </div>

                                </div>

                                {/* Status Skeleton */}

                                <div className="space-y-2">

                                    <Skeleton className="h-4 w-32" />

                                    <Skeleton className="h-10 w-full rounded-md" />

                                </div>

                                <Separator />

                                {/* Buttons Skeleton */}

                                <div className="flex justify-end gap-3">

                                    <Skeleton className="h-10 w-20 rounded-md" />

                                    <Skeleton className="h-10 w-32 rounded-md" />

                                </div>

                            </div>

                        ) : (

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-6"
                            >

                                {/* -------------------------------- */}
                                {/* Program */}
                                {/* -------------------------------- */}

                                <div className="space-y-2">

                                    <Label htmlFor="program">
                                        Program
                                    </Label>

                                    <div className="relative">

                                        <BriefcaseBusiness className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                        <select
                                            id="program"
                                            value={programId}
                                            onChange={(e) => {

                                                const value =
                                                    e.target.value;

                                                setProgramId(
                                                    value
                                                        ? Number(value)
                                                        : ""
                                                );

                                            }}
                                            className="h-10 w-full rounded-md border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                            required
                                            disabled={submitting}
                                        >

                                            <option value="">
                                                Select program
                                            </option>

                                            {programs
                                                .filter(
                                                    (program: any) =>
                                                        program.status ===
                                                        "Active"
                                                )
                                                .map(
                                                    (program: any) => (

                                                        <option
                                                            key={program.id}
                                                            value={program.id}
                                                        >
                                                            {
                                                                program.programName
                                                            }
                                                        </option>

                                                    )
                                                )}

                                        </select>

                                    </div>

                                </div>

                                {/* -------------------------------- */}
                                {/* Farmer */}
                                {/* -------------------------------- */}

                                <div className="space-y-2">

                                    <Label htmlFor="farmer">
                                        Farmer
                                    </Label>

                                    <div className="relative">

                                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                        <select
                                            id="farmer"
                                            value={farmerId}
                                            onChange={(e) => {

                                                const value =
                                                    e.target.value;

                                                setFarmerId(
                                                    value
                                                        ? Number(value)
                                                        : ""
                                                );

                                            }}
                                            disabled={
                                                !programId ||
                                                programFarmersLoading ||
                                                submitting
                                            }
                                            required
                                            className="h-10 w-full rounded-md border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-slate-100"
                                        >

                                            <option value="">

                                                {!programId
                                                    ? "Select program first"
                                                    : programFarmersLoading
                                                        ? "Loading farmers..."
                                                        : availableFarmers.length === 0
                                                            ? "No available farmers"
                                                            : "Select farmer"}

                                            </option>

                                            {availableFarmers.map(
                                                (farmer: any) => (

                                                    <option
                                                        key={farmer.id}
                                                        value={farmer.id}
                                                    >
                                                        {farmer.farmerId} -{" "}
                                                        {farmer.fullName}
                                                    </option>

                                                )
                                            )}

                                        </select>

                                    </div>

                                    {/* No farmers message */}

                                    {programId &&
                                        !programFarmersLoading &&
                                        availableFarmers.length === 0 && (

                                            <p className="text-xs text-amber-600">
                                                All active farmers are
                                                already enrolled in this
                                                program.
                                            </p>

                                        )}

                                </div>

                                {/* -------------------------------- */}
                                {/* Farmer Details */}
                                {/* -------------------------------- */}

                                {selectedFarmer && (

                                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">

                                        <div className="mb-4 flex items-center gap-2">

                                            <User className="h-4 w-4 text-blue-600" />

                                            <h3 className="text-sm font-semibold text-slate-900">
                                                Farmer Details
                                            </h3>

                                        </div>

                                        <div className="grid gap-5 sm:grid-cols-2">

                                            <div>

                                                <p className="text-xs text-slate-500">
                                                    Farmer ID
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-slate-800">
                                                    {
                                                        selectedFarmer.farmerId
                                                    }
                                                </p>

                                            </div>

                                            <div>

                                                <p className="text-xs text-slate-500">
                                                    Name
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-slate-800">
                                                    {
                                                        selectedFarmer.fullName
                                                    }
                                                </p>

                                            </div>

                                            <div>

                                                <p className="text-xs text-slate-500">
                                                    Phone
                                                </p>

                                                <div className="mt-1 flex items-center gap-2">

                                                    <Phone className="h-3.5 w-3.5 text-slate-400" />

                                                    <p className="text-sm text-slate-700">
                                                        {
                                                            selectedFarmer.mobileNumber
                                                        }
                                                    </p>

                                                </div>

                                            </div>

                                            <div>

                                                <p className="text-xs text-slate-500">
                                                    Village
                                                </p>

                                                <div className="mt-1 flex items-center gap-2">

                                                    <MapPin className="h-3.5 w-3.5 text-slate-400" />

                                                    <p className="text-sm text-slate-700">
                                                        {
                                                            selectedFarmer.village
                                                        }
                                                    </p>

                                                </div>

                                            </div>

                                            <div className="sm:col-span-2">

                                                <p className="text-xs text-slate-500">
                                                    Address
                                                </p>

                                                <p className="mt-1 text-sm text-slate-700">
                                                    {
                                                        selectedFarmer.address ||
                                                        "Not available"
                                                    }
                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                )}

                                {/* -------------------------------- */}
                                {/* Selected Program Details */}
                                {/* -------------------------------- */}

                                {selectedProgram && (

                                    <div className="rounded-lg border border-slate-200 bg-white p-5">

                                        <div className="mb-3 flex items-center gap-2">

                                            <BriefcaseBusiness className="h-4 w-4 text-blue-600" />

                                            <h3 className="text-sm font-semibold text-slate-900">
                                                Program Details
                                            </h3>

                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2">

                                            <div>

                                                <p className="text-xs text-slate-500">
                                                    Program
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-slate-800">
                                                    {
                                                        selectedProgram.programName
                                                    }
                                                </p>

                                            </div>

                                            <div>

                                                <p className="text-xs text-slate-500">
                                                    Status
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-slate-800">
                                                    {
                                                        selectedProgram.status
                                                    }
                                                </p>

                                            </div>

                                            <div>

                                                <p className="text-xs text-slate-500">
                                                    Start Date
                                                </p>

                                                <p className="mt-1 text-sm text-slate-700">
                                                    {
                                                        selectedProgram.startDate
                                                            ? new Date(
                                                                selectedProgram.startDate
                                                            ).toLocaleDateString()
                                                            : "Not available"
                                                    }
                                                </p>

                                            </div>

                                            <div>

                                                <p className="text-xs text-slate-500">
                                                    End Date
                                                </p>

                                                <p className="mt-1 text-sm text-slate-700">
                                                    {
                                                        selectedProgram.endDate
                                                            ? new Date(
                                                                selectedProgram.endDate
                                                            ).toLocaleDateString()
                                                            : "Not available"
                                                    }
                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                )}

                                {/* -------------------------------- */}
                                {/* Enrollment Status */}
                                {/* -------------------------------- */}

                                <div className="space-y-2">

                                    <Label htmlFor="status">
                                        Enrollment Status
                                    </Label>

                                    <select
                                        id="status"
                                        value={status}
                                        onChange={(e) =>
                                            setStatus(e.target.value)
                                        }
                                        disabled={submitting}
                                        className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                    >

                                        <option value="Active">
                                            Active
                                        </option>

                                        <option value="Completed">
                                            Completed
                                        </option>

                                        <option value="Cancelled">
                                            Cancelled
                                        </option>

                                    </select>

                                </div>

                                <Separator />

                                {/* -------------------------------- */}
                                {/* Actions */}
                                {/* -------------------------------- */}

                                <div className="flex justify-end gap-3">

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleCancel}
                                        disabled={submitting}
                                    >
                                        Cancel
                                    </Button>

                                    <Button
                                        type="submit"
                                        disabled={
                                            submitting ||
                                            !programId ||
                                            !farmerId ||
                                            availableFarmers.length === 0
                                        }
                                        className="bg-[#1F4E79] px-6 text-white hover:bg-[#173A5C]"
                                    >

                                        <UserPlus className="mr-2 h-4 w-4" />

                                        {submitting
                                            ? "Enrolling..."
                                            : "Enroll Farmer"}

                                    </Button>

                                </div>

                            </form>

                        )}

                    </CardContent>

                </Card>

            </div>

        </div>
    );
};

export default EnrollFarmer;
