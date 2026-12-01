import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { CircleUserRound, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface UserDetailCardProps {
    user: any,
    onDelete: (id : number) => void
}

const UserDetailCard = ({ user , onDelete}: UserDetailCardProps) => {

    const navigate = useNavigate();

    return (
        <Card
            className="w-80 shadow-md pr-3 mr-3 cursor-default"
            onClick={() => navigate(`/user/${user.id}`)}

        >
            <CardContent className="p-5">
                <div className="flex items-center justify-between">

                    <div
                        className="flex items-center gap-4"
                    >
                        <CircleUserRound className="h-15 w-13 rounded-full object-cover" />
                        <div>
                            <h2 className="text-lg font-semibold">
                                {user.fullName}
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                {user.email}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                {user.role}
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
                                onDelete(user.id);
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
                            {user.mobileNumber}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default UserDetailCard;