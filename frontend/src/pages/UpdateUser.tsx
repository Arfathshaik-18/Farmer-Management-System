import {
  User,
  Mail,
  Phone,
  Shield,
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

import { getUser, updateUser } from "@/Slices/userSlice";
import type { AppDispatch, RootState } from "@/Store/store";

import AccessDenied from "./AccessDenied";

const UpdateUser = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { id } = useParams();

  const user = useSelector(
    (state: RootState) => state.users.user
  );

  const loading = useSelector(
    (state: RootState) => state.users.loading
  );

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [role, setRole] = useState("Field Officer");
  const [status, setStatus] = useState("Active");

  const [updating, setUpdating] = useState(false);

  // Get user
  useEffect(() => {
    if (id) {
      dispatch(getUser(Number(id)));
    }
  }, [id, dispatch]);

  // Populate form with user data
  useEffect(() => {
    if (user) {
      setFullName(user.fullName ?? "");
      setEmail(user.email ?? "");
      setMobileNumber(user.mobileNumber ?? "");
      setRole(user.role ?? "Field Officer");
      setStatus(user.status ?? "Active");
    }
  }, [user]);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!id || !user) return;

    const userData = {
      fullName,
      email,
      mobileNumber,
      role,
      status,
    };

    try {
      setUpdating(true);

      await dispatch(
        updateUser({
          id: Number(id),
          userData,
        })
      ).unwrap();

      alert("User Updated Successfully");

      navigate(`/user/${id}`);
    } catch (error) {
      console.error("User update failed:", error);

      alert("Failed to update user");
    } finally {
      setUpdating(false);
    }
  };

  // Loading Skeleton
  if (loading || !user) {
    return (
      <div className="min-h-screen bg-slate-50 p-20 ml-44">

        {/* Header Skeleton */}
        <div className="mb-8 ml-25 flex gap-3">

          <Skeleton className="h-10 w-10 rounded-md" />

          <div className="space-y-2">
            <Skeleton className="h-7 w-40" />
            <Skeleton className="h-4 w-72" />
          </div>

        </div>

        {/* Card Skeleton */}
        <Card className="ml-34 max-w-3xl border-slate-200 shadow-sm">

          <CardHeader className="border-b bg-white">

            <Skeleton className="h-6 w-40" />

            <Skeleton className="mt-2 h-4 w-72" />

          </CardHeader>

          <CardContent className="p-6">

            <div className="space-y-6">

              {/* Full Name + Email */}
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

              {/* Mobile + Role */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                <div className="space-y-2">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-9 w-full" />
                </div>

                <div className="space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-9 w-full" />
                </div>

              </div>

              {/* Status */}
              <div className="space-y-2">

                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-9 w-full" />

              </div>

              {/* Buttons */}
              <div className="mt-10 flex justify-end gap-3 border-t pt-6">

                <Skeleton className="h-9 w-20" />
                <Skeleton className="h-9 w-28" />

              </div>

            </div>

          </CardContent>

        </Card>

      </div>
    );
  }

  // Field Officer cannot update users
  if (user.role !== "Super Admin") {
    return <AccessDenied />;
  }

  return (
    <div className="min-h-screen bg-slate-50 p-20 ml-44">

      {/* Header */}
      <div className="mb-8 ml-25 flex gap-3">

        <Button
          type="button"
          onClick={() => navigate(`/user/${id}`)}
          variant="ghost"
          size="icon"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div>

          <h1 className="text-2xl font-semibold text-slate-900">
            Update User
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Update the user's account information.
          </p>

        </div>

      </div>

      {/* User Information Card */}
      <Card className="ml-34 max-w-3xl border-slate-200 shadow-sm">

        <CardHeader className="border-b bg-white">

          <CardTitle className="text-lg">
            User Information
          </CardTitle>

          <CardDescription>
            Update the details of the user below.
          </CardDescription>

        </CardHeader>

        <CardContent className="p-6">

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
                    value={fullName}
                    onChange={(e) =>
                      setFullName(e.target.value)
                    }
                    required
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
                    required
                  />

                </div>

              </div>

            </div>

            {/* Mobile + Role */}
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
                    value={mobileNumber}
                    onChange={(e) =>
                      setMobileNumber(e.target.value)
                    }
                    required
                  />

                </div>

              </div>

              {/* Role */}

              <div className="space-y-2">

                <Label htmlFor="role">
                  User Role
                </Label>

                <div className="relative">

                  <Shield className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <select
                    id="role"
                    value={role}
                    onChange={(e) =>
                      setRole(e.target.value)
                    }
                    className="h-9 w-full rounded-md border border-input bg-background pl-10 pr-3 text-sm shadow-xs outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                  >

                    <option value="Field Officer">
                      Field Officer
                    </option>

                    <option value="Admin">
                      Admin
                    </option>

                  </select>

                </div>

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
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value)
                  }
                  className="h-9 w-full rounded-md border border-input bg-background pl-10 pr-3 text-sm shadow-xs outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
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

            {/* Buttons */}
            <div className="mt-10 flex justify-end gap-3 border-t pt-6">

              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/users")}
                disabled={updating}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={updating}
                className="bg-[#1F4E79] hover:bg-[#173A5C]"
              >
                {updating ? "Updating..." : "Update User"}
              </Button>

            </div>

          </form>

        </CardContent>

      </Card>

    </div>
  );
};

export default UpdateUser;

