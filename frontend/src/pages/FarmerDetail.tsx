import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  Map,
  Hash,
  Edit,
  Tractor,
  CircleCheck
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { getFarmer } from "@/Slices/farmerSlice";
import type {
  RootState,
  AppDispatch,
} from "@/Store/store";

import AccessDenied from "./AccessDenied";

const FarmerDetails = () => {

  const farmer = useSelector(
    (state: RootState) => state.farmers.farmer
  );

  const user = useSelector(
    (state: any) => state.auth.user
  )


  const { id } = useParams<{ id: string }>();


  const navigate = useNavigate();

  const dispatch = useDispatch<AppDispatch>();


  useEffect(() => {

    if (id) {

      dispatch(
        getFarmer(Number(id))
      );

    }

  }, [id, dispatch]);


  if (!farmer) {

    return (

      <div className="min-h-screen bg-slate-50 px-4 py-22 sm:px-6 lg:px-8 ml-44">

        <div className="mx-auto max-w-5xl">

          <div className="mb-8 flex items-center justify-between">

            <div className="flex items-center gap-3">

              <Skeleton className="h-9 w-9 rounded-md" />

              <div className="space-y-2">

                <Skeleton className="h-7 w-40" />

                <Skeleton className="h-4 w-48" />

              </div>

            </div>


            <Skeleton className="h-9 w-32 rounded-md" />

          </div>

          <Card className="mb-6">

            <CardContent className="p-6">

              <div className="flex items-center gap-5">

                <Skeleton className="h-20 w-20 rounded-full" />

                <div className="space-y-3">

                  <Skeleton className="h-7 w-48" />

                  <Skeleton className="h-4 w-28" />

                </div>

              </div>

            </CardContent>

          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">


            <Card className="lg:col-span-2">

              <CardHeader>

                <Skeleton className="h-6 w-40" />

              </CardHeader>

              <CardContent>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                  <Skeleton className="h-16 w-full" />

                  <Skeleton className="h-16 w-full" />

                  <Skeleton className="h-16 w-full" />

                </div>

              </CardContent>

            </Card>



            <Card>

              <CardHeader>

                <Skeleton className="h-6 w-24" />

              </CardHeader>

              <CardContent>

                <div className="space-y-6">

                  <Skeleton className="h-14 w-full" />

                  <Skeleton className="h-14 w-full" />

                  <Skeleton className="h-14 w-full" />

                </div>

              </CardContent>

            </Card>


          </div>

        </div>

      </div>

    );

  }

  if (user.role === "Technician") {
    return <AccessDenied />
  }

  return (

    <div className="min-h-screen bg-slate-50 px-4 py-22 ml-44 sm:px-6 lg:px-8">


      <div className="mx-auto max-w-5xl">

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">

            <Button
              type="button"
              onClick={() =>
                navigate("/farmers")
              }
              variant="ghost"
              size="icon"
            >

              <ArrowLeft className="h-5 w-5" />

            </Button>


            <div>

              <h1 className="text-2xl font-semibold text-slate-900">
                Farmer Details
              </h1>

              <p className="text-sm text-slate-500">
                View farmer information
              </p>

            </div>

          </div>


          <Button
            type="button"
            onClick={() =>
              navigate(
                `/updateFarmer/${farmer.id}`
              )
            }
            className="flex items-center gap-2"
          >

            <Edit className="h-4 w-4" />

            Edit Farmer

          </Button>


        </div>

        <Card className="mb-6 border-0 shadow-sm">

          <CardContent className="p-6">


            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">


              <div className="
                flex
                h-20
                w-20
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-green-50
              ">

                <Tractor
                  className="
                    h-10
                    w-10
                    text-green-600
                  "
                />

              </div>

              <div>

                <h2 className="text-2xl font-semibold text-slate-900">

                  {farmer.fullName}

                </h2>


                <div className="mt-2 flex items-center gap-2">

                  <Hash className="h-4 w-4 text-slate-400" />

                  <Badge
                    variant="secondary"
                    className="font-mono"
                  >
                    {farmer.farmerId}
                  </Badge>

                </div>

                <div className="mt-3 flex items-center gap-4 text-sm">

                  {/* Status */}
                  <div
                    className={
                      farmer.status === "Active"
                        ? "flex items-center gap-2 text-green-600"
                        : "flex items-center gap-2 text-red-600"
                    }
                  >
                    <CircleCheck className="h-4 w-4" />

                    <span>
                      {farmer.status}
                    </span>
                  </div>

                </div>

              </div>

            </div>

          </CardContent>

        </Card>


        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">


          <Card className="border-0 shadow-sm lg:col-span-2">


            <CardHeader>

              <CardTitle className="text-lg">
                Personal Information
              </CardTitle>

            </CardHeader>


            <Separator />


            <CardContent className="pt-6">


              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                <div className="flex items-center gap-4">

                  <div className="
                    rounded-lg
                    bg-slate-100
                    p-3
                  ">

                    <User className="h-5 w-5 text-slate-600" />

                  </div>


                  <div>

                    <p className="text-sm text-slate-500">
                      Full Name
                    </p>

                    <p className="font-medium text-slate-900">
                      {farmer.fullName}
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="
                    rounded-lg
                    bg-green-50
                    p-3
                  ">

                    <Hash className="h-5 w-5 text-green-600" />

                  </div>


                  <div>

                    <p className="text-sm text-slate-500">
                      Farmer ID
                    </p>

                    <p className="font-medium text-slate-900">
                      {farmer.farmerId}
                    </p>

                  </div>

                </div>


                <div className="flex items-center gap-4">

                  <div className="
                    rounded-lg
                    bg-slate-100
                    p-3
                  ">

                    <Phone className="h-5 w-5 text-slate-600" />

                  </div>


                  <div>

                    <p className="text-sm text-slate-500">
                      Mobile Number
                    </p>

                    <p className="font-medium text-slate-900">
                      {farmer.mobileNumber}
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="rounded-lg bg-slate-100 p-3">
                    <CircleCheck className="h-5 w-5 text-slate-600" />
                  </div>

                  <div>

                    <p className="text-sm text-slate-500">
                      Status
                    </p>

                    <p className="font-medium text-slate-900">
                      {farmer.status}
                    </p>

                  </div>

                </div>

              </div>

            </CardContent>

          </Card>


          <Card className="border-0 shadow-sm">


            <CardHeader>

              <CardTitle className="text-lg">
                Address
              </CardTitle>

            </CardHeader>


            <Separator />


            <CardContent className="pt-6">


              <div className="space-y-6">

                <div className="flex items-center gap-4">

                  <div className="
                    rounded-lg
                    bg-orange-50
                    p-3
                  ">

                    <MapPin className="h-5 w-5 text-orange-600" />

                  </div>


                  <div>

                    <p className="text-sm text-slate-500">
                      Village
                    </p>

                    <p className="font-medium text-slate-900">
                      {farmer.village}
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="
                    rounded-lg
                    bg-blue-50
                    p-3
                  ">

                    <Map className="h-5 w-5 text-blue-600" />

                  </div>


                  <div>

                    <p className="text-sm text-slate-500">
                      District
                    </p>

                    <p className="font-medium text-slate-900">
                      {farmer.district}
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="
                    rounded-lg
                    bg-purple-50
                    p-3
                  ">

                    <Map className="h-5 w-5 text-purple-600" />

                  </div>


                  <div>

                    <p className="text-sm text-slate-500">
                      State
                    </p>

                    <p className="font-medium text-slate-900">
                      {farmer.state}
                    </p>

                  </div>

                </div>


              </div>

            </CardContent>

          </Card>


        </div>


      </div>

    </div>

  );

};


export default FarmerDetails;

