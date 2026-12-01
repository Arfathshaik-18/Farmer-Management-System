
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Home,
  Users,
  Sprout,
  ClipboardList,
  LogOut,
  LayoutDashboard,
  HardHat,
  ClipboardCheck,
} from "lucide-react";
import { logout } from "@/Slices/authSlice";

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state: any) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <aside className="fixed left-0 top-15.5 z-40 flex h-[calc(100vh-68px)] w-54 flex-col bg-[#1F4E79] text-white shadow-lg">

      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-2">
          <LayoutDashboard size={21} strokeWidth={2} />

          <h1 className="text-[18px] font-semibold">
            Dashboard
          </h1>
        </div>

        <div className="mt-4 border-b border-white/20" />
      </div>

      <div className="flex flex-1 flex-col px-3">

        <Link
          to="/home"
          className={`mb-1 flex items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-medium transition-all duration-200 ${isActive("/home")
            ? "bg-white text-[#1F4E79] shadow-sm"
            : "text-white hover:bg-white/10 hover:translate-x-1"
            }`}
        >
          <Home size={19} strokeWidth={2} />
          <span>Home</span>
        </Link>

        {(user?.role === "Super Admin") && (
          <Link
            to="/users"
            className={`mb-1 flex items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-medium transition-all duration-200 ${isActive("/users")
              ? "bg-white text-[#1F4E79] shadow-sm"
              : "text-white hover:bg-white/10 hover:translate-x-1"
              }`}
          >
            <Users size={19} strokeWidth={2} />
            <span>Users</span>
          </Link>
        )}

        {(user.role === "Super Admin" || user.role === "Admin") && (
          <Link
            to="/farmers"
            className={`mb-1 flex items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-medium transition-all duration-200 ${isActive("/farmers")
              ? "bg-white text-[#1F4E79] shadow-sm"
              : "text-white hover:bg-white/10 hover:translate-x-1"
              }`}
          >
            <Sprout size={19} strokeWidth={2} />
            <span>Farmers</span>
          </Link>
        )}

        {(user.role === "Technician") && (
          <Link
            to="/technicians/my-farmers"
            className={`mb-1 flex items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-medium transition-all duration-200 ${isActive("/technicians/my-farmers")
              ? "bg-white text-[#1F4E79] shadow-sm"
              : "text-white hover:bg-white/10 hover:translate-x-1"
              }`}
          >
            <Sprout size={19} strokeWidth={2} />
            <span>Farmers</span>
          </Link>
        )}

        <Link
          to="/programs"
          className={`mb-1 flex items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-medium transition-all duration-200 ${isActive("/programs")
            ? "bg-white text-[#1F4E79] shadow-sm"
            : "text-white hover:bg-white/10 hover:translate-x-1"
            }`}
        >
          <ClipboardList size={19} strokeWidth={2} />
          <span>Programs</span>
        </Link>

        {(user.role === "Super Admin" || user.role === "Admin") && (
          <Link
            to="/technicians"
            className={`mb-1 flex items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-medium transition-all duration-200 ${isActive("/technicians")
              ? "bg-white text-[#1F4E79] shadow-sm"
              : "text-white hover:bg-white/10 hover:translate-x-1"
              }`}
          >
            <HardHat size={19} strokeWidth={2} />
            <span>Technicians</span>
          </Link>
        )}

        <Link
          to="/enrollments"
          className={`mb-1 flex items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-medium transition-all duration-200 ${isActive("/enrollments")
            ? "bg-white text-[#1F4E79] shadow-sm"
            : "text-white hover:bg-white/10 hover:translate-x-1"
            }`}
        >
          <ClipboardCheck size={19} strokeWidth={2} />
          <span>Enrollments</span>
        </Link>

      </div>

      <div className="border-t border-white/20 px-3 py-5">

        <div className="mb-3 px-4">
          <p className="text-[11px] uppercase tracking-wider text-blue-200">
            Logged in as
          </p>

          <p className="mt-1 text-sm font-medium">
            {user?.role || "Technician"}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-medium text-white transition-all duration-200 hover:bg-white/10 hover:text-amber-300"
        >
          <LogOut size={19} strokeWidth={2} />
          <span>Logout</span>
        </button>

      </div>
    </aside>
  );
};

export default Sidebar;

