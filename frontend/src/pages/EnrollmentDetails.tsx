import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "@/Store/store";
import { getEnrollmentById } from "@/Slices/programFarmerSlice";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import {
  ArrowLeft,
  ClipboardList,
  User,
  CalendarDays,
  Phone,
  MapPin,
  UserRound,
} from "lucide-react";

const EnrollmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const enrollmentId = Number(id);

  const user = useSelector(
    (state: any) => state.auth.user
  )

  const { enrollment, loading, error } = useSelector(
    (state: RootState) => state.programFarmers
  );

  useEffect(() => {
    if (enrollmentId) {
      dispatch(getEnrollmentById(enrollmentId));
    }
  }, [dispatch, enrollmentId]);

  if (loading) {
    return (
      <div className="p-20 ml-44">
        <p>Loading enrollment...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-20 ml-44">
        <p className="text-red-500">
          Unable to load enrollment.
        </p>

        <Button
          className="mt-4"
          variant="outline"
          onClick={() => navigate(-1)}
        >
          Go Back
        </Button>
      </div>
    );
  }

  if (!enrollment) {
    return (
      <div className="p-20 ml-44">
        <p>Enrollment not found.</p>

        <Button
          className="mt-4"
          variant="outline"
          onClick={() => navigate(-1)}
        >
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="p-20 ml-44 space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Button
            variant="ghost"
            className="mb-3 px-0"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          <h1 className="text-3xl font-bold">
            Enrollment Details
          </h1>

          <p className="text-muted-foreground mt-1">
            View farmer and program enrollment information
          </p>
        </div>

        {(user.type === "TECHNICIAN") && (
          <Button
            onClick={() =>
              navigate(`/enrollments/${enrollment.id}/form`)
            }
          >
            <ClipboardList className="mr-2 h-4 w-4" />
            Open Form
          </Button>
        )}


      </div>

      {/* Farmer Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Farmer Details
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <p className="text-sm text-muted-foreground">
                Name
              </p>

              <p className="font-medium mt-1">
                {enrollment.farmer?.fullName || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <Phone className="h-4 w-4" />
                Phone
              </p>

              <p className="font-medium mt-1">
                {enrollment.farmer?.mobileNumber || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                Village
              </p>

              <p className="font-medium mt-1">
                {enrollment.farmer?.village || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Status
              </p>

              <p className="font-medium mt-1">
                {enrollment.farmer?.status || "-"}
              </p>
            </div>

          </div>
        </CardContent>
      </Card>

      {/* Program Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            Program Details
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <p className="text-sm text-muted-foreground">
                Program Name
              </p>

              <p className="font-medium mt-1">
                {enrollment.program?.programName || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Status
              </p>

              <p className="font-medium mt-1">
                {enrollment.program?.status || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <CalendarDays className="h-4 w-4" />
                Start Date
              </p>

              <p className="font-medium mt-1">
                {enrollment.program?.startDate || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <CalendarDays className="h-4 w-4" />
                End Date
              </p>

              <p className="font-medium mt-1">
                {enrollment.program?.endDate || "-"}
              </p>
            </div>

          </div>
        </CardContent>
      </Card>

      {/* Enrollment Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserRound className="h-5 w-5" />
            Enrollment Information
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <p className="text-sm text-muted-foreground">
                Enrollment ID
              </p>

              <p className="font-medium mt-1">
                #{enrollment.id}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Technician
              </p>

              <p className="font-medium mt-1">
                {enrollment.technician?.name || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Enrollment Date
              </p>

              <p className="font-medium mt-1">
                {enrollment.enrollmentDate || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Enrollment Status
              </p>

              <p className="font-medium mt-1">
                {enrollment.enrollmentStatus || "-"}
              </p>
            </div>

          </div>

          <Separator />

          <div className="flex justify-end">
            {(user.type === "TECHNICIAN") && (
              <Button
                onClick={() =>
                  navigate(`/enrollments/${enrollment.id}/form`)
                }
              >
                <ClipboardList className="mr-2 h-4 w-4" />
                Open Enrollment Form
              </Button>
            )}

            {(user.type === "USER") && (
              <Button
                onClick={() =>
                  navigate(`/enrollment-responses/${enrollment.id}`)
                }
              >
                <ClipboardList className="mr-2 h-4 w-4" />
                View Responses
              </Button>
            )}
          </div>

        </CardContent>
      </Card>

    </div>
  );
};

export default EnrollmentDetails;
