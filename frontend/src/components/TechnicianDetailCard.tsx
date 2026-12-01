import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { HardHat, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import AccessDenied from "@/pages/AccessDenied";

interface TechnicianDetailCardProps {
    technician: any;
    onDelete : (id : number) => void;
}

const TechnicianDetailCard = ({ technician, onDelete }: TechnicianDetailCardProps) => {

    const navigate = useNavigate();

    const user = useSelector(
        (state : any) => state.auth.user
    )

    if (user.role === "Technician") {
        return <AccessDenied />
    }

    return (
        <Card className="w-80 shadow-md pr-3 mr-3 cursor-default"
            onClick={() => navigate(`/technicians/${technician.id}`)}>
            <CardContent className="p-5">

                <div className="flex items-center justify-between">

                    <div className="flex items-center gap-4">

                        <HardHat className="h-15 w-13 rounded-full object-cover" />

                        <div>
                            <h2 className="text-lg font-semibold">
                                {technician.name}
                            </h2>

                            <h2 className="text-lg font-semibold">
                                {technician.technicianId}
                            </h2>

                            <p className="text-sm text-muted-foreground">
                                {technician.email}
                            </p>

                        </div>

                    </div>

                    <div className="flex gap-1">

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 cursor-pointer"
                            onClick={(e) => {

                                e.stopPropagation();
                                onDelete(technician.id);
                            }
                            }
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
                            {technician.phoneNumber}
                        </span>
                    </div>

                    <div className="flex justify-between text-sm mt-3">

                        <span className="text-sm text-slate-500">
                            Status
                        </span>


                        {technician.status === "Active" && (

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


                        {technician.status === "InActive" && (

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

                        {technician.status !== "Active" &&
                            technician.status !== "InActive" && (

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
                                    {technician.status || "Unknown"}
                                </span>

                            )}

                    </div>

                </div>

            </CardContent>
        </Card>
    );
};

export default TechnicianDetailCard;

