import { ShieldX, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const AccessDenied = () => {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 ml-44">

            <div className="w-full max-w-md border-0 ">

                <div className="flex flex-col items-center text-center p-10">

                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50 mb-6">
                        <ShieldX className="h-10 w-10 text-red-500" />
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Access Restricted
                    </h1>

                    <p className="mt-3 text-slate-500">
                        You don't have permission to access this page.
                        Please contact an administrator if you think this is a mistake.
                    </p>

                    <Button
                        onClick={() => navigate("/home")}
                        className="mt-8 flex items-center gap-2"
                    >
                        <Home className="h-4 w-4" />
                        Go to Home
                    </Button>

                </div>

            </div>

        </div>
    );
};

export default AccessDenied;