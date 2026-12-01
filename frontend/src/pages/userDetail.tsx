import {
  ArrowLeft,
  Mail,
  Phone,
  Shield,
  User,
  CalendarDays,
  Edit,
  CircleCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import AccessDenied from "./AccessDenied";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useNavigate, useParams } from "react-router-dom";

import type { RootState, AppDispatch } from "@/Store/store";

import { getUser } from "@/Slices/userSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";


const UserDetails = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { id } = useParams();

  const user = useSelector(
    (state: RootState) => state.users.user
  );

  const loading = useSelector(
    (state: RootState) => state.users.loading
  );

  useEffect(() => {
    if (id) {
      dispatch(getUser(Number(id)));
    }
  }, [id, dispatch]);

  // Loading Skeleton
  if (loading || !user) {
    return (
      <div className="min-h-screen bg-slate-50 p-20 ml-44">

        {/* Header Skeleton */}
        <div className="mb-6 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <Skeleton className="h-10 w-10 rounded-md" />

            <div className="space-y-2">
              <Skeleton className="h-7 w-40" />
              <Skeleton className="h-4 w-56" />
            </div>

          </div>

          <Skeleton className="h-10 w-28 rounded-md" />

        </div>

        {/* User Summary Skeleton */}
        <Card className="mb-6 border-0 shadow-sm">

          <CardContent className="p-6">

            <div className="flex items-center gap-5">

              <Skeleton className="h-20 w-20 rounded-full" />

              <div className="space-y-3">

                <Skeleton className="h-7 w-48" />

                <Skeleton className="h-4 w-56" />

                <div className="flex gap-4">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-20" />
                </div>

              </div>

            </div>

          </CardContent>

        </Card>

        {/* Details Skeleton */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Personal Information */}
          <Card className="border-0 shadow-sm lg:col-span-2">

            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>

            <CardContent>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4"
                  >

                    <Skeleton className="h-11 w-11 rounded-lg" />

                    <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-4 w-32" />
                    </div>

                  </div>
                ))}

              </div>

            </CardContent>

          </Card>

          {/* Account Information */}
          <Card className="border-0 shadow-sm">

            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>

            <CardContent>

              <div className="space-y-6">

                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4"
                  >

                    <Skeleton className="h-11 w-11 rounded-lg" />

                    <div className="space-y-2">
                      <Skeleton className="h-4 w-28" />
                      <Skeleton className="h-4 w-32" />
                    </div>

                  </div>
                ))}

              </div>

            </CardContent>

          </Card>

        </div>

      </div>
    );
  }

  
  return (
    <div className="min-h-screen bg-slate-50 p-20 ml-44">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <Button
            type="button"
            onClick={() => navigate("/users")}
            variant="ghost"
            size="icon"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <div>

            <h1 className="text-2xl font-semibold text-slate-900">
              User Details
            </h1>

            <p className="text-sm text-slate-500">
              View user account information
            </p>

          </div>

        </div>

        <Button
          type="button"
          onClick={() =>
            navigate(`/updateUser/${user.id}`)
          }
          className="flex items-center gap-2 bg-[#1F4E79] hover:bg-[#173A5C]"
        >
          <Edit className="h-4 w-4" />
          Edit User
        </Button>

      </div>

      {/* User Summary */}
      <Card className="mb-6 border-0 shadow-sm">

        <CardContent className="p-6">

          <div className="flex items-center gap-5">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">

              <User className="h-10 w-10 text-blue-600" />

            </div>

            <div>

              <h2 className="text-2xl font-semibold text-slate-900">
                {user.fullName}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {user.email}
              </p>

              <div className="mt-3 flex items-center gap-4 text-sm">

                {/* Role */}
                <div className="flex items-center gap-2 text-slate-600">

                  <Shield className="h-4 w-4 text-blue-500" />

                  <span>
                    {user.role}
                  </span>

                </div>

                {/* Status */}
                <div
                  className={
                    user.status === "Active"
                      ? "flex items-center gap-2 text-green-600"
                      : "flex items-center gap-2 text-red-600"
                  }
                >

                  <CircleCheck className="h-4 w-4" />

                  <span>
                    {user.status}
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
                    {user.fullName}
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
                    {user.email}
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
                    {user.mobileNumber}
                  </p>

                </div>

              </div>

              {/* Role */}
              <div className="flex items-center gap-4">

                <div className="rounded-lg bg-slate-100 p-3">

                  <Shield className="h-5 w-5 text-slate-600" />

                </div>

                <div>

                  <p className="text-sm text-slate-500">
                    Role
                  </p>

                  <p className="font-medium text-slate-900">
                    {user.role}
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
                    {user.createdAt}
                  </p>

                </div>

              </div>

              {/* User Role */}
              <div className="flex items-center gap-4">

                <div className="rounded-lg bg-blue-50 p-3">

                  <Shield className="h-5 w-5 text-blue-600" />

                </div>

                <div>

                  <p className="text-sm text-slate-500">
                    User Role
                  </p>

                  <p className="font-medium text-slate-900">
                    {user.role}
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

export default UserDetails;

