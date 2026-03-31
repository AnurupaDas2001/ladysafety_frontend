"use client";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import { useCrimes } from "@/hooks/useCrimes";
import { approveCrime, rejectCrime } from "@/lib/api";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";


import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface Crime {
  _id: string;
  type: string;
  description: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

export default function AdminDashboard() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const { data, isLoading, error, refetch } = useCrimes();

  
  useEffect(() => {
    const token = Cookies.get("token");
    const role = Cookies.get("role");

    if (!token || role !== "ADMIN") {
      router.replace("/auth/login");
      return;
    }

    setAuthorized(true);
    setLoadingAuth(false);
  }, [router]);

  if (loadingAuth) {
    return (
      <div className="h-screen flex items-center justify-center">
        Checking auth...
      </div>
    );
  }

  if (!authorized) return null;

  let crimes: Crime[] = [];
  if (Array.isArray(data)) {
    crimes = data;
  } else if (data?.data) {
    crimes = Array.isArray(data.data) ? data.data : [data.data];
  }

  const total = crimes.length;
  const pending = crimes.filter((c) => c.status === "PENDING").length;
  const approved = crimes.filter((c) => c.status === "APPROVED").length;
  const rejected = crimes.filter((c) => c.status === "REJECTED").length;

 
  const handleApprove = async (id: string) => {
    setLoadingId(id);
    await approveCrime(id);
    await refetch();
    setLoadingId(null);
  };

  const handleReject = async (id: string) => {
    setLoadingId(id);
    await rejectCrime(id);
    await refetch();
    setLoadingId(null);
  };

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">Error loading crimes</p>;


  const chartData = [
    { name: "Pending", value: pending },
    { name: "Approved", value: approved },
    { name: "Rejected", value: rejected },
  ];

  const COLORS = ["#facc15", "#22c55e", "#ef4444"];

  return (
    <div className="h-screen w-screen overflow-y-auto">

     
      <div className="fixed top-0 left-0 w-full h-16 z-50">
        <Navbar />
      </div>

      
      <div className="fixed top-12 left-0 w-64 h-[calc(100vh-64px)]">
        <Sidebar role="ADMIN" />
      </div>

    
      <div className="ml-64 mt-16 h-[calc(100vh-64px)] overflow-y-auto p-6 pb-24 space-y-6">

       
        <h1 className="text-2xl font-bold">
          📊 Admin Dashboard
        </h1>

        
        <div className="grid md:grid-cols-2 gap-6">

        
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded shadow">
              <p className="text-gray-500">Total Crimes</p>
              <h2 className="text-2xl font-bold">{total}</h2>
            </div>

            <div className="bg-yellow-100 p-4 rounded shadow">
              <p>Pending</p>
              <h2 className="text-2xl font-bold text-yellow-700">
                {pending}
              </h2>
            </div>

            <div className="bg-green-100 p-4 rounded shadow">
              <p>Approved</p>
              <h2 className="text-2xl font-bold text-green-700">
                {approved}
              </h2>
            </div>

            <div className="bg-red-100 p-4 rounded shadow">
              <p>Rejected</p>
              <h2 className="text-2xl font-bold text-red-700">
                {rejected}
              </h2>
            </div>
          </div>

         
          <div className="bg-white p-6 rounded-2xl shadow w-full">

  <h2 className="text-lg font-semibold mb-4">
    📊 Crime Status Overview
  </h2>


  <div className="h-65">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={chartData}
          dataKey="value"
          cx="50%"
          cy="45%"
          innerRadius={50}
          outerRadius={80}
          paddingAngle={2}
          labelLine={false}
          label={false}   
        >
          {chartData.map((_, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>

        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  </div>

 
  <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 text-sm">
    <div className="flex items-center gap-2 whitespace-nowrap">
      <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
      Pending ({pending})
    </div>

    <div className="flex items-center gap-2 whitespace-nowrap">
      <span className="w-3 h-3 bg-green-500 rounded-full"></span>
      Approved ({approved})
    </div>

    <div className="flex items-center gap-2 whitespace-nowrap">
      <span className="w-3 h-3 bg-red-500 rounded-full"></span>
      Rejected ({rejected})
    </div>
  </div>

</div>

        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-4">
            🚨 Recent Crimes
          </h2>

          {crimes.slice(0, 10).map((crime) => (
            <div
              key={crime._id}
              className="border-b py-3 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-red-600">
                  {crime.type}
                </p>
                <p className="text-sm text-gray-500">
                  {crime.description}
                </p>
                <p className="text-xs">
                  Status: {crime.status}
                </p>
              </div>

              {crime.status === "PENDING" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleApprove(crime._id)}
                    disabled={loadingId === crime._id}
                    className="px-3 py-1 bg-green-500 text-white rounded"
                  >
                    {loadingId === crime._id ? "..." : "Approve"}
                  </button>

                  <button
                    onClick={() => handleReject(crime._id)}
                    disabled={loadingId === crime._id}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    {loadingId === crime._id ? "..." : "Reject"}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}