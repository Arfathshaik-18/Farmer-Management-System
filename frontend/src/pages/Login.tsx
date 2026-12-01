
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Eye, EyeOff, Mail, LockKeyhole, Sprout } from "lucide-react";
import axios from "axios";

import feilds from "../assets/feilds.jpg";

import { login } from "@/Slices/authSlice";
import api from "@/api/axios";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: any
  ) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const data = response.data;

      const loggedInUser = data.user ?? data.technician;

      dispatch(
        login({
          user: loggedInUser,
          token: data.token,
        })
      );

      navigate("/home");

    } catch (err: unknown) {

      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            "Invalid email or password"
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex items-center justify-center px-6 py-10">

      <div className="flex w-full max-w-237.5 min-h-135 overflow-hidden rounded-2xl bg-white shadow-xl">

        <div className="relative hidden w-1/2 lg:block">

          <img
            src={feilds}
            alt="Agricultural fields"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#1F4E79]/65" />

          <div className="relative z-10 flex h-full flex-col justify-between p-10 text-white">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
                <Sprout size={24} />
              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-wide">
                  QMS
                </h1>

                <p className="text-[9px] tracking-[3px] text-blue-100">
                  MANAGEMENT SYSTEM
                </p>
              </div>

            </div>

            <div className="max-w-87.5">

              <h2 className="text-4xl font-bold leading-tight">
                Questionnaire
                <br />
                Management System
              </h2>

              <p className="mt-5 text-[15px] leading-6 text-blue-50">
                Manage farmers, programs and field operations
                efficiently from one centralized platform.
              </p>

              <div className="mt-6 h-1 w-14 rounded-full bg-white" />

            </div>

            <p className="text-xs text-blue-100">
              Empowering better agricultural management
            </p>

          </div>
        </div>

        <div className="flex w-full flex-col justify-center px-8 py-10 sm:px-12 lg:w-1/2">

          <div className="mb-8 flex items-center gap-2 lg:hidden">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1F4E79] text-white">
              <Sprout size={21} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#1F4E79]">
                QMS
              </h1>

              <p className="text-[9px] tracking-[2px] text-gray-500">
                MANAGEMENT SYSTEM
              </p>
            </div>

          </div>

          <div className="mb-8">

            <h1 className="text-[30px] font-bold tracking-tight text-[#111827]">
              Login
            </h1>

            <p className="mt-2 text-[15px] text-[#64748B]">
              Enter your email and password to access your account.
            </p>

          </div>

          {error && (
            <div className="mb-5 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] text-red-600">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div className="space-y-2">

              <Label
                htmlFor="email"
                className="text-[14px] font-medium text-[#1E293B]"
              >
                Email
              </Label>

              <div className="relative">

                <Mail
                  size={18}
                  strokeWidth={1.7}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                />

                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="h-11 rounded-lg border-[#E2E8F0] pl-10 pr-3 text-[14px] text-[#475569] shadow-sm placeholder:text-[#94A3B8] focus-visible:border-[#1F4E79] focus-visible:ring-1 focus-visible:ring-[#1F4E79]"
                />

              </div>

            </div>

            <div className="space-y-2">

              <Label
                htmlFor="password"
                className="text-[14px] font-medium text-[#1E293B]"
              >
                Password
              </Label>

              <div className="relative">

                <LockKeyhole
                  size={18}
                  strokeWidth={1.7}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                />

                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="h-11 rounded-lg border-[#E2E8F0] pl-10 pr-10 text-[14px] text-[#475569] shadow-sm placeholder:text-[#94A3B8] focus-visible:border-[#1F4E79] focus-visible:ring-1 focus-visible:ring-[#1F4E79]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] transition hover:text-[#1F4E79]"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

            </div>

            <Button
              type="submit"
              disabled={loading}
              className="mt-5 h-11 w-full rounded-lg bg-[#1F4E79] text-[15px] font-semibold text-white transition duration-200 hover:bg-[#163A5C] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Signing in...
                </div>
              ) : (
                "Login"
              )}
            </Button>

          </form>

          <p className="mt-8 text-center text-[12px] text-[#94A3B8]">
            Questionnaire Management System
          </p>

        </div>

      </div>
    </div>
  );
};

export default Login;

