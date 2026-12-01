import {
    User,
    Mail,
    Phone,
    CircleCheck,
    ArrowLeft,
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

import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { AppDispatch } from "@/Store/store";
import {
    getTechnician,
    updateTechnician,
} from "@/Slices/technicianSlice";

import AccessDenied from "./AccessDenied";

const UpdateTechnician = () => {

    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const { id } = useParams();

    const technician = useSelector(
        (state: any) => state.technicians.technician
    );

    const user = useSelector(
        (state: any) => state.auth.user
    )

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [status, setStatus] = useState("Active");

    const [updating, setUpdating] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchTechnician = async () => {

            if (!id) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);

                await dispatch(
                    getTechnician(Number(id))
                ).unwrap();

            } catch (error) {

                console.error(
                    "Failed to fetch technician:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchTechnician();

    }, [id, dispatch]);

    useEffect(() => {

        if (technician) {

            setName(technician.name ?? "");
            setEmail(technician.email ?? "");
            setPhoneNumber(technician.phoneNumber ?? "");
            setStatus(technician.status ?? "Active");

        }

    }, [technician]);

    const handleSubmit = async (e: any) => {

        e.preventDefault();

        if (!id || !technician) return;

        const technicianData = {
            name,
            email,
            phoneNumber,
            status,
        };

        try {

            setUpdating(true);

            await dispatch(
                updateTechnician({
                    id: Number(id),
                    technicianData,
                })
            ).unwrap();

            alert("Technician updated successfully");

            navigate(`/technicians/${id}`);

        } catch (err: any) {

            console.error(
                "Technician update failed:",
                err
            );

            alert("Failed to update technician");

        } finally {

            setUpdating(false);
        }
    };

    if (user.role === "Technician") {
        return <AccessDenied />
    }

    return (
        <div className="min-h-screen bg-slate-50 p-20 ml-44">

            {/* Header */}
            <div className="mb-8 ml-25 flex gap-3">

                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                        navigate(`/technicians/${id}`)
                    }
                >
                    <ArrowLeft className="h-5 w-5" />
                </Button>

                <div>
                    {loading ? (
                        <>
                            <Skeleton className="h-8 w-56" />
                            <Skeleton className="mt-2 h-4 w-80" />
                        </>
                    ) : (
                        <>
                            <h1 className="text-2xl font-semibold text-slate-900">
                                Update Technician
                            </h1>

                            <p className="mt-1 text-sm text-slate-500">
                                Update the technician's account information.
                            </p>
                        </>
                    )}
                </div>

            </div>

            {/* Technician Information Card */}
            <Card className="ml-34 max-w-3xl border-slate-200 shadow-sm">

                <CardHeader className="border-b bg-white">

                    {loading ? (
                        <>
                            <Skeleton className="h-6 w-52" />
                            <Skeleton className="mt-2 h-4 w-72" />
                        </>
                    ) : (
                        <>
                            <CardTitle className="text-lg">
                                Technician Information
                            </CardTitle>

                            <CardDescription>
                                Update the details of the technician below.
                            </CardDescription>
                        </>
                    )}

                </CardHeader>

                <CardContent className="p-6">

                    {loading ? (

                        /* Skeleton Form */
                        <div className="space-y-6">

                            {/* Name + Email */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-20" />
                                    <Skeleton className="h-9 w-full" />
                                </div>

                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-28" />
                                    <Skeleton className="h-9 w-full" />
                                </div>

                            </div>

                            {/* Mobile + Status */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-28" />
                                    <Skeleton className="h-9 w-full" />
                                </div>

                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-28" />
                                    <Skeleton className="h-9 w-full" />
                                </div>

                            </div>

                            {/* Buttons */}
                            <div className="mt-10 flex justify-end gap-3 border-t pt-6">

                                <Skeleton className="h-9 w-20" />

                                <Skeleton className="h-9 w-36" />

                            </div>

                        </div>

                    ) : (

                        /* Actual Form */
                        <form
                            className="space-y-6"
                            onSubmit={handleSubmit}
                        >

                            {/* Full Name + Email */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                                {/* Full Name */}
                                <div className="space-y-2">

                                    <Label htmlFor="fullName">
                                        Full Name
                                    </Label>

                                    <div className="relative">

                                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                        <Input
                                            id="fullName"
                                            placeholder="Enter full name"
                                            className="pl-10"
                                            value={name}
                                            onChange={(e) =>
                                                setName(e.target.value)
                                            }
                                        />

                                    </div>

                                </div>

                                {/* Email */}
                                <div className="space-y-2">

                                    <Label htmlFor="email">
                                        Email Address
                                    </Label>

                                    <div className="relative">

                                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="Enter email address"
                                            className="pl-10"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(e.target.value)
                                            }
                                        />

                                    </div>

                                </div>

                            </div>

                            {/* Mobile + Status */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                                {/* Mobile */}
                                <div className="space-y-2">

                                    <Label htmlFor="mobileNumber">
                                        Mobile Number
                                    </Label>

                                    <div className="relative">

                                        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                        <Input
                                            id="mobileNumber"
                                            type="tel"
                                            placeholder="Enter mobile number"
                                            className="pl-10"
                                            value={phoneNumber}
                                            onChange={(e) =>
                                                setPhoneNumber(e.target.value)
                                            }
                                        />

                                    </div>

                                </div>

                                {/* Status */}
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

                                            <option value="Inactive">
                                                Inactive
                                            </option>

                                        </select>

                                    </div>

                                </div>

                            </div>

                            {/* Buttons */}
                            <div className="mt-10 flex justify-end gap-3 border-t pt-6">

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() =>
                                        navigate(`/technicians/${id}`)
                                    }
                                    disabled={updating}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type="submit"
                                    className="bg-[#1F4E79] hover:bg-[#173A5C]"
                                    disabled={updating}
                                >
                                    {updating
                                        ? "Updating..."
                                        : "Update Technician"}
                                </Button>

                            </div>

                        </form>

                    )}

                </CardContent>

            </Card>

        </div>
    );
};

export default UpdateTechnician;

