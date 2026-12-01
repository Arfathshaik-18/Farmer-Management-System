import {
    ArrowLeft,
    Search,
    Sprout,
    ClipboardList
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Skeleton } from "@/components/ui/skeleton";

import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/Store/store";

import { getProgram } from "@/Slices/programSlice";
import { getProgramFarmers } from "@/Slices/programFarmerSlice";


const ProgramFarmer = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const { id } = useParams();

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);


    // ---------------------------------------
    // Redux state
    // ---------------------------------------

    const program = useSelector(
        (state: RootState) => state.programs.program
    );

    const programFarmers = useSelector(
        (state: RootState) =>
            state.programFarmers.programFarmers
    );


    // ---------------------------------------
    // Load program and enrolled farmers
    // ---------------------------------------

    useEffect(() => {

        if (!id) return;

        const loadProgram = async () => {

            setLoading(true);

            try {

                await Promise.all([
                    dispatch(
                        getProgram(Number(id))
                    ).unwrap(),

                    dispatch(
                        getProgramFarmers(Number(id))
                    ).unwrap(),
                ]);

            } catch (error) {

                console.error(
                    "Program Farmer loading error:",
                    error
                );

            } finally {

                setLoading(false);

            }

        };

        loadProgram();

    }, [id, dispatch]);


    // ---------------------------------------
    // Filter enrolled farmers
    // ---------------------------------------

    const filteredProgramFarmers =
        programFarmers?.filter((item: any) => {

            const name =
                item.farmer?.fullName
                    ?.toLowerCase() || "";

            const mobile =
                item.farmer?.mobileNumber
                    ?.toString() || "";

            const searchValue =
                search.toLowerCase();

            return (
                name.includes(searchValue) ||
                mobile.includes(searchValue)
            );

        }) || [];


    // ---------------------------------------
    // Loading Skeleton
    // ---------------------------------------

    if (loading) {

        return (

            <div className="min-h-screen bg-slate-50 px-5 py-20 md:ml-55 md:px-12">

                {/* Page Header Skeleton */}

                <div className="mb-8 flex items-center gap-3">

                    <Skeleton className="h-10 w-10 rounded-md" />

                    <div className="space-y-2">

                        <Skeleton className="h-8 w-64" />

                        <Skeleton className="h-4 w-96 max-w-full" />

                    </div>

                </div>


                {/* Program Details Skeleton */}

                <Card className="mb-6 border-slate-200 shadow-sm">

                    <CardHeader className="border-b bg-white">

                        <div className="flex items-center gap-3">

                            <Skeleton className="h-10 w-10 rounded-lg" />

                            <div className="space-y-2">

                                <Skeleton className="h-5 w-48" />

                                <Skeleton className="h-4 w-72" />

                            </div>

                        </div>

                    </CardHeader>

                    <CardContent className="p-6">

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

                            <div className="space-y-2">

                                <Skeleton className="h-3 w-24" />

                                <Skeleton className="h-5 w-40" />

                            </div>

                            <div className="space-y-2">

                                <Skeleton className="h-3 w-20" />

                                <Skeleton className="h-5 w-32" />

                            </div>

                            <div className="space-y-2">

                                <Skeleton className="h-3 w-16" />

                                <Skeleton className="h-7 w-20 rounded-full" />

                            </div>

                        </div>

                    </CardContent>

                </Card>


                {/* Farmers Skeleton */}

                <Card className="border-slate-200 shadow-sm">

                    <CardHeader className="border-b bg-white">

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                            <div className="space-y-2">

                                <Skeleton className="h-5 w-40" />

                                <Skeleton className="h-4 w-72" />

                            </div>

                            <Skeleton className="h-14 w-24 rounded-lg" />

                        </div>

                    </CardHeader>

                    <CardContent className="p-6">

                        {/* Search Skeleton */}

                        <Skeleton className="mb-6 h-10 w-full max-w-md" />

                        {/* Farmer Rows Skeleton */}

                        <div className="space-y-3">

                            {[1, 2, 3, 4].map((item) => (

                                <div
                                    key={item}
                                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4"
                                >

                                    <div className="flex items-center gap-4">

                                        <Skeleton className="h-10 w-10 rounded-full" />

                                        <div className="space-y-2">

                                            <Skeleton className="h-4 w-36" />

                                            <Skeleton className="h-3 w-48" />

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </CardContent>

                </Card>

            </div>

        );

    }


    // ---------------------------------------
    // Program not found
    // ---------------------------------------

    if (!program) {

        return (

            <div className="min-h-screen bg-slate-50 px-5 py-20 md:ml-55 md:px-12">

                <Card className="mx-auto max-w-xl border-slate-200 shadow-sm">

                    <CardContent className="flex flex-col items-center justify-center p-12 text-center">

                        <Sprout className="mb-4 h-12 w-12 text-slate-300" />

                        <h2 className="text-lg font-semibold text-slate-800">
                            Program not found
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            The requested program could not be found.
                        </p>

                        <Button
                            onClick={() =>
                                navigate("/programs")
                            }
                            className="mt-6 bg-[#1F4E79] hover:bg-[#173A5C]"
                        >
                            Back to Programs
                        </Button>

                    </CardContent>

                </Card>

            </div>

        );

    }


    // ---------------------------------------
    // Main UI
    // ---------------------------------------

    return (

        <div className="min-h-screen bg-slate-50 px-5 py-22 ml-44 md:ml-55 md:px-12">

            {/* -------------------------------- */}
            {/* Page Header */}
            {/* -------------------------------- */}

            <div className="mb-8 flex items-center gap-3">

                <Button
                    onClick={() => navigate("/programs")}
                    variant="ghost"
                    size="icon"
                    className="shrink-0 hover:bg-white"
                >
                    <ArrowLeft className="h-5 w-5" />
                </Button>

                <div className="min-w-0">
                    <h1 className="truncate text-3xl font-bold tracking-tight text-slate-900">
                        {program.programName}
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        {program.description}
                    </p>
                </div>

                <Button
                    onClick={() => navigate(`/programs/${program.id}/form-template`)}
                    className="ml-auto bg-black text-white hover:bg-slate-800"
                >
                    <ClipboardList className="mr-2 h-4 w-4" />
                    Configure Form
                </Button>

            </div>


            {/* -------------------------------- */}
            {/* Program Details */}
            {/* -------------------------------- */}

            <Card className="mb-6 border-slate-200 shadow-sm">

                <CardHeader className="border-b bg-white">

                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">

                            <Sprout className="h-5 w-5 text-emerald-600" />

                        </div>


                        <div>

                            <CardTitle className="text-lg">

                                {program.programName}

                            </CardTitle>

                            <CardDescription>

                                {program.description}

                            </CardDescription>

                        </div>

                    </div>

                </CardHeader>


                <CardContent className="p-6">

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

                        {/* Program Name */}

                        <div>

                            <Label className="text-xs text-slate-500">

                                Program Name

                            </Label>

                            <p className="mt-1 font-medium text-slate-900">

                                {program.programName}

                            </p>

                        </div>


                        {/* Start Date */}

                        <div>

                            <Label className="text-xs text-slate-500">

                                Start Date

                            </Label>

                            <p className="mt-1 font-medium text-slate-900">

                                {program.startDate}

                            </p>

                        </div>


                        {/* Status */}

                        <div>

                            <Label className="text-xs text-slate-500">

                                Status

                            </Label>

                            <div className="mt-1">

                                <span
                                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${program.status === "Active"
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-red-50 text-red-700"
                                        }`}
                                >

                                    {program.status}

                                </span>

                            </div>

                        </div>

                    </div>

                </CardContent>

            </Card>


            {/* -------------------------------- */}
            {/* Enrolled Farmers */}
            {/* -------------------------------- */}

            <Card className="border-slate-200 shadow-sm">

                <CardHeader className="border-b bg-white">

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div>

                            <CardTitle className="text-lg">

                                Enrolled Farmers

                            </CardTitle>

                            <CardDescription className="mt-1">

                                View farmers enrolled in this program.

                            </CardDescription>

                        </div>


                        {/* Total Farmers */}

                        <div className="w-fit rounded-lg bg-slate-100 px-4 py-2">

                            <span className="text-xs text-slate-500">

                                Total Farmers

                            </span>

                            <div className="text-lg font-semibold text-slate-900">

                                {programFarmers?.length || 0}

                            </div>

                        </div>

                    </div>

                </CardHeader>


                <CardContent className="p-6">

                    {/* Search */}

                    <div className="mb-6">

                        <div className="relative w-full sm:max-w-md">

                            <Search
                                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                            />

                            <Input
                                placeholder="Search farmer by name or mobile..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                                className="h-10 bg-white pl-10"
                            />

                        </div>

                    </div>


                    {/* Farmers List */}

                    <div className="space-y-3">

                        {filteredProgramFarmers.length === 0 ? (

                            <div className="rounded-lg border border-dashed border-slate-300 p-10 text-center">

                                <Sprout className="mx-auto h-10 w-10 text-slate-300" />

                                <p className="mt-3 font-medium text-slate-700">

                                    No farmers found

                                </p>

                                <p className="mt-1 text-sm text-slate-500">

                                    {search
                                        ? "No enrolled farmer matches your search."
                                        : "No farmers are enrolled in this program yet."
                                    }

                                </p>

                            </div>

                        ) : (

                            filteredProgramFarmers.map(
                                (item: any) => (

                                    <div
                                        key={item.id}
                                        className="flex items-center rounded-lg border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-sm"
                                    >

                                        <div className="flex items-center gap-4">

                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50">

                                                <Sprout className="h-5 w-5 text-emerald-600" />

                                            </div>


                                            <div>

                                                <p className="font-medium text-slate-900">

                                                    {item.farmer?.fullName || "Unknown Farmer"}

                                                </p>

                                                <p className="text-sm text-slate-500">

                                                    {item.farmer?.mobileNumber || "No mobile number"}

                                                    {" · "}

                                                    {item.farmer?.district || "No district"}

                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                )
                            )

                        )}

                    </div>

                </CardContent>

            </Card>

        </div>

    );
};


export default ProgramFarmer;
