import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  FolderPlus,
  ClipboardList,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

import ProgramDetails from "@/components/ProgramDetails";

import {
  getPrograms,
} from "@/Slices/programSlice";

import type {
  RootState,
  AppDispatch,
} from "@/Store/store";


const Programs = () => {

  const dispatch = useDispatch<AppDispatch>();

  const navigate = useNavigate();


  const programs = useSelector(
    (state: RootState) =>
      state.programs.programs
  );

  const user = useSelector(
    (state: any) => state.auth.user
  )

  const loading = useSelector(
    (state: RootState) =>
      state.programs.loading
  );


  useEffect(() => {

    dispatch(getPrograms());

  }, [dispatch]);


  /*
   * Same Skeleton structure as Farmers
   * but shaped like your original Program card.
   */

  const ProgramSkeleton = () => {

    return (

      <Card className="overflow-hidden border-slate-200 shadow-sm">

        <CardHeader>

          <div className="flex items-center justify-between gap-4">

            <div className="flex items-center gap-4">

              <Skeleton className="h-14 w-14 shrink-0 rounded-full" />

              <div className="space-y-3">

                <Skeleton className="h-5 w-40" />

                <Skeleton className="h-4 w-24" />

              </div>

            </div>


            <div className="flex gap-2">

              <Skeleton className="h-8 w-8 rounded-md" />

              <Skeleton className="h-8 w-8 rounded-md" />

            </div>

          </div>

        </CardHeader>


        <CardContent className="p-6 pt-0">

          <Separator className="mb-5" />


          {/* Description */}

          <div className="space-y-3">

            <Skeleton className="h-4 w-full" />

            <Skeleton className="h-4 w-4/5" />

            <Skeleton className="h-4 w-3/5" />

          </div>


          {/* Dates */}

          <div className="mt-5 space-y-4">

            <div className="flex items-center justify-between">

              <Skeleton className="h-4 w-24" />

              <Skeleton className="h-4 w-28" />

            </div>


            <div className="flex items-center justify-between">

              <Skeleton className="h-4 w-24" />

              <Skeleton className="h-4 w-28" />

            </div>

          </div>


          {/* Status */}

          <div className="mt-5 flex items-center justify-between">

            <Skeleton className="h-4 w-16" />

            <Skeleton className="h-6 w-16 rounded-full" />

          </div>


        </CardContent>

      </Card>

    );

  };


  return (

    <div
      className="
        min-h-screen
        bg-slate-50
        px-4
        py-22
        ml-54
        sm:px-6
        lg:px-8
      "
    >

      <div className="mx-auto max-w-7xl">


        {/* ================= HEADER ================= */}

        <div
          className="
            mb-8
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          <div>

            <div className="flex items-center gap-3">

              <div
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-lg
                  bg-violet-50
                "
              >

                <ClipboardList
                  className="
                    h-5
                    w-5
                    text-violet-600
                  "
                />

              </div>


              <div>

                <h1
                  className="
                    text-3xl
                    font-bold
                    tracking-tight
                    text-slate-900
                  "
                >
                  Programs
                </h1>

              </div>

            </div>


            <p
              className="
                mt-2
                text-sm
                text-slate-500
              "
            >
              Manage agricultural programs and their details.
            </p>

          </div>


          {/* Add Program */}
          {(user.role !== "Technician") && (
            <Button
              type="button"
              onClick={() =>
                navigate("/addProgram")
              }
              className="
              h-10
              rounded-lg
              bg-[#1F4E79]
              px-5
              text-sm
              font-semibold
              text-white
              shadow-sm
              transition-all
              hover:bg-[#173A5C]
              hover:shadow-md
              active:scale-95
            "
            >

              <FolderPlus className="mr-2 h-4 w-4" />

              Add Program

            </Button>
          )}


        </div>


        <Separator className="mb-8" />


        {/* ================= LOADING ================= */}

        {loading ? (

          <div
            className="
              grid
              grid-cols-1
              gap-5
              md:grid-cols-2
              xl:grid-cols-2
            "
          >

            {Array.from({
              length: 6
            }).map((_, index) => (

              <ProgramSkeleton
                key={index}
              />

            ))}

          </div>


        ) : programs.length === 0 ? (


          /* ================= EMPTY STATE ================= */

          <Card
            className="
              border-dashed
              border-slate-300
              bg-white
              shadow-sm
            "
          >

            <CardHeader className="items-center text-center">

              <div
                className="
                  mb-2
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-full
                  bg-violet-50
                "
              >

                <ClipboardList
                  className="
                    h-7
                    w-7
                    text-violet-600
                  "
                />

              </div>


              <CardTitle className="text-lg">
                No Programs Found
              </CardTitle>


              <CardDescription>
                There are currently no programs registered in the system.
              </CardDescription>

            </CardHeader>


            <CardContent className="flex justify-center pb-8">

              <Button
                type="button"
                onClick={() =>
                  navigate("/addProgram")
                }
              >

                <FolderPlus className="mr-2 h-4 w-4" />

                Add Your First Program

              </Button>

            </CardContent>

          </Card>


        ) : (


          /* ================= PROGRAM CARDS ================= */

          <div
            className="
              grid
              grid-cols-1
              gap-5
              md:grid-cols-2
              xl:grid-cols-2
            "
          >

            {programs.map(
              (program: any) => (

                <ProgramDetails
                  key={program.id}
                  program={program}
                />

              )
            )}

          </div>

        )}

      </div>

    </div>

  );

};


export default Programs;