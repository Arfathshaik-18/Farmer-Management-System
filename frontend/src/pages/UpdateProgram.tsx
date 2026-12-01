import {
  ArrowLeft,
  CalendarDays,
  FileText,
  Tag,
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

import type { AppDispatch, RootState } from "@/Store/store";
import { getProgram, updateProgram } from "@/Slices/programSlice";

import AccessDenied from "./AccessDenied";

const UpdateProgram = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { id } = useParams();

  const program = useSelector(
    (state: RootState) => state.programs.program
  );

  const loading = useSelector(
    (state: RootState) => state.programs.loading
  );

  const user = useSelector(
    (state : any) => state.auth.user
  )

  const [programName, setProgramName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [programStatus, setProgramStatus] = useState("");

  const [updating, setUpdating] = useState(false);

  // Get program
  useEffect(() => {
    if (id) {
      dispatch(getProgram(Number(id)));
    }
  }, [id, dispatch]);

  // Set program data into form
  useEffect(() => {
    if (program) {
      setProgramName(program.programName ?? "");
      setDescription(program.description ?? "");
      setStartDate(program.startDate ?? "");
      setEndDate(program.endDate ?? "");
      setProgramStatus(program.programStatus ?? "");
    }
  }, [program]);

  const handleSubmit = async (
    e: any
  ) => {
    e.preventDefault();

    if (!id || !program) return;

    const programData = {
      programName,
      description,
      startDate,
      endDate,
      programStatus,
    };

    try {
      setUpdating(true);

      await dispatch(
        updateProgram({
          id: Number(program.id),
          programData,
        })
      ).unwrap();

      alert("Program Updated Successfully");

      navigate("/programs");
    } catch (error) {
      console.error("Program update failed:", error);
      alert("Failed to update program");
    } finally {
      setUpdating(false);
    }
  };

  // Loading Skeleton
  if (loading || !program) {
    return (
      <div className="min-h-screen bg-slate-50 p-20 ml-44">

        <div className="mb-8 ml-25 flex gap-3">

          <Skeleton className="h-10 w-10 rounded-md" />

          <div className="space-y-2">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>

        </div>

        <Card className="ml-34 max-w-3xl border-slate-200 shadow-sm">

          <CardHeader className="border-b bg-white">

            <Skeleton className="h-6 w-48" />

            <Skeleton className="mt-2 h-4 w-72" />

          </CardHeader>

          <CardContent className="p-6">

            <div className="space-y-6">

              {/* Program Name */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-9 w-full" />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-30 w-full" />
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-9 w-full" />
                </div>

                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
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
                <Skeleton className="h-9 w-32" />
              </div>

            </div>

          </CardContent>

        </Card>

      </div>
    );
  }

  if (user.role === "Technician") {
        return <AccessDenied />
    }

  return (
    <div className="min-h-screen bg-slate-50 p-20 ml-44">

      {/* Header */}
      <div className="mb-8 ml-25 flex gap-3">

        <Button
          type="button"
          onClick={() => navigate("/programs")}
          variant="ghost"
          size="icon"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Update Program
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Update the program information.
          </p>
        </div>

      </div>

      {/* Card */}
      <Card className="ml-34 max-w-3xl border-slate-200 shadow-sm">

        <CardHeader className="border-b bg-white">

          <CardTitle className="text-lg">
            Program Information
          </CardTitle>

          <CardDescription>
            Update the details of the program below.
          </CardDescription>

        </CardHeader>

        <CardContent className="p-6">

          <form
            className="space-y-6"
            onSubmit={handleSubmit}
          >

            {/* Program Name */}
            <div className="space-y-2">

              <Label htmlFor="programName">
                Program Name
              </Label>

              <div className="relative">

                <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <Input
                  id="programName"
                  placeholder="Enter program name"
                  className="pl-10"
                  value={programName}
                  onChange={(e) =>
                    setProgramName(e.target.value)
                  }
                />

              </div>

            </div>

            {/* Description */}
            <div className="space-y-2">

              <Label htmlFor="description">
                Description
              </Label>

              <div className="relative">

                <FileText className="absolute left-3 top-3 h-4 w-4 text-slate-400" />

                <textarea
                  id="description"
                  placeholder="Enter program description"
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  className="min-h-30 w-full rounded-md border border-input bg-background px-10 py-3 text-sm shadow-xs outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                />

              </div>

            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              {/* Start Date */}
              <div className="space-y-2">

                <Label htmlFor="startDate">
                  Start Date
                </Label>

                <div className="relative">

                  <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <Input
                    id="startDate"
                    type="date"
                    className="pl-10"
                    value={startDate}
                    onChange={(e) =>
                      setStartDate(e.target.value)
                    }
                  />

                </div>

              </div>

              {/* End Date */}
              <div className="space-y-2">

                <Label htmlFor="endDate">
                  End Date
                </Label>

                <div className="relative">

                  <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <Input
                    id="endDate"
                    type="date"
                    className="pl-10"
                    value={endDate}
                    onChange={(e) =>
                      setEndDate(e.target.value)
                    }
                  />

                </div>

              </div>

            </div>

            {/* Status */}
            <div className="space-y-2">

              <Label htmlFor="status">
                Program Status
              </Label>

              <select
                id="status"
                value={programStatus}
                onChange={(e) =>
                  setProgramStatus(e.target.value)
                }
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
              >

                <option value="Active">
                  Active
                </option>

                <option value="InActive">
                  InActive
                </option>

              </select>

            </div>

            {/* Buttons */}
            <div className="mt-10 flex justify-end gap-3 border-t pt-6">

              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/programs")}
                disabled={updating}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={updating}
                className="bg-[#1F4E79] hover:bg-[#173A5C]"
              >
                {updating
                  ? "Updating..."
                  : "Update Program"}
              </Button>

            </div>

          </form>

        </CardContent>

      </Card>

    </div>
  );
};

export default UpdateProgram;

