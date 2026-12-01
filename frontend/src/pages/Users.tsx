import { Button } from "@/components/ui/button";
import UsersDetails from "@/components/UsersDetails";

import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getUsers, deleteUser } from "@/Slices/userSlice";
import type { AppDispatch, RootState } from "@/Store/store";
import { useNavigate } from "react-router-dom";

import AccessDenied from "./AccessDenied";

import { UserPlus, Users as UsersIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";


const Users = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const users = useSelector(
    (state: RootState) => state.users.users
  );

  const loading = useSelector(
    (state: RootState) => state.users.loading
  );

  const user = useSelector(
    (state: RootState) => state.auth.user
  );


  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  const handleDelete = async (id : number) => {
    try {

      const confirmed = window.confirm(
        "Are you sure you want to delete User?"
      )

      if (!confirmed) return ;

      await dispatch(deleteUser(id)).unwrap();

      toast("User deleted successfully.")

    } catch (err : any) {
      console.error("Failed to delete User: ",err)
    }
  }


  // -----------------------------
  // Skeleton Card
  // -----------------------------

  const UserSkeleton = () => (
    <Card className="overflow-hidden border-slate-200 shadow-sm">

      <CardContent className="p-6">

        <div className="flex items-center gap-4">

          <Skeleton className="h-14 w-14 shrink-0 rounded-full" />

          <div className="flex-1 space-y-3">

            <Skeleton className="h-5 w-36" />

            <Skeleton className="h-4 w-48" />

          </div>

        </div>


        <Separator className="my-5" />


        <div className="space-y-4">

          <Skeleton className="h-4 w-full" />

          <Skeleton className="h-4 w-4/5" />

          <Skeleton className="h-4 w-3/5" />

        </div>


        <div className="mt-6">

          <Skeleton className="h-9 w-full rounded-md" />

        </div>

      </CardContent>

    </Card>
  );


  // -----------------------------
  // Auth Loading
  // -----------------------------

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-22 ml-54 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-7xl">

          <Skeleton className="h-9 w-32" />

          <Skeleton className="mt-3 h-4 w-72" />

        </div>

      </div>
    );
  }


  // -----------------------------
  // Access Denied
  // -----------------------------

  if (user.role !== "Super Admin") {
    return <AccessDenied />;
  }


  return (

    <div className="min-h-screen bg-slate-50 px-4 py-22 ml-54 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">


        {/* Header */}

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">

                <UsersIcon className="h-5 w-5 text-blue-600" />

              </div>

              <div>

                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                  Users
                </h1>

              </div>

            </div>


            <p className="mt-2 text-sm text-slate-500">
              Manage users and their access to the system.
            </p>

          </div>


          {/* Add User */}

          <Button
            type="button"
            onClick={() => navigate("/addUser")}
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

            <UserPlus className="mr-2 h-4 w-4" />

            Add User

          </Button>

        </div>


        <Separator className="mb-8" />


        {/* Loading */}

        {loading ? (

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

            {Array.from({ length: 6 }).map((_, index) => (

              <UserSkeleton key={index} />

            ))}

          </div>


        ) : users.length === 0 ? (

          /* Empty State */

          <Card className="border-dashed border-slate-300 bg-white shadow-sm">

            <CardHeader className="items-center text-center">

              <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">

                <UsersIcon className="h-7 w-7 text-blue-600" />

              </div>

              <CardTitle className="text-lg">
                No Users Found
              </CardTitle>

              <CardDescription>
                There are currently no users registered in the system.
              </CardDescription>

            </CardHeader>


            <CardContent className="flex justify-center pb-8">

              <Button
                type="button"
                onClick={() => navigate("/addUser")}
                className="bg-[#1F4E79] hover:bg-[#173A5C]"
              >

                <UserPlus className="mr-2 h-4 w-4" />

                Add Your First User

              </Button>

            </CardContent>

          </Card>


        ) : (

          /* Users Grid */

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

            {users.map((user: any) => (

              <UsersDetails
                key={user.id}
                user={user}
                onDelete={handleDelete}
              />

            ))}

          </div>

        )}

      </div>

    </div>
  );
};


export default Users;