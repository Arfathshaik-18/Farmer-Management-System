import { useState } from "react";

import {
    User,
    Mail,
    Phone,
    CircleCheck,
    ArrowLeft,
    Lock
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/Store/store";
import { addTechnician } from "@/Slices/technicianSlice";

import AccessDenied from "./AccessDenied";

const AddTechnician = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [status, setStatus] = useState("Active");

    // UI loading state
    const [loading, setLoading] = useState(false);

    const user = useSelector(
        (state: any) => state.auth.user
    )

    const handleSubmit = async (e: any) => {

        e.preventDefault();

        if (loading) return;

        const technicianData = {
            name,
            email,
            password,
            phoneNumber,
            status
        }

        try {
            setLoading(false);

            await dispatch(
                addTechnician(technicianData)
            )

            toast("Technician added successfully")

            navigate(`/technicians`)

        } catch (err: any) {
            if (err?.status === 409) {

                toast.error(
                    "Technician already exists."
                );

            } else {

                toast.error(
                    err?.message ||
                    "Failed to add Technician. Please try again."
                );
            }
        };
    };

    const allClear = () => {

        if (loading) return;

        setName("");
        setEmail("");
        setPhoneNumber("");
        setPassword("");
        setStatus("Active");

    };

    if (user.role === "Technician") {
        return <AccessDenied />
    }


    return (
        <div className="min-h-screen bg-slate-50 px-4 py-22 sm:px-6 lg:px-8 ml-44">


            {/* Header */}
            <div className="mx-auto mb-8 max-w-4xl">

                <div className="flex items-start gap-3">

                    <Button
                        type="button"
                        onClick={() => navigate("/technicians")}
                        variant="ghost"
                        size="icon"
                        className="mt-1"
                        disabled={loading}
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
                                    Add New Technician
                                </h1>

                                <p className="mt-1 text-sm text-slate-500">
                                    Create a new technician account.
                                </p>
                            </>
                        )}

                    </div>

                </div>

            </div>


            {/* Technician Information Card */}
            <Card className="mx-auto w-full max-w-4xl border-slate-200 shadow-sm">


                {/* Card Header */}
                <CardHeader className="bg-white">

                    {loading ? (
                        <>
                            <Skeleton className="h-6 w-48" />

                            <Skeleton className="mt-2 h-4 w-72" />
                        </>
                    ) : (
                        <>
                            <CardTitle className="text-lg">
                                Technician Information
                            </CardTitle>

                            <CardDescription>
                                Enter the details of the technician below.
                            </CardDescription>
                        </>
                    )}

                </CardHeader>


                <Separator />


                <CardContent className="p-6 sm:p-8">


                    {loading ? (

                        /* ================= SKELETON ================= */

                        <div className="space-y-8">


                            {/* Personal Information Skeleton */}
                            <div>

                                <Skeleton className="mb-4 h-5 w-40" />


                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">


                                    {/* Name */}
                                    <div className="space-y-2">

                                        <Skeleton className="h-4 w-20" />

                                        <Skeleton className="h-10 w-full" />

                                    </div>


                                    {/* Email */}
                                    <div className="space-y-2">

                                        <Skeleton className="h-4 w-28" />

                                        <Skeleton className="h-10 w-full" />

                                    </div>

                                </div>

                            </div>


                            {/* Account Information Skeleton */}
                            <div>

                                <Skeleton className="mb-4 h-5 w-40" />


                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">


                                    {/* Mobile */}
                                    <div className="space-y-2">

                                        <Skeleton className="h-4 w-28" />

                                        <Skeleton className="h-10 w-full" />

                                    </div>


                                    {/* Status */}
                                    <div className="space-y-2">

                                        <Skeleton className="h-4 w-28" />

                                        <Skeleton className="h-10 w-full" />

                                    </div>

                                </div>

                            </div>


                            {/* Buttons Skeleton */}
                            <div>

                                <Separator className="mb-6" />


                                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                                    <Skeleton className="h-9 w-20" />

                                    <Skeleton className="h-9 w-36" />

                                </div>

                            </div>

                        </div>


                    ) : (

                        /* ================= ACTUAL FORM ================= */

                        <form
                            className="space-y-8"
                            onSubmit={handleSubmit}
                        >


                            {/* Personal Information */}
                            <div>

                                <h2 className="mb-4 text-sm font-medium text-slate-900">
                                    Personal Information
                                </h2>


                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">


                                    {/* Name */}
                                    <div className="space-y-2">

                                        <Label htmlFor="name">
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
                                                id="name"
                                                type="text"
                                                placeholder="John Doe"
                                                className="pl-10"
                                                value={name}
                                                onChange={(e) =>
                                                    setName(e.target.value)
                                                }
                                                required
                                                disabled={loading}
                                            />

                                        </div>

                                    </div>


                                    {/* Email */}
                                    <div className="space-y-2">

                                        <Label htmlFor="email">
                                            Email Address
                                        </Label>


                                        <div className="relative">

                                            <Mail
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
                                                id="email"
                                                type="email"
                                                placeholder="john@example.com"
                                                className="pl-10"
                                                value={email}
                                                onChange={(e) =>
                                                    setEmail(e.target.value)
                                                }
                                                required
                                                disabled={loading}
                                            />

                                        </div>

                                    </div>

                                    <div>

                                        <div className="space-y-2">

                                            <Label htmlFor="password">
                                                Temporary Password
                                            </Label>


                                            <div className="relative">

                                                <Lock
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
                                                    id="password"
                                                    type="password"
                                                    placeholder="Enter temporary password"
                                                    className="pl-10"
                                                    value={password}
                                                    onChange={(e) =>
                                                        setPassword(
                                                            e.target.value
                                                        )
                                                    }
                                                    required
                                                    disabled={loading}
                                                />

                                            </div>


                                            <p className="text-xs text-slate-500">
                                                Technician can change this password after logging in.
                                            </p>

                                        </div>

                                    </div>


                                </div>

                            </div>


                            {/* Account Information */}
                            <div>

                                <h2 className="mb-4 text-sm font-medium text-slate-900">
                                    Account Information
                                </h2>


                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">


                                    {/* Mobile Number */}
                                    <div className="space-y-2">

                                        <Label htmlFor="phoneNumber">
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
                                                id="phoneNumber"
                                                type="tel"
                                                placeholder="9876543210"
                                                className="pl-10"
                                                value={phoneNumber}
                                                onChange={(e) =>
                                                    setPhoneNumber(e.target.value)
                                                }
                                                required
                                                disabled={loading}
                                            />

                                        </div>

                                    </div>


                                    {/* Status */}
                                    <div className="space-y-2">

                                        <Label htmlFor="status">
                                            Account Status
                                        </Label>


                                        <div className="relative">

                                            <CircleCheck
                                                className="
                                                    pointer-events-none
                                                    absolute
                                                    left-3
                                                    top-1/2
                                                    z-10
                                                    h-4
                                                    w-4
                                                    -translate-y-1/2
                                                    text-slate-400
                                                "
                                            />


                                            <select
                                                id="status"
                                                className="
                                                    h-9
                                                    w-full
                                                    rounded-md
                                                    border
                                                    border-input
                                                    bg-background
                                                    pl-10
                                                    pr-3
                                                    text-sm
                                                    shadow-xs
                                                    outline-none
                                                    focus:border-ring
                                                    focus:ring-2
                                                    focus:ring-ring/30
                                                "
                                                value={status}
                                                onChange={(e) =>
                                                    setStatus(e.target.value)
                                                }
                                                disabled={loading}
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

                            </div>


                            {/* Buttons */}
                            <div>

                                <Separator className="mb-6" />


                                <div
                                    className="
                                        flex
                                        flex-col-reverse
                                        gap-3
                                        sm:flex-row
                                        sm:justify-end
                                    "
                                >

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={allClear}
                                        disabled={loading}
                                    >
                                        Cancel
                                    </Button>


                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="min-w-36"
                                    >

                                        {loading ? (
                                            <Skeleton
                                                className="
                                                    h-4
                                                    w-24
                                                    bg-white/30
                                                "
                                            />
                                        ) : (
                                            "Create Technician"
                                        )}

                                    </Button>

                                </div>

                            </div>


                        </form>

                    )}

                </CardContent>

            </Card>

        </div>
    );
};


export default AddTechnician;

