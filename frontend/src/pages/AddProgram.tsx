import {
  ArrowLeft,
  FileText,
  CalendarDays,
  CircleCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

import AccessDenied from "./AccessDenied";

import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { format } from "date-fns";

import { addProgram } from "@/Slices/programSlice";
import type { AppDispatch } from "@/Store/store";
import { useDispatch, useSelector } from "react-redux";

import { toast } from "sonner";


const AddProgram = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [programName, setProgramName] = useState("");
  const [description, setDescription] = useState("");

  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();

  const [status, setStatus] = useState("Active");

  const [loading, setLoading] = useState(false);

  const user = useSelector(
    (state : any) => state.auth.user
  )


  const handleSubmit = async (
    e: any
  ) => {

    e.preventDefault();

    if (loading) return;

    if (!startDate) {
      toast.error("Please select a start date.");
      return;
    }

    if (!endDate) {
      toast.error("Please select an end date.");
      return;
    }

    if (endDate < startDate) {
      toast.error(
        "End date cannot be before the start date."
      );
      return;
    }


    const programData = {

      programName,

      description,

      startDate: format(
        startDate,
        "yyyy-MM-dd"
      ),

      endDate: format(
        endDate,
        "yyyy-MM-dd"
      ),

      status,
    };


    try {

      setLoading(true);

      await dispatch(
        addProgram(programData)
      ).unwrap();


      toast.success(
        "Program added successfully!"
      );


      navigate("/programs");


    } catch (error: any) {

      console.log(
        "Add Program Error:",
        error
      );


      if (error?.status === 409) {

        toast.error(
          "Program already exists."
        );

      } else {

        toast.error(
          error?.message ||
          "Failed to add program. Please try again."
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

    <div className="min-h-screen bg-slate-50 px-4 py-22 sm:px-6 lg:px-8 ml-44">



      <div className="mx-auto mb-8 max-w-4xl">

        <div className="flex items-start gap-3">


          <Button
            type="button"
            onClick={() =>
              navigate("/programs")
            }
            variant="ghost"
            size="icon"
            className="mt-1"
            disabled={loading}
          >

            <ArrowLeft className="h-5 w-5" />

          </Button>


          <div>

            <h1 className="text-2xl font-semibold text-slate-900">
              Add New Program
            </h1>


            <p className="mt-1 text-sm text-slate-500">
              Create a new agricultural program.
            </p>

          </div>

        </div>

      </div>



      <Card className="mx-auto w-full max-w-4xl border-slate-200 shadow-sm">


        <CardHeader className="bg-white">

          <CardTitle className="text-lg">
            Program Information
          </CardTitle>


          <CardDescription>
            Enter the details of the program below.
          </CardDescription>

        </CardHeader>


        <Separator />



        <CardContent className="p-6 sm:p-8">


          <form
            className="space-y-8"
            onSubmit={handleSubmit}
          >


            <div>

              <h2 className="mb-4 text-sm font-medium text-slate-900">
                Program Details
              </h2>


              <div className="space-y-6">



                <div className="space-y-2">

                  <Label htmlFor="programName">
                    Program Name
                  </Label>


                  <div className="relative">

                    <FileText
                      className="
                        absolute
                        left-3
                        top-1/2
                        h-4
                        w-4
                        -translate-y-1/2
                        text-slate-400
                      "
                    />


                    <Input
                      id="programName"
                      type="text"
                      placeholder="Enter program name"
                      className="pl-10"
                      value={programName}
                      onChange={(e) =>
                        setProgramName(
                          e.target.value
                        )
                      }
                      required
                      disabled={loading}
                    />

                  </div>

                </div>




                <div className="space-y-2">

                  <Label htmlFor="description">
                    Description
                  </Label>


                  <Textarea
                    id="description"
                    placeholder="Enter program description"
                    className="min-h-28 resize-none"
                    value={description}
                    onChange={(e) =>
                      setDescription(
                        e.target.value
                      )
                    }
                    required
                    disabled={loading}
                  />

                </div>

              </div>

            </div>



            <div>

              <h2 className="mb-4 text-sm font-medium text-slate-900">
                Program Schedule
              </h2>


              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">


                <div className="space-y-2">

                  <Label>
                    Start Date
                  </Label>


                  <Popover>

                    <PopoverTrigger asChild>

                      <Button
                        type="button"
                        variant="outline"
                        disabled={loading}
                        className={`
                          w-full
                          justify-start
                          text-left
                          font-normal
                          ${!startDate
                            ? "text-muted-foreground"
                            : ""
                          }
                        `}
                      >

                        <CalendarDays className="mr-2 h-4 w-4" />


                        {startDate
                          ? format(
                              startDate,
                              "PPP"
                            )
                          : "Select start date"
                        }

                      </Button>

                    </PopoverTrigger>


                    <PopoverContent
                      className="w-auto p-0"
                      align="start"
                    >

                      <Calendar
                        mode="single"
                        selected={startDate}
                        onSelect={setStartDate}
                        initialFocus
                      />

                    </PopoverContent>

                  </Popover>

                </div>


                <div className="space-y-2">

                  <Label>
                    End Date
                  </Label>


                  <Popover>

                    <PopoverTrigger asChild>

                      <Button
                        type="button"
                        variant="outline"
                        disabled={loading}
                        className={`
                          w-full
                          justify-start
                          text-left
                          font-normal
                          ${!endDate
                            ? "text-muted-foreground"
                            : ""
                          }
                        `}
                      >

                        <CalendarDays className="mr-2 h-4 w-4" />


                        {endDate
                          ? format(
                              endDate,
                              "PPP"
                            )
                          : "Select end date"
                        }

                      </Button>

                    </PopoverTrigger>


                    <PopoverContent
                      className="w-auto p-0"
                      align="start"
                    >

                      <Calendar
                        mode="single"
                        selected={endDate}
                        onSelect={setEndDate}
                        initialFocus
                      />

                    </PopoverContent>

                  </Popover>

                </div>

              </div>

            </div>


            <div>

              <h2 className="mb-4 text-sm font-medium text-slate-900">
                Program Status
              </h2>


              <div className="space-y-2">

                <Label htmlFor="status">
                  Status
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


                  <Select
                    value={status}
                    onValueChange={setStatus}
                    disabled={loading}
                  >

                    <SelectTrigger
                      id="status"
                      className="pl-10"
                    >

                      <SelectValue placeholder="Select status" />

                    </SelectTrigger>


                    <SelectContent>

                      <SelectItem value="Active">
                        Active
                      </SelectItem>


                      <SelectItem value="InActive">
                        InActive
                      </SelectItem>

                    </SelectContent>

                  </Select>

                </div>

              </div>

            </div>


            <div>

              <Separator className="mb-6" />


              <div
                className="
                  flex
                  flex-col-reverse
                  gap-3
                  sm:flex-row
                  sm:justify-end
                "
              >


                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    navigate("/programs")
                  }
                  disabled={loading}
                >
                  Cancel
                </Button>


                <Button
                  type="submit"
                  disabled={loading}
                  className="min-w-35"
                >

                  {loading ? (

                    <Skeleton
                      className="
                        h-4
                        w-24
                        bg-white/30
                      "
                    />

                  ) : (

                    "Create Program"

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


export default AddProgram;

