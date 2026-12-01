import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "@/Store/store";

import {
  getEnrollmentResponses,
  clearEnrollmentResponses,
} from "@/Slices/enrollmentResponseSlice";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  ClipboardList,
  HardHat,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";


const EnrollmentResponses = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const dispatch = useDispatch<AppDispatch>();

  const enrollment_id = Number(id);

  const {
    responses,
    loading,
    error,
  } = useSelector(
    (state: RootState) =>
      state.enrollmentResponse
  );


  useEffect(() => {

    if (enrollment_id) {
      console.log("Enrollment id: ", enrollment_id)
      dispatch(
        getEnrollmentResponses(enrollment_id)
      );
    }

    return () => {
      dispatch(clearEnrollmentResponses());
    };

  }, [dispatch, enrollment_id]);


  /*
   * Sort responses according to
   * form question display order.
   *
   * API currently returns answers by
   * EnrollmentAnswer id, so we should
   * not depend on API order.
   */
  const sortedResponses = [...responses].sort(
    (a: any, b: any) =>
      (a.formQuestion?.displayOrder ?? 0) -
      (b.formQuestion?.displayOrder ?? 0)
  );


  /*
   * Convert different answer types
   * into readable text.
   */
  const formatAnswer = (answer: any) => {

    if (
      answer === null ||
      answer === undefined ||
      answer === ""
    ) {
      return "Not answered";
    }

    if (Array.isArray(answer)) {
      return answer.join(", ");
    }

    return String(answer);
  };


  if (loading) {

    return (
      <div className="min-h-screen bg-slate-50 p-20 ml-44">

        <div className="mx-auto max-w-6xl space-y-6">

          <Skeleton className="h-10 w-56" />

          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-40" />
            </CardHeader>

            <CardContent>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                {Array.from({
                  length: 6
                }).map((_, index) => (

                  <div
                    key={index}
                    className="space-y-2"
                  >
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-5 w-40" />
                  </div>

                ))}

              </div>

            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-56" />
            </CardHeader>

            <CardContent className="space-y-6">

              {Array.from({
                length: 5
              }).map((_, index) => (

                <div
                  key={index}
                  className="space-y-2"
                >
                  <Skeleton className="h-4 w-72" />
                  <Skeleton className="h-5 w-40" />
                </div>

              ))}

            </CardContent>
          </Card>

        </div>

      </div>
    );
  }


  if (error) {

    return (
      <div className="min-h-screen bg-slate-50 p-20 ml-44">

        <div className="mx-auto max-w-6xl">

          <Button
            variant="ghost"
            className="mb-4 px-0"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          <Card>

            <CardContent className="flex flex-col items-center justify-center py-16">

              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">

                <ClipboardList className="h-7 w-7 text-red-500" />

              </div>

              <h2 className="text-lg font-semibold">
                Unable to load responses
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {error}
              </p>

            </CardContent>

          </Card>

        </div>

      </div>
    );
  }


  /*
   * No answers submitted yet.
   */
  if (!responses || responses.length === 0) {

    return (
      <div className="min-h-screen bg-slate-50 p-20 ml-44">

        <div className="mx-auto max-w-6xl">

          <Button
            variant="ghost"
            className="mb-4 px-0"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          <Card>

            <CardContent className="flex flex-col items-center justify-center py-16">

              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">

                <ClipboardList className="h-7 w-7 text-blue-600" />

              </div>

              <h2 className="text-lg font-semibold text-slate-900">
                No Responses Found
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                No questionnaire responses have been submitted for this enrollment.
              </p>

            </CardContent>

          </Card>

        </div>

      </div>
    );
  }


  /*
   * Since every response contains the
   * enrollment information, we can use
   * the first response to display the
   * common enrollment details.
   */
  const firstResponse: any = sortedResponses[0];

  const enrollment =
    firstResponse.programFarmer;

  const farmer =
    enrollment?.farmer;

  const program =
    enrollment?.program;

  const technician =
    firstResponse.technician;


  return (
    <div className="min-h-screen bg-slate-50 p-20 ml-44">

      <div className="mx-auto max-w-6xl space-y-6">

        {/* Header */}

        <div>

          <Button
            variant="ghost"
            className="mb-3 px-0"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">

              <ClipboardList className="h-5 w-5 text-blue-600" />

            </div>

            <div>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Enrollment Responses
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                View submitted questionnaire responses.
              </p>

            </div>

          </div>

        </div>


        {/* Farmer Details */}

        <Card className="border-slate-200 bg-white shadow-sm">

          <CardHeader className="border-b border-slate-100">

            <CardTitle className="flex items-center gap-2">

              <User className="h-5 w-5 text-blue-600" />

              Farmer Details

            </CardTitle>

          </CardHeader>


          <CardContent className="pt-6">

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <div>

                <p className="text-sm text-muted-foreground">
                  Farmer Name
                </p>

                <p className="mt-1 font-medium">
                  {farmer?.fullName || "-"}
                </p>

              </div>


              <div>

                <p className="text-sm text-muted-foreground">
                  Farmer ID
                </p>

                <p className="mt-1 font-medium">
                  {farmer?.farmerId || "-"}
                </p>

              </div>


              <div>

                <p className="flex items-center gap-1 text-sm text-muted-foreground">

                  <Phone className="h-4 w-4" />

                  Phone

                </p>

                <p className="mt-1 font-medium">
                  {farmer?.mobileNumber || "-"}
                </p>

              </div>


              <div>

                <p className="flex items-center gap-1 text-sm text-muted-foreground">

                  <MapPin className="h-4 w-4" />

                  Village

                </p>

                <p className="mt-1 font-medium">
                  {farmer?.village || "-"}
                </p>

              </div>


              <div>

                <p className="text-sm text-muted-foreground">
                  District
                </p>

                <p className="mt-1 font-medium">
                  {farmer?.district || "-"}
                </p>

              </div>


              <div>

                <p className="text-sm text-muted-foreground">
                  State
                </p>

                <p className="mt-1 font-medium">
                  {farmer?.state || "-"}
                </p>

              </div>

            </div>

          </CardContent>

        </Card>


        {/* Program + Enrollment Details */}

        <Card className="border-slate-200 bg-white shadow-sm">

          <CardHeader className="border-b border-slate-100">

            <CardTitle className="flex items-center gap-2">

              <ClipboardList className="h-5 w-5 text-blue-600" />

              Enrollment Information

            </CardTitle>

          </CardHeader>


          <CardContent className="pt-6">

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <div>

                <p className="text-sm text-muted-foreground">
                  Program
                </p>

                <p className="mt-1 font-medium">
                  {program?.programName || "-"}
                </p>

              </div>


              <div>

                <p className="text-sm text-muted-foreground">
                  Enrollment ID
                </p>

                <p className="mt-1 font-medium">
                  #{enrollment?.id || enrollment_id}
                </p>

              </div>


              <div>

                <p className="flex items-center gap-1 text-sm text-muted-foreground">

                  <CalendarDays className="h-4 w-4" />

                  Enrollment Date

                </p>

                <p className="mt-1 font-medium">
                  {enrollment?.enrollmentDate || "-"}
                </p>

              </div>


              <div>

                <p className="text-sm text-muted-foreground">
                  Enrollment Status
                </p>

                <p className="mt-1 font-medium">
                  {enrollment?.enrollmentStatus || "-"}
                </p>

              </div>

            </div>

          </CardContent>

        </Card>


        {/* Technician Details */}

        <Card className="border-slate-200 bg-white shadow-sm">

          <CardHeader className="border-b border-slate-100">

            <CardTitle className="flex items-center gap-2">

              <HardHat className="h-5 w-5 text-blue-600" />

              Technician Details

            </CardTitle>

          </CardHeader>


          <CardContent className="pt-6">

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <div>

                <p className="text-sm text-muted-foreground">
                  Technician Name
                </p>

                <p className="mt-1 font-medium">
                  {technician?.name || "-"}
                </p>

              </div>


              <div>

                <p className="text-sm text-muted-foreground">
                  Technician ID
                </p>

                <p className="mt-1 font-medium">
                  {technician?.technicianId || "-"}
                </p>

              </div>

            </div>

          </CardContent>

        </Card>


        {/* Questionnaire Responses */}

        <Card className="overflow-hidden border-slate-200 bg-white shadow-sm">

          <CardHeader className="border-b border-slate-100">

            <div className="flex items-center justify-between">

              <div>

                <CardTitle className="flex items-center gap-2">

                  <CheckCircle2 className="h-5 w-5 text-green-600" />

                  Questionnaire Responses

                </CardTitle>

                <p className="mt-1 text-sm text-muted-foreground">
                  {sortedResponses.length} questions answered
                </p>

              </div>

            </div>

          </CardHeader>


          <CardContent className="p-0">

            {sortedResponses.map(
              (response: any, index: number) => (

                <div
                  key={response.id}
                  className="border-b border-slate-100 p-6 last:border-b-0"
                >

                  <div className="flex gap-4">

                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">

                      {String(index + 1).padStart(2, "0")}

                    </div>


                    <div className="min-w-0 flex-1">

                      <p className="text-sm font-medium leading-6 text-slate-900">

                        {response.formQuestion?.question}

                      </p>


                      <div className="mt-3 rounded-lg bg-slate-50 px-4 py-3">

                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                          Answer
                        </p>

                        <p className="mt-1 text-sm font-semibold text-slate-900">

                          {formatAnswer(
                            response.answer
                          )}

                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              )
            )}

          </CardContent>

        </Card>

      </div>

    </div>
  );
};

export default EnrollmentResponses;

