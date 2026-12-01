import {
  ArrowLeft,
  Mail,
  Phone,
  User,
  CalendarDays,
  Edit,
  CircleCheck,
  HardHat,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/Store/store";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { getTechnician } from "@/Slices/technicianSlice";

import AccessDenied from "./AccessDenied";

const TechnicianDetails = () => {

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { id } = useParams();

  const technician = useSelector(
    (state: any) => state.technicians.technician
  )

  const loading = useSelector(
    (state: any) => state.technicians.loading
  )

  const user = useSelector(
    (state: any) => state.auth.user
  )

  if (id) {
    useEffect(() => {
      dispatch(getTechnician(Number(id)))
    }, [id, dispatch])
  }

  if (!technician) {
    return <div>Loading...</div>;
  }

  if (user.role === "Technician") {
    return <AccessDenied />
  }

  return (
    <div className="min-h-screen bg-slate-50 p-20 ml-44">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => navigate('/technicians')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Technician Details
            </h1>

            <p className="text-sm text-slate-500">
              View technician information
            </p>
          </div>

        </div>

        <Button
          type="button"
          className="flex items-center gap-2 bg-[#1F4E79] hover:bg-[#173A5C]"
          onClick={() => navigate(`/updateTechnician/${id}`)}
        >
          <Edit className="h-4 w-4" />
          Edit Technician
        </Button>

      </div>

      {/* Technician Summary */}
      <Card className="mb-6 border-0 shadow-sm">

        <CardContent className="p-6">

          <div className="flex items-center gap-5">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
              <HardHat className="h-10 w-10 text-blue-600" />
            </div>

            <div>

              <h2 className="text-2xl font-semibold text-slate-900">
                {technician.name}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {technician.email}
              </p>

              <div className="mt-3 flex items-center gap-4 text-sm">

                {/* Status */}
                <div
                  className={
                    technician.status === "Active"
                      ? "flex items-center gap-2 text-green-600"
                      : "flex items-center gap-2 text-red-600"
                  }
                >
                  <CircleCheck className="h-4 w-4" />

                  <span>
                    {technician.status}
                  </span>
                </div>

              </div>

            </div>

          </div>

        </CardContent>

      </Card>

      {/* Details */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Personal Information */}
        <Card className="border-0 shadow-sm lg:col-span-2">

          <CardHeader>

            <CardTitle className="text-lg">
              Personal Information
            </CardTitle>

          </CardHeader>

          <CardContent>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

              {/* Full Name */}
              <div className="flex items-center gap-4">

                <div className="rounded-lg bg-slate-100 p-3">
                  <User className="h-5 w-5 text-slate-600" />
                </div>

                <div>

                  <p className="text-sm text-slate-500">
                    Full Name
                  </p>

                  <p className="font-medium text-slate-900">
                    {technician.name}
                  </p>

                </div>

              </div>

              {/* Email */}
              <div className="flex items-center gap-4">

                <div className="rounded-lg bg-slate-100 p-3">
                  <Mail className="h-5 w-5 text-slate-600" />
                </div>

                <div>

                  <p className="text-sm text-slate-500">
                    Email
                  </p>

                  <p className="font-medium text-slate-900">
                    {technician.email}
                  </p>

                </div>

              </div>

              {/* Mobile */}
              <div className="flex items-center gap-4">

                <div className="rounded-lg bg-slate-100 p-3">
                  <Phone className="h-5 w-5 text-slate-600" />
                </div>

                <div>

                  <p className="text-sm text-slate-500">
                    Mobile Number
                  </p>

                  <p className="font-medium text-slate-900">
                    {technician.phoneNumber}
                  </p>

                </div>

              </div>

              {/* Status */}
              <div className="flex items-center gap-4">

                <div className="rounded-lg bg-slate-100 p-3">
                  <CircleCheck className="h-5 w-5 text-slate-600" />
                </div>

                <div>

                  <p className="text-sm text-slate-500">
                    Status
                  </p>

                  <p className="font-medium text-slate-900">
                    {technician.status}
                  </p>

                </div>

              </div>

            </div>

          </CardContent>

        </Card>

        {/* Account Information */}
        <Card className="border-0 shadow-sm">

          <CardHeader>

            <CardTitle className="text-lg">
              Account Information
            </CardTitle>

          </CardHeader>

          <CardContent>

            <div className="space-y-6">

              {/* Created On */}
              <div className="flex items-center gap-4">

                <div className="rounded-lg bg-slate-100 p-3">
                  <CalendarDays className="h-5 w-5 text-slate-600" />
                </div>

                <div>

                  <p className="text-sm text-slate-500">
                    Created On
                  </p>

                  <p className="font-medium text-slate-900">
                    {technician.createdAt}
                  </p>

                </div>

              </div>

              {/* Technician Status */}
              <div className="flex items-center gap-4">

                <div className="rounded-lg bg-blue-50 p-3">
                  <CircleCheck className="h-5 w-5 text-blue-600" />
                </div>

                <div>

                  <p className="text-sm text-slate-500">
                    Technician Status
                  </p>

                  <p className="font-medium text-slate-900">
                    {technician.status}
                  </p>

                </div>

              </div>

            </div>

          </CardContent>

        </Card>

      </div>

    </div>
  );
};

export default TechnicianDetails;

