import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  CircleUserRound,
  User,
  LockKeyhole,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);

  const user = useSelector((state: any) => state.auth.user);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-[#1F4E79] text-white shadow-md">
      <div className="flex h-15.5 items-center justify-between px-8">

        <Link
          to="/home"
          className="flex items-center gap-2 text-white transition duration-200 hover:opacity-90"
        >
          <span className="text-2xl">🌱</span>

          <div className="flex flex-col leading-none">
            <span className="text-[23px] font-bold tracking-wide">
              QMS
            </span>
            <span className="text-[10px] tracking-[3px] text-blue-100">
              MANAGEMENT SYSTEM
            </span>
          </div>
        </Link>

        <div className="relative flex items-center gap-4">

          <div className="hidden text-right sm:block">
            <p className="text-[13px] text-blue-100">
              Welcome back
            </p>

            <p className="font-semibold">
              {user?.name || "User"}
            </p>
          </div>

          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 rounded-full border border-blue-300/40 bg-white/10 px-2 py-1.5 transition duration-200 hover:bg-white/20"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1F4E79]">
              <User size={20} strokeWidth={2} />
            </div>

            <ChevronDown
              size={16}
              className={`mr-1 transition-transform duration-200 ${
                showProfile ? "rotate-180" : ""
              }`}
            />
          </button>

          {showProfile && (
            <div className="absolute right-0 top-14 w-75 overflow-hidden rounded-xl bg-white text-gray-800 shadow-2xl">

              <div className="bg-[#1F4E79] px-5 py-5 text-white">
                <div className="flex items-center gap-3">

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#1F4E79]">
                    <CircleUserRound size={30} strokeWidth={1.8} />
                  </div>

                  <div>
                    <p className="font-semibold text-[16px]">
                      {user?.name || "User"}
                    </p>

                    <p className="text-[12px] text-blue-100">
                      {user?.role || "Technician"}
                    </p>
                  </div>

                </div>
              </div>

              <div className="px-5 py-4">

                <div className="mb-3">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                    Email
                  </p>

                  <p className="mt-1 truncate text-sm text-gray-700">
                    {user?.email || "No email available"}
                  </p>
                </div>

                <div className="mb-4">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                    Role
                  </p>

                  <span className="mt-1 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-[#1F4E79]">
                    {user?.role || "Technician"}
                  </span>
                </div>

                <div className="mb-3 border-t border-gray-100" />

                <Button
                  onClick={() => {
                    setShowProfile(false);
                    navigate("/change-password");
                  }}
                  className="flex w-full items-center justify-center gap-2 bg-[#1F4E79] py-2.5 text-sm hover:bg-[#163A5C]"
                >
                  <LockKeyhole size={16} />
                  Change Password
                </Button>

              </div>
            </div>
          )}
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

