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
    Sprout,
    Users,
    Search,
} from "lucide-react";

import FarmerDetailsCard from "@/components/FarmerDetailsCard";
import AccessDenied from "./AccessDenied";

import { useDispatch, useSelector } from "react-redux";

import {
    getFarmers,
    deleteFarmer,
    searchFarmer
} from "@/Slices/farmerSlice";

import type {
    RootState,
    AppDispatch,
} from "@/Store/store";

import { toast } from "sonner";


const Farmers = () => {

    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState("");


    const farmers = useSelector(
        (state: RootState) =>
            state.farmers.farmers
    );

    const user = useSelector(
        (state: any) => state.auth.user
    )

    const loading = useSelector(
        (state: RootState) =>
            state.farmers.loading
    );


    // Get all farmers
    useEffect(() => {
        dispatch(getFarmers());
    }, [dispatch]);


    // Search farmers
    const handleSearch = (
        e: React.KeyboardEvent<HTMLInputElement>
    ) => {

        // Search only when Enter is pressed

        const value = searchTerm.trim();


        // If search is empty, get all farmers
        if (value === "") {

            dispatch(getFarmers());

            return;
        }


        // Search farmers
        dispatch(
            searchFarmer({
                name: value,
                mobile: value
            })
        );
    };


    // Delete farmer
    const handleDelete = async (id: number) => {

        try {

            const confirmed = window.confirm(
                "Are you sure you want to delete this Farmer?"
            );

            if (!confirmed) return;


            await dispatch(
                deleteFarmer(id)
            ).unwrap();


            toast("Farmer deleted successfully");


        } catch (err: any) {

            console.error(
                "Failed to delete Farmer",
                err
            );
        }
    };


    const FarmerSkeleton = () => (

        <Card className="overflow-hidden border-slate-200 shadow-sm">

            <CardContent className="p-6">

                <div className="flex items-center gap-4">

                    <Skeleton className="h-14 w-14 shrink-0 rounded-full" />

                    <div className="flex-1 space-y-3">

                        <Skeleton className="h-5 w-36" />

                        <Skeleton className="h-4 w-24" />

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


    return (

        <div className="min-h-screen bg-slate-50 px-4 py-22 ml-54 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl">


                {/* Header */}

                <div className="mb-8 flex flex-col gap-5">


                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">


                        <div>

                            <div className="flex items-center gap-3">

                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50">

                                    <Users className="h-5 w-5 text-green-600" />

                                </div>


                                <h1 className="text-3xl font-bold tracking-tight text-slate-900">

                                    Farmers

                                </h1>

                            </div>


                            <p className="mt-2 text-sm text-slate-500">

                                Manage farmer information and location details.

                            </p>


                            {/* Search */}

                            <div className="relative mt-4 w-full max-w-md">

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
                                    placeholder="Search farmers by name or mobile"
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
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


                        {/* Add Farmer */}

                        <Button
                            type="button"
                            onClick={() =>
                                navigate("/addFarmer")
                            }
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

                            <Sprout className="mr-2 h-4 w-4" />

                            Add Farmer

                        </Button>

                    </div>

                </div>


                <Separator className="mb-8" />


                {/* Content */}

                {loading ? (

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                        {Array.from({
                            length: 6
                        }).map((_, index) => (

                            <FarmerSkeleton
                                key={index}
                            />

                        ))}

                    </div>

                ) : farmers.length === 0 ? (

                    <Card className="border-dashed border-slate-300 bg-white shadow-sm">

                        <CardHeader className="items-center text-center">

                            <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-green-50">

                                <Sprout className="h-7 w-7 text-green-600" />

                            </div>


                            <CardTitle className="text-lg">

                                {searchTerm
                                    ? "No Farmers Found"
                                    : "No Farmers Registered"
                                }

                            </CardTitle>


                            <CardDescription>

                                {searchTerm
                                    ? `No farmers match "${searchTerm}".`
                                    : "There are currently no farmers registered in the system."
                                }

                            </CardDescription>

                        </CardHeader>


                        <CardContent className="flex justify-center pb-8">

                            {searchTerm ? (

                                <Button
                                    variant="outline"
                                    onClick={() => {

                                        setSearchTerm("");

                                        dispatch(getFarmers());

                                    }}
                                >

                                    Clear Search

                                </Button>

                            ) : (

                                <Button
                                    type="button"
                                    onClick={() =>
                                        navigate("/addFarmer")
                                    }
                                >

                                    <Sprout className="mr-2 h-4 w-4" />

                                    Add Your First Farmer

                                </Button>

                            )}

                        </CardContent>

                    </Card>

                ) : (

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                        {farmers.map(
                            (farmer: any) => (

                                <FarmerDetailsCard
                                    key={farmer.id}
                                    farmer={farmer}
                                    onDelete={handleDelete}
                                />

                            )
                        )}

                    </div>

                )}

            </div>

        </div>
    );
};


export default Farmers;

