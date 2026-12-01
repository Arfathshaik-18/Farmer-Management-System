import {
    User,
    Phone,
    MapPin,
    ArrowLeft,
    CircleCheck
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

import { Skeleton } from "@/components/ui/skeleton";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import type {
    AppDispatch,
} from "@/Store/store";

import {
    getFarmer,
    updateFarmer,
} from "@/Slices/farmerSlice";

import AccessDenied from "./AccessDenied";


const UpdateFarmer = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const dispatch = useDispatch<AppDispatch>();


    const farmer = useSelector(
        (state: any) =>
            state.farmers.farmer
    );


    const loading = useSelector(
        (state: any) =>
            state.farmers.loading
    );

    const user = useSelector(
        (state: any) => state.auth.user
    )


    const [updating, setUpdating] = useState(false);


    const [fullName, setFullName] = useState("");
    const [mobileNumber, setMobileNumber] = useState("");
    const [village, setVillage] = useState("");
    const [district, setDistrict] = useState("");
    const [state, setState] = useState("");
    const [status, setStatus] = useState("Active");


    /* ================= GET FARMER ================= */

    useEffect(() => {
        if (id) {
            console.log("FARMER ID:", id);

            dispatch(getFarmer(Number(id)))
                .unwrap()
                .then((data) => {
                    console.log("FARMER DATA:", data);
                })
                .catch((error) => {
                    console.error("GET FARMER FAILED:", error);
                });
        }
    }, [id, dispatch]);


    /* ================= SET FORM DATA ================= */

    useEffect(() => {

        if (farmer) {

            setFullName(
                farmer.fullName || ""
            );

            setMobileNumber(
                farmer.mobileNumber || ""
            );

            setVillage(
                farmer.village || ""
            );

            setDistrict(
                farmer.district || ""
            );

            setState(
                farmer.state || ""
            );

            setStatus(
                farmer.status || "Active"
            );

        }

    }, [farmer]);


    /* ================= UPDATE ================= */

    const handleSubmit = async (
        e: any
    ) => {

        e.preventDefault();

        if (!id) return;


        const farmerData = {
            fullName,
            mobileNumber,
            village,
            district,
            state,
            status,
        };


        try {

            setUpdating(true);


            await dispatch(
                updateFarmer({
                    id: Number(id),
                    farmerData,
                })
            ).unwrap();


            alert(
                "Farmer Updated Successfully"
            );


            navigate(
                `/farmers/${id}`
            );


        } catch (error) {

            console.error(
                "Failed to update farmer:",
                error
            );

            alert(
                "Failed to update farmer"
            );

        } finally {

            setUpdating(false);

        }

    };


    /* ================= SKELETON ================= */

    if (loading) {

        return (

            <div
                className="
                    min-h-screen
                    bg-slate-50
                    px-4
                    py-22
                    ml-54
                    sm:px-6
                    lg:px-8
                "
            >

                <div className="mx-auto max-w-4xl">

                    {/* Header Skeleton */}

                    <div className="mb-8 flex items-center gap-3">

                        <Skeleton
                            className="
                                h-10
                                w-10
                                rounded-md
                            "
                        />

                        <div className="space-y-2">

                            <Skeleton
                                className="
                                    h-7
                                    w-40
                                "
                            />

                            <Skeleton
                                className="
                                    h-4
                                    w-64
                                "
                            />

                        </div>

                    </div>


                    {/* Card Skeleton */}

                    <Card className="border-slate-200 shadow-sm">

                        <CardHeader>

                            <Skeleton
                                className="
                                    h-6
                                    w-44
                                "
                            />

                            <Skeleton
                                className="
                                    h-4
                                    w-72
                                "
                            />

                        </CardHeader>


                        <CardContent className="p-6">

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                                <div className="space-y-2">

                                    <Skeleton
                                        className="h-4 w-24"
                                    />

                                    <Skeleton
                                        className="
                                            h-10
                                            w-full
                                        "
                                    />

                                </div>


                                <div className="space-y-2">

                                    <Skeleton
                                        className="h-4 w-28"
                                    />

                                    <Skeleton
                                        className="
                                            h-10
                                            w-full
                                        "
                                    />

                                </div>


                                <div className="space-y-2">

                                    <Skeleton
                                        className="h-4 w-20"
                                    />

                                    <Skeleton
                                        className="
                                            h-10
                                            w-full
                                        "
                                    />

                                </div>


                                <div className="space-y-2">

                                    <Skeleton
                                        className="h-4 w-24"
                                    />

                                    <Skeleton
                                        className="
                                            h-10
                                            w-full
                                        "
                                    />

                                </div>

                            </div>


                            <div className="mt-6 space-y-2">

                                <Skeleton
                                    className="h-4 w-20"
                                />

                                <Skeleton
                                    className="
                                        h-10
                                        w-full
                                    "
                                />

                            </div>


                            <div className="mt-8 flex justify-end gap-3 border-t pt-6">

                                <Skeleton
                                    className="
                                        h-10
                                        w-20
                                    "
                                />

                                <Skeleton
                                    className="
                                        h-10
                                        w-32
                                    "
                                />

                            </div>

                        </CardContent>

                    </Card>

                </div>

            </div>

        );

    }


    /* ================= PAGE ================= */

    if (user.role === "Technician") {
        return <AccessDenied />
    }

    return (

        <div
            className="
                min-h-screen
                bg-slate-50
                px-4
                py-22
                ml-54
                sm:px-6
                lg:px-8
            "
        >

            <div className="mx-auto max-w-4xl">


                {/* ================= HEADER ================= */}

                <div
                    className="
                        mb-8
                        flex
                        items-center
                        gap-3
                    "
                >

                    <Button
                        type="button"
                        onClick={() =>
                            navigate(
                                `/farmers/${id}`
                            )
                        }
                        variant="ghost"
                        size="icon"
                        className="
                            h-10
                            w-10
                            rounded-lg
                            hover:bg-white
                        "
                    >

                        <ArrowLeft
                            className="h-5 w-5"
                        />

                    </Button>


                    <div>

                        <h1
                            className="
                                text-3xl
                                font-bold
                                tracking-tight
                                text-slate-900
                            "
                        >
                            Update Farmer
                        </h1>


                        <p
                            className="
                                mt-1
                                text-sm
                                text-slate-500
                            "
                        >
                            Update the farmer's information.
                        </p>

                    </div>

                </div>


                {/* ================= FORM CARD ================= */}

                <Card
                    className="
                        border-slate-200
                        bg-white
                        shadow-sm
                    "
                >

                    <CardHeader
                        className="
                            border-b
                            bg-white
                        "
                    >

                        <CardTitle
                            className="text-lg"
                        >
                            Farmer Information
                        </CardTitle>


                        <CardDescription>
                            Update the details of the farmer below.
                        </CardDescription>

                    </CardHeader>


                    <CardContent className="p-6">

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >


                            {/* Name + Mobile */}

                            <div
                                className="
                                    grid
                                    grid-cols-1
                                    gap-6
                                    md:grid-cols-2
                                "
                            >

                                <div className="space-y-2">

                                    <Label htmlFor="fullName">
                                        Full Name
                                    </Label>


                                    <div className="relative">

                                        <User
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
                                            id="fullName"
                                            placeholder="Enter full name"
                                            className="pl-10"
                                            value={fullName}
                                            onChange={(e) =>
                                                setFullName(
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </div>

                                </div>


                                <div className="space-y-2">

                                    <Label htmlFor="mobileNumber">
                                        Mobile Number
                                    </Label>


                                    <div className="relative">

                                        <Phone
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
                                            id="mobileNumber"
                                            type="tel"
                                            placeholder="Enter mobile number"
                                            className="pl-10"
                                            value={mobileNumber}
                                            onChange={(e) =>
                                                setMobileNumber(
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </div>

                                </div>

                            </div>


                            {/* Village + District */}

                            <div
                                className="
                                    grid
                                    grid-cols-1
                                    gap-6
                                    md:grid-cols-2
                                "
                            >

                                <div className="space-y-2">

                                    <Label htmlFor="village">
                                        Village
                                    </Label>


                                    <div className="relative">

                                        <MapPin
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
                                            id="village"
                                            placeholder="Enter village"
                                            className="pl-10"
                                            value={village}
                                            onChange={(e) =>
                                                setVillage(
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </div>

                                </div>


                                <div className="space-y-2">

                                    <Label htmlFor="district">
                                        District
                                    </Label>


                                    <div className="relative">

                                        <MapPin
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
                                            id="district"
                                            placeholder="Enter district"
                                            className="pl-10"
                                            value={district}
                                            onChange={(e) =>
                                                setDistrict(
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </div>

                                </div>

                            </div>


                            {/* State */}

                            <div className="space-y-2">

                                <Label htmlFor="state">
                                    State
                                </Label>


                                <div className="relative">

                                    <MapPin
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
                                        id="state"
                                        placeholder="Enter state"
                                        className="pl-10"
                                        value={state}
                                        onChange={(e) =>
                                            setState(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>

                            </div>

                            <div className="space-y-2">

                                <Label htmlFor="status">
                                    Account Status
                                </Label>

                                <div className="relative">

                                    <CircleCheck className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                    <select
                                        id="status"
                                        className="h-9 w-full rounded-md border border-input bg-background pl-10 pr-3 text-sm shadow-xs outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                                        value={status}
                                        onChange={(e) =>
                                            setStatus(e.target.value)
                                        }
                                    >

                                        <option value="Active">
                                            Active
                                        </option>

                                        <option value="InActive">
                                            Inactive
                                        </option>

                                    </select>

                                </div>

                            </div>


                            {/* Buttons */}

                            <div
                                className="
                                    mt-10
                                    flex
                                    justify-end
                                    gap-3
                                    border-t
                                    pt-6
                                "
                            >

                                <Button
                                    type="button"
                                    variant="outline"
                                    disabled={updating}
                                    onClick={() =>
                                        navigate(
                                            `/farmers/${id}`
                                        )
                                    }
                                >
                                    Cancel
                                </Button>


                                <Button
                                    type="submit"
                                    disabled={updating}
                                >

                                    {updating
                                        ? "Updating..."
                                        : "Update Farmer"}

                                </Button>

                            </div>

                        </form>

                    </CardContent>

                </Card>


            </div>

        </div>

    );

};


export default UpdateFarmer;