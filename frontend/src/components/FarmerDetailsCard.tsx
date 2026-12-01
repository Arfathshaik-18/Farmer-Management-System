import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Sprout, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { updateFarmerStatus } from "@/Slices/farmerSlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/Store/store";

import AccessDenied from "@/pages/AccessDenied";

interface FarmerDetailsCardProps {
    farmer: any,
    onDelete: (id: number) => void;
}

const FarmerDetailsCard = ({ farmer, onDelete }: FarmerDetailsCardProps) => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const user = useSelector(
        (state : any) => state.auth.user
    )

    const handleStatusChange = async (
        id: number,
        currentStatus: "Active" | "InActive"
    ) => {
        const newStatus = currentStatus === "Active" ? "InActive" : "Active";

        await dispatch(
            updateFarmerStatus({
                id,
                status: newStatus,
            })
        )
    }

    if (user.role === "Technician") {
        return <AccessDenied />
    }

    return (
        <Card
            className="w-80 shadow-md pr-3 mr-3 cursor-default"
            onClick={() => navigate(`/farmers/${farmer.id}`)}
        >
            <CardContent className="p-5">
                <div
                    className="flex items-center justify-between"
                >

                    <div
                        className="flex items-center gap-4"
                    >
                        <Sprout className="h-15 w-13 rounded-full object-cover" />
                        <div>
                            <h2 className="text-lg font-semibold">
                                {farmer.fullName}
                            </h2>
                            <h2 className="text-lg font-semibold">
                                {farmer.farmerId}
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                {farmer.village}, {farmer.district}
                            </p>

                            <p className="text-sm text-muted-foreground">
                                {farmer.state}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-1">

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation()
                                onDelete(farmer.id);
                            }}
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>

                </div>

                <div className="mt-5 border-t pt-4">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                            Mobile
                        </span>
                        <span className="font-medium">
                            {farmer.mobileNumber}
                        </span>
                    </div>

                    <div className="flex justify-between text-sm mt-3">

                        <span className="text-sm text-slate-500">
                            Status
                        </span>


                        {farmer.status === "Active" && (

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


                        {farmer.status === "InActive" && (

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

                        {farmer.status !== "Active" &&
                            farmer.status !== "InActive" && (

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
                                    {farmer.status || "Unknown"}
                                </span>

                            )}

                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default FarmerDetailsCard