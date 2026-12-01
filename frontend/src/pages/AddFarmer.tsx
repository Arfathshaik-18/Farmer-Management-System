import {
  User,
  Phone,
  MapPin,
  Building2,
  Map,
  ArrowLeft,
  CircleCheck
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";

import AccessDenied from "./AccessDenied";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { addFarmer } from "@/Slices/farmerSlice";
import type { AppDispatch } from "@/Store/store";

import { toast } from "sonner";

const AddFarmer = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [village, setVillage] = useState("");
  const [district, setDistrict] = useState("");
  const [state, setState] = useState("");
  const [status, setStatus] = useState("Active");

  const [loading, setLoading] = useState(false);

  const user = useSelector(
    (state : any) => state.auth.user
  )

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (loading) return;

    const farmerData = {
      fullName,
      mobileNumber,
      village,
      district,
      state,
      status
    };

    try {
      setLoading(true);

      await dispatch(addFarmer(farmerData)).unwrap();

      toast.success("Farmer added successfully!");

      navigate("/farmers");
    } catch (error: any) {
      console.log("Add Farmer Error:", error);

      if (error?.status === 409) {
        toast.error("Farmer already exists.");
      } else {
        toast.error(
          error?.message || "Failed to add farmer. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  if (user.role === "Technician") {
        return <AccessDenied />
    }

  return (
    <div className="min-h-screen bg-slate-50 px-12 py-21 sm:px-6 lg:px-12 ml-44">

      <div className="mx-auto mb-8 max-w-4xl">

        <div className="flex items-start gap-3">

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => navigate("/farmers")}
            className="mt-1"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Add New Farmer
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Add farmer information and location details.
            </p>
          </div>

        </div>
      </div>

      <Card className="mx-auto w-full max-w-4xl border-slate-200 shadow-sm">

        <CardHeader className="bg-white">

          <CardTitle className="text-lg">
            Farmer Information
          </CardTitle>

          <CardDescription>
            Enter the details of the farmer below.
          </CardDescription>

        </CardHeader>

        <Separator />

        <CardContent className="p-6 sm:p-8">

          <form onSubmit={handleSubmit} className="space-y-8">

            <div>

              <h2 className="mb-4 text-sm font-medium text-slate-900">
                Basic Information
              </h2>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                <div className="space-y-2">

                  <Label htmlFor="fullName">
                    Full Name
                  </Label>

                  <div className="relative">

                    <User
                      className="absolute left-3 top-1/2 h-4 w-4
                      -translate-y-1/2 text-slate-400"
                    />

                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Enter farmer name"
                      className="pl-10"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />

                  </div>

                </div>

                <div className="space-y-2">

                  <Label htmlFor="mobileNumber">
                    Mobile Number
                  </Label>

                  <div className="relative">

                    <Phone
                      className="absolute left-3 top-1/2 h-4 w-4
                      -translate-y-1/2 text-slate-400"
                    />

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

              </div>

            </div>

            <div>

              <h2 className="mb-4 text-sm font-medium text-slate-900">
                Farmer Status
              </h2>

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

                    <option value="InActive">
                      Inactive
                    </option>

                  </select>

                </div>

              </div>
            </div>

            <div>

              <h2 className="mb-4 text-sm font-medium text-slate-900">
                Location Information
              </h2>

              <div className="space-y-6">

                <div className="space-y-2">

                  <Label htmlFor="village">
                    Village
                  </Label>

                  <div className="relative">

                    <MapPin
                      className="absolute left-3 top-1/2 h-4 w-4
                      -translate-y-1/2 text-slate-400"
                    />

                    <Input
                      id="village"
                      type="text"
                      placeholder="Enter village name"
                      className="pl-10"
                      value={village}
                      onChange={(e) =>
                        setVillage(e.target.value)
                      }
                    />

                  </div>

                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                  <div className="space-y-2">

                    <Label htmlFor="district">
                      District
                    </Label>

                    <div className="relative">

                      <Building2
                        className="absolute left-3 top-1/2 h-4 w-4
                        -translate-y-1/2 text-slate-400"
                      />

                      <Input
                        id="district"
                        type="text"
                        placeholder="Enter district"
                        className="pl-10"
                        value={district}
                        onChange={(e) =>
                          setDistrict(e.target.value)
                        }
                      />

                    </div>

                  </div>

                  <div className="space-y-2">

                    <Label htmlFor="state">
                      State
                    </Label>

                    <div className="relative">

                      <Map
                        className="absolute left-3 top-1/2 h-4 w-4
                        -translate-y-1/2 text-slate-400"
                      />

                      <Input
                        id="state"
                        type="text"
                        placeholder="Enter state"
                        className="pl-10"
                        value={state}
                        onChange={(e) =>
                          setState(e.target.value)
                        }
                      />

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div>

              <Separator className="mb-6" />

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/farmers")}
                  disabled={loading}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={loading}
                >

                  {loading ? (
                    <Skeleton className="h-4 w-24 bg-white/30" />
                  ) : (
                    "Add Farmer"
                  )}

                </Button>

              </div>

            </div>

          </form>

        </CardContent>

      </Card>
    </div>
  );
};

export default AddFarmer;

