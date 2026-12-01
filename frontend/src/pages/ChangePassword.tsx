import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  Sprout,
  ArrowLeft,
} from "lucide-react";

import axios from "axios";

import feilds from "../assets/feilds.jpg";
import api from "@/api/axios";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const ChangePassword = () => {
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const token = useSelector(
    (state: any) => state.auth.token
  );

  const handleSubmit = async (
    e: any
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!token) {
      setError("Your session has expired. Please login again.");
      return;
    }

    if (oldPassword === newPassword) {
      setError(
        "New password must be different from your old password."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await api.put(
        "/auth/change-password",
        {
          oldPassword,
          newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("CHANGE PASSWORD RESPONSE:", response.data);

      setSuccess("Password changed successfully!");

      setOldPassword("");
      setNewPassword("");

      setTimeout(() => {
        navigate("/home");
      }, 1200);

    } catch (err: unknown) {
      console.log("CHANGE PASSWORD ERROR:", err);

      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            "Failed to change password"
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-8">

      <div className="flex w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl">

        <div className="relative hidden w-1/2 lg:block">

          <img
            src={feilds}
            alt="Agricultural fields"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#1F4E79]/80" />

          <div className="relative z-10 flex h-full flex-col justify-between p-10 text-white">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                <Sprout size={25} />
              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-wide">
                  QMS
                </h1>

                <p className="text-[10px] tracking-[3px] text-blue-100">
                  MANAGEMENT SYSTEM
                </p>
              </div>

            </div>

            <div className="max-w-md">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-white/15">
                <ShieldCheck size={32} />
              </div>

              <h2 className="text-4xl font-bold leading-tight">
                Keep your account secure
              </h2>

              <p className="mt-4 text-[16px] leading-7 text-blue-50">
                Regularly updating your password helps protect
                your account and keeps your information secure.
              </p>

              <div className="mt-7 h-1 w-16 rounded-full bg-white" />

            </div>

            <p className="text-xs text-blue-100">
              Secure agricultural management platform
            </p>

          </div>
        </div>

        <div className="flex w-full flex-col justify-center px-7 py-10 sm:px-12 lg:w-1/2">

          <div className="mb-8 flex items-center gap-2 lg:hidden">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1F4E79] text-white">
              <Sprout size={22} />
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

          <button
            type="button"
            onClick={() => navigate("/home")}
            className="mb-7 flex w-fit items-center gap-2 text-sm text-gray-500 transition hover:text-[#1F4E79]"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </button>

          <div className="mb-7">

            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#1F4E79]">
              <LockKeyhole size={22} />
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Change Password
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Update your password to keep your account protected.
            </p>

          </div>

          {error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {success}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div className="space-y-2">

              <Label
                htmlFor="oldPassword"
                className="text-sm font-medium text-gray-700"
              >
                Current Password
              </Label>

              <div className="relative">

                <LockKeyhole
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  id="oldPassword"
                  type={
                    showOldPassword ? "text" : "password"
                  }
                  value={oldPassword}
                  onChange={(e) =>
                    setOldPassword(e.target.value)
                  }
                  placeholder="Enter your current password"
                  required
                  className="h-11 pl-10 pr-10 border-gray-200 focus-visible:ring-[#1F4E79]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowOldPassword(!showOldPassword)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#1F4E79]"
                >
                  {showOldPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

            </div>

            <div className="space-y-2">

              <Label
                htmlFor="newPassword"
                className="text-sm font-medium text-gray-700"
              >
                New Password
              </Label>

              <div className="relative">

                <LockKeyhole
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  id="newPassword"
                  type={
                    showNewPassword ? "text" : "password"
                  }
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(e.target.value)
                  }
                  placeholder="Enter your new password"
                  required
                  minLength={6}
                  className="h-11 pl-10 pr-10 border-gray-200 focus-visible:ring-[#1F4E79]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowNewPassword(!showNewPassword)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#1F4E79]"
                >
                  {showNewPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

              <p className="text-xs text-gray-400">
                Password must be at least 6 characters.
              </p>

            </div>

            <Button
              type="submit"
              disabled={loading || !!success}
              className="mt-3 h-11 w-full rounded-lg bg-[#1F4E79] text-[15px] font-semibold text-white shadow-sm transition duration-200 hover:bg-[#163A5C] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Updating Password...
                </div>
              ) : (
                "Save Changes"
              )}
            </Button>

          </form>

          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-400">
            <ShieldCheck size={15} />
            Your password is securely protected
          </div>

        </div>

      </div>

    </div>
  );
};

export default ChangePassword;

