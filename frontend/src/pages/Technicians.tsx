import { Button } from "@/components/ui/button";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";

import {
    UserPlus,
    Search,
    HardHat
} from "lucide-react";

import TechnicianDetailCard from "@/components/TechnicianDetailCard";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/Store/store";
import { getTechnicians, deleteTechnician, searchTechnician } from "@/Slices/technicianSlice";
import { toast } from "sonner";

import AccessDenied from "./AccessDenied";

const Technicians = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const [searchTerm, setSearchTerm] = useState("");

    // Replace these later with Redux data
    const technicians = useSelector(
        (state: any) => state.technicians.technicians
    )

    const loading = useSelector(
        (state: any) => state.technicians.loading
    )

    const user = useSelector(
        (state : any) => state.auth.user
    )

    useEffect(() => {
        dispatch(getTechnicians())
    }, [dispatch])

    const handleSearch = (e: any) => {
        if (searchTerm.trim() !== "") {
            dispatch(
                searchTechnician({
                    name: searchTerm,
                    email: searchTerm,
                    phoneNumber: searchTerm
                })
            )
        }
    }

    const handleDelete = async (id: number) => {
        try {

            const confirmed = window.confirm(
                "Are you sure you want to delete this Technician?"
            )

            if (!confirmed) return;

            await dispatch(deleteTechnician(id)).unwrap()

            toast("Technician deleted successfully");

        } catch (err: any) {
            console.error("Failed to delete Technician: ", err)
        }
    }

    const TechnicianSkeleton = () => (<Card className="overflow-hidden border-slate-200 shadow-sm"> <CardContent className="p-6">


        <div className="flex items-center gap-4">
            <Skeleton className="h-14 w-14 shrink-0 rounded-full" />

            <div className="flex-1 space-y-3">
                <Skeleton className="h-5 w-36" />
                <Skeleton className="h-4 w-48" />
            </div>
        </div>

        <Separator className="my-5" />

        <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
        </div>

        <div className="mt-6">
            <Skeleton className="h-9 w-full rounded-md" />
        </div>

    </CardContent>
    </Card>


    );

    if (user.role === "Technician") {
        return <AccessDenied />
    }

    return (<div className="min-h-screen bg-slate-50 px-4 py-22 ml-54 sm:px-6 lg:px-8">


        <div className="mx-auto max-w-7xl">


            <div className="mb-8 flex flex-col gap-5">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                                <HardHat className="h-5 w-5 text-blue-600" />            </div>

                            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                                Technicians
                            </h1>

                        </div>

                        <p className="mt-2 text-sm text-slate-500">
                            Manage technicians and their assigned farmers.
                        </p>
                    </div>

                    {/* Add Technician */}

                    <Button
                        type="button"
                        onClick={() => navigate("/addTechnician")}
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
                    >
                        <UserPlus className="mr-2 h-4 w-4" />
                        Add Technician
                    </Button>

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
                        placeholder="Search technicians by name, email or mobile number"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={handleSearch}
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

            {/* Loading */}

            {loading ? (

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                    {Array.from({ length: 6 }).map((_, index) => (
                        <TechnicianSkeleton key={index} />
                    ))}

                </div>

            ) : technicians.length === 0 ? (

                /* Empty State */

                <Card className="border-dashed border-slate-300 bg-white shadow-sm">

                    <CardHeader className="items-center text-center">

                        <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
                            <HardHat className="h-7 w-7 text-blue-600" />
                        </div>

                        <CardTitle className="text-lg">
                            No Technicians Found
                        </CardTitle>

                        <CardDescription>
                            There are currently no technicians registered in the system.
                        </CardDescription>

                    </CardHeader>

                    <CardContent className="flex justify-center pb-8">

                        <Button
                            type="button"
                            onClick={() => navigate("/addTechnician")}
                            className="bg-[#1F4E79] hover:bg-[#173A5C]"
                        >
                            <UserPlus className="mr-2 h-4 w-4" />
                            Add Your First Technician
                        </Button>

                    </CardContent>

                </Card>

            ) : (

                /* Technician Cards */

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                    {technicians.map((technician: any) => (
                        <TechnicianDetailCard
                            key={technician.id}
                            technician={technician}
                            onDelete={handleDelete}
                        />
                    ))}

                </div>

            )}

        </div>
    </div>


    );
};

export default Technicians;
