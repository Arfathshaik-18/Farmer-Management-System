import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/Store/store";
import { useNavigate } from "react-router-dom";

import {
  Users,
  Sprout,
  ClipboardList,
  Activity,
  UserPlus,
  Plus,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  ClipboardCheck,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import { getUsers } from "@/Slices/userSlice";
import { getFarmers } from "@/Slices/farmerSlice";
import { getPrograms } from "@/Slices/programSlice";
import { getTechnicians } from "@/Slices/technicianSlice";

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  const users = useSelector(
    (state: RootState) => state.users.users
  );

  const farmers = useSelector(
    (state: RootState) => state.farmers.farmers
  );

  const programs = useSelector(
    (state: RootState) => state.programs.programs
  );

  const technicians = useSelector(
    (state: any) => state.technicians.technicians
  )

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);

      try {
        await Promise.all([
          dispatch(getUsers()).unwrap(),
          dispatch(getFarmers()).unwrap(),
          dispatch(getPrograms()).unwrap(),
          dispatch(getTechnicians()).unwrap()
        ]);
      } catch (error) {
        console.error("Dashboard loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [dispatch]);

  const totalUsers = users?.length || 0;
  const totalFarmers = farmers?.length || 0;
  const totalPrograms = programs?.length || 0;
  const totalTechnicians = technicians?.length || 0;

  const activeCount =
    programs?.filter(
      (program: any) => program.status === "Active"
    ).length || 0;

  const inactiveCount =
    programs?.filter(
      (program: any) => program.status !== "Active"
    ).length || 0;

  const isAdmin =
    user?.role === "Admin" ||
    user?.role === "Super Admin";

  const StatCardSkeleton = () => (
    <Card className="overflow-hidden border-0 bg-white shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-9 w-16" />
            <Skeleton className="h-3 w-32" />
          </div>

          <Skeleton className="h-12 w-12 rounded-xl" />
        </div>

        <Skeleton className="mt-5 h-1 w-full rounded-full" />
      </CardContent>
    </Card>
  );

  const ProgramSkeleton = () => (
    <div className="flex items-center responsive md:p-10 justify-between rounded-xl border border-slate-100 bg-slate-50/50 p-4">
      <div className="flex min-w-0 items-center gap-3">
        <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />

        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>

      <Skeleton className="h-7 w-20 rounded-full" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F7FA] px-5 py-22 ml-44 pb-10 pt-20 md:ml-55 md:px-12">

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <p className="mb-1 text-sm font-medium text-[#1F4E79]">
            Dashboard
          </p>

          <h1 className="text-3xl responsive md:text-2xl font-bold tracking-tight text-slate-900">
            Welcome back, {user?.name || "User"}!
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Here's what's happening with your QMS today.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
          <CalendarDays
            size={17}
            className="text-[#1F4E79]"
          />

          <span className="text-sm font-medium text-slate-600">
            Dashboard Overview
          </span>
        </div>

      </div>

      {(user.role !== "Technician") && (
        <div
          className={`grid gap-5 ${isAdmin
            ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            }`}
        >

          {loading ? (
            <>
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
            </>
          ) : (
            <>

              {(user.role === "Super Admin") && (
                <Card className="group overflow-hidden border-0 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <CardContent className="p-5">

                    <div className="flex items-start justify-between">

                      <div>
                        <p className="text-sm font-medium text-slate-500">
                          Total Users
                        </p>

                        <div className="mt-2 text-3xl font-bold text-slate-900">
                          {totalUsers}
                        </div>

                        <p className="mt-2 text-xs text-slate-400">
                          Registered system users
                        </p>
                      </div>

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1F4E79] transition group-hover:scale-110">
                        <Users size={24} />
                      </div>

                    </div>

                    <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-blue-50">
                      <div className="h-full w-2/3 rounded-full bg-[#1F4E79]" />
                    </div>

                  </CardContent>
                </Card>
              )}


              <Card className="group overflow-hidden border-0 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-5">

                  <div className="flex items-start justify-between">

                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        Total Farmers
                      </p>

                      <div className="mt-2 text-3xl font-bold text-slate-900">
                        {totalFarmers}
                      </div>

                      <p className="mt-2 text-xs text-slate-400">
                        Farmers registered in QMS
                      </p>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:scale-110">
                      <Sprout size={24} />
                    </div>

                  </div>

                  <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-emerald-50">
                    <div className="h-full w-3/4 rounded-full bg-emerald-500" />
                  </div>

                </CardContent>
              </Card>

              <Card className="group overflow-hidden border-0 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-5">

                  <div className="flex items-start justify-between">

                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        Total Programs
                      </p>

                      <div className="mt-2 text-3xl font-bold text-slate-900">
                        {totalPrograms}
                      </div>

                      <p className="mt-2 text-xs text-slate-400">
                        Programs created in QMS
                      </p>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition group-hover:scale-110">
                      <ClipboardList size={24} />
                    </div>

                  </div>

                  <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-violet-50">
                    <div className="h-full w-3/5 rounded-full bg-violet-500" />
                  </div>

                </CardContent>
              </Card>

              <Card className="group overflow-hidden border-0 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-5">

                  <div className="flex items-start justify-between">

                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        Total Technicians
                      </p>

                      <div className="mt-2 text-3xl font-bold text-slate-900">
                        {totalTechnicians}
                      </div>

                      <p className="mt-2 text-xs text-slate-400">
                        Technicians registered in QMS
                      </p>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition group-hover:scale-110">
                      <ClipboardCheck size={24} />
                    </div>

                  </div>

                  <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-violet-50">
                    <div className="h-full w-3/5 rounded-full bg-violet-500" />
                  </div>

                </CardContent>
              </Card>


              {(user.role === "Admin") && (
                <Card className="group overflow-hidden border-0 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <CardContent className="p-5">

                    <div className="flex items-start justify-between">

                      <div>
                        <p className="text-sm font-medium text-slate-500">
                          Active Programs
                        </p>

                        <div className="mt-2 text-3xl font-bold text-slate-900">
                          {activeCount}
                        </div>

                        <p className="mt-2 text-xs text-slate-400">
                          {inactiveCount} inactive programs
                        </p>
                      </div>

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition group-hover:scale-110">
                        <Activity size={24} />
                      </div>

                    </div>

                    <div className="mt-5 flex items-center gap-2">

                      <span className="flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-600">
                        <CheckCircle2 size={12} />
                        Active
                      </span>

                      <span className="text-xs text-slate-400">
                        Currently running
                      </span>

                    </div>

                  </CardContent>
                </Card>
              )}

            </>
          )}

        </div>
      )}

      <div className="mt-7 grid grid-cols-1 gap-6 xl:grid-cols-3">


        <Card className="border-0 bg-white shadow-sm xl:col-span-2">
          <CardContent className="p-6">

            <div className="mb-6 flex items-center justify-between">

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Recent Programs
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Latest programs added to the system
                </p>
              </div>

              <Button
                variant="ghost"
                onClick={() => navigate("/programs")}
                className="text-[#1F4E79] hover:bg-blue-50 hover:text-[#1F4E79]"
              >
                View All
                <ArrowRight size={16} className="ml-1" />
              </Button>

            </div>


            <div className="space-y-3">

              {loading ? (
                <>
                  <ProgramSkeleton />
                  <ProgramSkeleton />
                  <ProgramSkeleton />
                  <ProgramSkeleton />
                  <ProgramSkeleton />
                </>
              ) : programs?.length > 0 ? (

                programs.slice(0, 5).map((program: any) => (

                  <div
                    key={program.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition hover:border-slate-200 hover:bg-slate-50"
                  >

                    <div className="flex min-w-0 items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1F4E79]">
                        <ClipboardList size={19} />
                      </div>

                      <div className="min-w-0">

                        <p className="truncate text-sm font-semibold text-slate-800">
                          {program.programName}
                        </p>

                        <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                          <Clock size={12} />
                          Program status
                        </p>

                      </div>

                    </div>


                    {program.status === "Active" ? (

                      <span className="ml-3 flex shrink-0 items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                        Active
                      </span>

                    ) : (

                      <span className="ml-3 flex shrink-0 items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                        Inactive
                      </span>

                    )}

                  </div>

                ))

              ) : (

                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-12">

                  <ClipboardList
                    size={35}
                    className="text-slate-300"
                  />

                  <p className="mt-3 text-sm font-medium text-slate-500">
                    No programs available
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Programs will appear here once created.
                  </p>

                </div>

              )}

            </div>

          </CardContent>
        </Card>


        <Card className="border-0 bg-white shadow-sm">
          <CardContent className="p-6">

            <div className="mb-6">

              <h2 className="text-lg font-bold text-slate-900">
                Quick Actions
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Quickly access common actions
              </p>

            </div>


            <div className="space-y-3">

              {(user.role === "Super Admin") && (
                <Button
                  onClick={() => navigate("/addUser")}
                  className="h-12 w-full justify-start rounded-lg bg-[#1F4E79] px-4 text-white shadow-sm transition hover:bg-[#163A5C]"
                >

                  <div className="mr-3 flex h-8 w-8 items-center justify-center rounded-md bg-white/15">
                    <UserPlus size={18} />
                  </div>

                  <span>Add New User</span>

                  <ArrowRight
                    size={16}
                    className="ml-auto"
                  />

                </Button>
              )}

              {(user.role !== "Technician") && (
                <Button
                  onClick={() => navigate("/addFarmer")}
                  className="h-12 w-full justify-start rounded-lg bg-emerald-600 px-4 text-white shadow-sm transition hover:bg-emerald-700"
                >

                  <div className="mr-3 flex h-8 w-8 items-center justify-center rounded-md bg-white/15">
                    <Sprout size={18} />
                  </div>

                  <span>Add New Farmer</span>

                  <ArrowRight
                    size={16}
                    className="ml-auto"
                  />

                </Button>
              )}

              {(user.role !== "Technician") && (
                <Button
                  onClick={() => navigate("/addProgram")}
                  className="h-12 w-full justify-start rounded-lg bg-violet-600 px-4 text-white shadow-sm transition hover:bg-violet-700"
                >

                  <div className="mr-3 flex h-8 w-8 items-center justify-center rounded-md bg-white/15">
                    <Plus size={18} />
                  </div>

                  <span>Add New Program</span>

                  <ArrowRight
                    size={16}
                    className="ml-auto"
                  />

                </Button>
              )}

              {(user.role !== "Technician") && (
                <Button
                  onClick={() => navigate("/addTechnician")}
                  className="h-12 w-full justify-start rounded-lg bg-blue-600 px-4 text-white shadow-sm transition hover:bg-violet-700"
                >

                  <div className="mr-3 flex h-8 w-8 items-center justify-center rounded-md bg-white/15">
                    <Plus size={18} />
                  </div>

                  <span>Add New Technician</span>

                  <ArrowRight
                    size={16}
                    className="ml-auto"
                  />

                </Button>
              )}

              {(user.role === "Technician") && (
                <Button
                  onClick={() => navigate("/enrollFarmer")}
                  className="h-12 w-full justify-start rounded-lg bg-blue-600 px-4 text-white shadow-sm transition hover:bg-violet-700"
                >

                  <div className="mr-3 flex h-8 w-8 items-center justify-center rounded-md bg-white/15">
                    <Plus size={18} />
                  </div>

                  <span>Create new Enrollment</span>

                  <ArrowRight
                    size={16}
                    className="ml-auto"
                  />

                </Button>
              )}


            </div>

            {(user.role === "Technician") && (
              <div className="mt-6 grid grid-cols-2 gap-3">

                {/* Programs Count */}
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                      <ClipboardList size={20} />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">
                        Programs
                      </p>

                      <div className="mt-1 text-xl font-bold text-slate-800">
                        {loading ? (
                          <Skeleton className="h-6 w-10" />
                        ) : (
                          totalPrograms
                        )}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Technicians Count */}
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#1F4E79]">
                      <ClipboardCheck size={20} />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">
                        Technicians
                      </p>

                      <div className="mt-1 text-xl font-bold text-slate-800">
                        {loading ? (
                          <Skeleton className="h-6 w-10" />
                        ) : (
                          totalTechnicians
                        )}
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            )}


            <div className="mt-6 rounded-lg bg-blue-50 p-4">

              <div className="flex gap-3">

                <div className="mt-0.5 text-[#1F4E79]">
                  <Activity size={18} />
                </div>

                <div>

                  <p className="text-xs font-semibold text-[#1F4E79]">
                    System Overview
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-slate-500">
                    Keep your farmers and programs up to date
                    for better management.
                  </p>

                </div>

              </div>

            </div>

          </CardContent>
        </Card>

      </div>

      {(user.role === "Super Admin") && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-4">


          <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#1F4E79]">
              <Users size={20} />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Users
              </p>

              <div className="text-lg font-bold text-slate-800">
                {loading ? (
                  <Skeleton className="h-6 w-10" />
                ) : (
                  totalUsers
                )}
              </div>
            </div>

          </div>


          <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <Sprout size={20} />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Farmers
              </p>

              <div className="text-lg font-bold text-slate-800">
                {loading ? (
                  <Skeleton className="h-6 w-10" />
                ) : (
                  totalFarmers
                )}
              </div>
            </div>

          </div>


          <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <ClipboardList size={20} />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Programs
              </p>

              <div className="text-lg font-bold text-slate-800">
                {loading ? (
                  <Skeleton className="h-6 w-10" />
                ) : (
                  totalPrograms
                )}
              </div>
            </div>

          </div>

          <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <ClipboardCheck size={20} />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Technicians
              </p>

              <div className="text-lg font-bold text-slate-800">
                {loading ? (
                  <Skeleton className="h-6 w-10" />
                ) : (
                  totalTechnicians
                )}
              </div>
            </div>

          </div>

        </div>
      )}

      {(user.role === "Admin") && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <Sprout size={20} />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Farmers
              </p>

              <div className="text-lg font-bold text-slate-800">
                {loading ? (
                  <Skeleton className="h-6 w-10" />
                ) : (
                  totalFarmers
                )}
              </div>
            </div>

          </div>


          <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <ClipboardList size={20} />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Programs
              </p>

              <div className="text-lg font-bold text-slate-800">
                {loading ? (
                  <Skeleton className="h-6 w-10" />
                ) : (
                  totalPrograms
                )}
              </div>
            </div>

          </div>

          <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <ClipboardCheck size={20} />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Technicians
              </p>

              <div className="text-lg font-bold text-slate-800">
                {loading ? (
                  <Skeleton className="h-6 w-10" />
                ) : (
                  totalTechnicians
                )}
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Home;