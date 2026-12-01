import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
    CalendarDays,
    Pencil,
    Trash2,
    ClipboardList,
} from "lucide-react";

import { deleteProgram } from "@/Slices/programSlice";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "@/Store/store";
import { useNavigate } from "react-router-dom";

interface ProgramDetailsProps {
    program: any;
}

const ProgramDetails = ({ program }: ProgramDetailsProps) => {

    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const user = useSelector(
        (state: any) => state.auth.user
    )

    const handleDelete = () => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this program?"
        );

        if (!confirmed) return;

        dispatch(deleteProgram(program.id));
    };


    return (

        <Card
            className="
                w-135
                overflow-hidden
                border-slate-200
                bg-white
                shadow-sm
                transition-all
                hover:-translate-y-1
                hover:shadow-md
            "
        >

            {/* Header */}

            <CardHeader className="pb-4">

                <div className="flex items-start justify-between gap-4">

                    <div className="flex min-w-0 items-center gap-3"
                        onClick={() =>
                            navigate(
                                `/program-farmer/${program.id}`
                            )
                        }>

                        {/* Program Icon */}

                        <div
                            className="
                                flex
                                h-12
                                w-12
                                shrink-0
                                items-center
                                justify-center
                                rounded-full
                                bg-violet-50
                            "
                        >

                            <ClipboardList
                                className="
                                    h-6
                                    w-6
                                    text-violet-600
                                "
                            />

                        </div>


                        {/* Program Name */}

                        <div className="min-w-0">

                            <CardTitle
                                className="
                                    truncate
                                    text-lg
                                    font-semibold
                                    text-slate-900
                                "
                            >
                                {program.programName}
                            </CardTitle>

                            <p className="mt-1 text-xs text-slate-500">
                                Program ID: {program.id}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                Created By: {program.createdBy?.fullName || "Unknown"}
                            </p>

                        </div>

                    </div>


                    {/* Actions */}

                    <div className="flex shrink-0 gap-1">


                        {(user.role !== "Technician") && (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="
                                h-8
                                w-8
                                text-slate-500
                                hover:bg-slate-100
                                hover:text-slate-900
                            "
                                onClick={() =>
                                    navigate(
                                        `/updateProgram/${program.id}`
                                    )
                                }
                            >

                                <Pencil className="h-4 w-4" />

                            </Button>
                        )}

                        {(user.role !== "Technician") && (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="
                                h-8
                                w-8
                                text-slate-500
                                hover:bg-red-50
                                hover:text-red-600
                            "
                                onClick={handleDelete}
                            >

                                <Trash2 className="h-4 w-4 text-red-500" />

                            </Button>
                        )}

                    </div>

                </div>

            </CardHeader>


            {/* Content */}

            <CardContent>

                {/* Description */}

                <div
                    className="cursor-pointer"
                    onClick={() =>
                        navigate(
                            `/program-farmer/${program.id}`
                        )
                    }
                >

                    <p
                        className="
                            line-clamp-3
                            min-h-11
                            text-sm
                            text-slate-500
                        "
                    >
                        {program.description || "No description available."}
                    </p>


                    {/* Dates */}

                    <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

                        {/* Start Date */}

                        <div className="flex items-center gap-3">

                            <div
                                className="
                                    flex
                                    h-8
                                    w-8
                                    shrink-0
                                    items-center
                                    justify-center
                                    rounded-md
                                    bg-slate-100
                                "
                            >

                                <CalendarDays
                                    className="
                                        h-4
                                        w-4
                                        text-slate-500
                                    "
                                />

                            </div>


                            <div className="flex w-full items-center justify-between">

                                <span className="text-sm text-slate-500">
                                    Start Date
                                </span>

                                <span className="text-sm font-medium text-slate-800">
                                    {program.startDate}
                                </span>

                            </div>

                        </div>


                        {/* End Date */}

                        <div className="flex items-center gap-3">

                            <div
                                className="
                                    flex
                                    h-8
                                    w-8
                                    shrink-0
                                    items-center
                                    justify-center
                                    rounded-md
                                    bg-slate-100
                                "
                            >

                                <CalendarDays
                                    className="
                                        h-4
                                        w-4
                                        text-slate-500
                                    "
                                />

                            </div>


                            <div className="flex w-full items-center justify-between">

                                <span className="text-sm text-slate-500">
                                    End Date
                                </span>

                                <span className="text-sm font-medium text-slate-800">
                                    {program.endDate}
                                </span>

                            </div>

                        </div>

                    </div>


                    {/* Status */}

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">

                        <span className="text-sm text-slate-500">
                            Status
                        </span>


                        {program.status === "Active" && (

                            <span
                                className="
                                    rounded-full
                                    bg-green-100
                                    px-3
                                    py-1
                                    text-xs
                                    font-medium
                                    text-green-700
                                "
                            >
                                Active
                            </span>

                        )}


                        {program.status === "InActive" && (

                            <span
                                className="
                                    rounded-full
                                    bg-red-100
                                    px-3
                                    py-1
                                    text-xs
                                    font-medium
                                    text-red-700
                                "
                            >
                                InActive
                            </span>

                        )}


                        {/* Fallback for other status values */}

                        {program.status !== "Active" &&
                            program.status !== "InActive" && (

                                <span
                                    className="
                                        rounded-full
                                        bg-slate-100
                                        px-3
                                        py-1
                                        text-xs
                                        font-medium
                                        text-slate-600
                                    "
                                >
                                    {program.status || "Unknown"}
                                </span>

                            )}

                    </div>

                </div>

            </CardContent>

        </Card>

    );
};

export default ProgramDetails;