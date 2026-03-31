"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

import UserDashboard from "@/components/dashboard/UserDashboard";
import AdminDashboard from "@/components/dashboard/AdminDashboard";
import SuperAdminDashboard from "@/components/dashboard/SuperAdminDashboard";

export default function DashboardPage() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");

    if (!token) {
      router.push("/auth/login");
      return;
    }

    
    setRole(userRole?.toUpperCase() || null);

  }, [router]);

  if (!role) return <div className="p-6">Loading...</div>;

  return (
    <div className="flex">

      <Sidebar role={role} />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          {role === "USER" && <UserDashboard />}
          {role === "ADMIN" && <AdminDashboard />}
          {role === "SUPERADMIN" && <SuperAdminDashboard />}
        </div>
      </div>
    </div>
  );
}