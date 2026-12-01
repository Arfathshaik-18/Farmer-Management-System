import { useState } from "react";

import {
  User,
  Mail,
  Phone,
  Lock,
  Shield,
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

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

import { useNavigate } from "react-router-dom";

import {
  AppDispatch,
  RootState,
} from "@/Store/store";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import { addUser } from "@/Slices/userSlice";
import AccessDenied from "./AccessDenied";

import { toast } from "sonner";


const AddUser = () => {

  const navigate = useNavigate();

  const dispatch = useDispatch<AppDispatch>();


  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");


  const [loading, setLoading] = useState(false);

  const user = useSelector(
    (state: RootState) => state.auth.user
  );


  const handleSubmit = async (
    e: any
  ) => {

    e.preventDefault();

    if (loading) return;


    const userData = {
      fullName,
      email,
      mobileNumber,
      password,
      role,
    };


    try {

      setLoading(true);


      await dispatch(
        addUser(userData)
      ).unwrap();


      toast.success(
        "User added successfully!"
      );


      navigate("/users");


    } catch (error: any) {

      console.log(
        "Add User Error:",
        error
      );


      if (error?.status === 409) {

        toast.error(
          "User already exists."
        );

      } else {

        toast.error(
          error?.message ||
          "Failed to add user. Please try again."
        );

      }

    } finally {

      setLoading(false);

    }
  };


  const allClear = () => {

    if (loading) return;

    setFullName("");
    setEmail("");
    setMobileNumber("");
    setPassword("");
    setRole("Field Officer");

  };


  if (!user) {

    return (
      <div className="min-h-screen bg-slate-50 px-4 py-22 sm:px-6 lg:px-8 ml-44">

        <div className="mx-auto max-w-4xl">

          <Skeleton className="mb-6 h-8 w-48" />

          <Card>

            <CardHeader>

              <Skeleton className="h-6 w-40" />

              <Skeleton className="h-4 w-72" />

            </CardHeader>

            <CardContent>

              <div className="space-y-6">

                <Skeleton className="h-10 w-full" />

                <Skeleton className="h-10 w-full" />

                <Skeleton className="h-10 w-full" />

              </div>

            </CardContent>

          </Card>

        </div>

      </div>
    );

  }


  if (user.role !== "Super Admin") {

    return <AccessDenied />;

  }


  return (

    <div className="min-h-screen bg-slate-50 px-4 py-22 sm:px-6 lg:px-8 ml-44">


      <div className="mx-auto mb-8 max-w-4xl">

        <div className="flex items-start gap-3">


          <Button
            type="button"
            onClick={() =>
              navigate("/users")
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
              Add New User
            </h1>


            <p className="mt-1 text-sm text-slate-500">
              Create a new user account and assign their role.
            </p>

          </div>

        </div>

      </div>


      <Card className="mx-auto w-full max-w-4xl border-slate-200 shadow-sm">

        <CardHeader className="bg-white">

          <CardTitle className="text-lg">
            User Information
          </CardTitle>


          <CardDescription>
            Enter the details of the user below.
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
                Personal Information
              </h2>


              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                <div className="space-y-2">

                  <Label htmlFor="fullName">
                    Full Name
                  </Label>


                  <div className="relative">

                    <User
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
                      id="fullName"
                      type="text"
                      placeholder="John Doe"
                      className="pl-10"
                      value={fullName}
                      onChange={(e) =>
                        setFullName(
                          e.target.value
                        )
                      }
                      required
                      disabled={loading}
                    />

                  </div>

                </div>

                <div className="space-y-2">

                  <Label htmlFor="email">
                    Email Address
                  </Label>


                  <div className="relative">

                    <Mail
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
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className="pl-10"
                      value={email}
                      onChange={(e) =>
                        setEmail(
                          e.target.value
                        )
                      }
                      required
                      disabled={loading}
                    />

                  </div>

                </div>

              </div>

            </div>


            <div>

              <h2 className="mb-4 text-sm font-medium text-slate-900">
                Account Information
              </h2>


              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                <div className="space-y-2">

                  <Label htmlFor="mobileNumber">
                    Mobile Number
                  </Label>


                  <div className="relative">

                    <Phone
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
                      id="mobileNumber"
                      type="tel"
                      placeholder="9876543210"
                      className="pl-10"
                      value={mobileNumber}
                      onChange={(e) =>
                        setMobileNumber(
                          e.target.value
                        )
                      }
                      required
                      disabled={loading}
                    />

                  </div>

                </div>

                <div className="space-y-2">

                  <Label htmlFor="role">
                    User Role
                  </Label>


                  <div className="relative">

                    <Shield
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
                      value={role}
                      onValueChange={setRole}
                      disabled={loading}
                    >

                      <SelectTrigger
                        id="role"
                        className="pl-10"
                      >

                        <SelectValue placeholder="Select user role" />

                      </SelectTrigger>


                      <SelectContent>

                        <SelectItem value="Admin">
                          Admin
                        </SelectItem>

                      </SelectContent>

                    </Select>

                  </div>

                </div>

              </div>

            </div>

            <div>

              <h2 className="mb-4 text-sm font-medium text-slate-900">
                Security
              </h2>


              <div className="space-y-2">

                <Label htmlFor="password">
                  Temporary Password
                </Label>


                <div className="relative">

                  <Lock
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
                    id="password"
                    type="password"
                    placeholder="Enter temporary password"
                    className="pl-10"
                    value={password}
                    onChange={(e) =>
                      setPassword(
                        e.target.value
                      )
                    }
                    required
                    disabled={loading}
                  />

                </div>


                <p className="text-xs text-slate-500">
                  The user can change this password after logging in.
                </p>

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
                  onClick={allClear}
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
                        w-20
                        bg-white/30
                      "
                    />

                  ) : (

                    "Create User"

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


export default AddUser;

