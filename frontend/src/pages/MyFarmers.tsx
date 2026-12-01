import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

import {
    Search,
    MapPin,
    Phone,
    UserRound,
    Sprout,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getEnrolledfarmers } from "@/Slices/programFarmerSlice";
import { AppDispatch, RootState } from "@/Store/store";
import { getPrograms } from "@/Slices/programSlice";


const MyFarmers = () => {

    const dispatch = useDispatch<AppDispatch>();

    const farmers = useSelector(
        (state: any) => state.programFarmers.enrolledFarmers
    )

    const programs = useSelector(
        (state : RootState) => state.programs.programs
    )

    useEffect(() => {
        dispatch(getEnrolledfarmers());
    }, [dispatch])

    useEffect(() => {
        dispatch(getPrograms());
    }, [dispatch])

    const totalFarmers = farmers?.length || 0;
    const totalPrograms = programs?.length || 0;

    const activeCount = 
    farmers?.filter(
        (farmer : any) => farmer.status === "Active"
    ).length || 0;

    return (
        <div className="min-h-screen bg-muted/30 p-20 md:p-20 ml-44">

            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                        <Sprout className="h-6 w-6 text-primary" />
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            My Farmers
                        </h1>

                        <p className="text-muted-foreground">
                            Farmers enrolled by you
                        </p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3 mb-8">

                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Total Farmers
                                </p>

                                <h2 className="text-3xl font-bold mt-1">
                                    {totalFarmers}
                                </h2>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                                <UserRound className="h-6 w-6 text-primary" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Active Farmers
                                </p>

                                <h2 className="text-3xl font-bold mt-1">
                                    {activeCount}
                                </h2>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                                <UserRound className="h-6 w-6 text-green-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Programs
                                </p>

                                <h2 className="text-3xl font-bold mt-1">
                                    {totalPrograms}
                                </h2>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                                <Sprout className="h-6 w-6 text-blue-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

            </div>

            {/* Farmers Card */}
            <Card>
                <CardHeader>
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                        <div>
                            <CardTitle>Farmers</CardTitle>

                            <CardDescription>
                                View farmers that you have enrolled
                            </CardDescription>
                        </div>

                        {/* Search */}
                       

                    </div>
                </CardHeader>

                <CardContent>

                    <div className="space-y-4">

                        {farmers.map((farmer: any) => (

                            <div
                                key={farmer.id}
                                className="flex flex-col gap-4 rounded-xl border p-5 transition hover:bg-muted/40 md:flex-row md:items-center md:justify-between"
                            >

                                {/* Farmer Info */}
                                <div className="flex items-center gap-4">

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                                        <UserRound className="h-6 w-6 text-primary" />
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-3">
                                            <h3 className="font-semibold">
                                                {farmer.fullName}
                                            </h3>

                                            <Badge
                                                variant={
                                                    farmer.status === "Active"
                                                        ? "default"
                                                        : "secondary"
                                                }
                                            >
                                                {farmer.status}
                                            </Badge>
                                        </div>

                                        <div className="mt-2 flex flex-col gap-1 text-sm text-muted-foreground sm:flex-row sm:gap-4">

                                            <span className="flex items-center gap-1.5">
                                                <Phone className="h-3.5 w-3.5" />
                                                {farmer.mobileNumber}
                                            </span>

                                            <span className="flex items-center gap-1.5">
                                                <MapPin className="h-3.5 w-3.5" />
                                                {farmer.village}
                                            </span>



                                        </div>
                                    </div>

                                </div>

                                {/* Action */}


                            </div>

                        ))}

                    </div>

                </CardContent>
            </Card>

        </div>
    );
};

export default MyFarmers;

