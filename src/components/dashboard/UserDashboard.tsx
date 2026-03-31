"use client";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import Link from "next/link";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

export default function UserDashboard() {
  const router = useRouter();

  const [name, setName] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

 
  useEffect(() => {
    const token = Cookies.get("token");
    const role = Cookies.get("role");
    const userName = Cookies.get("name");

    if (!token || role?.toUpperCase() !== "USER") {
      router.replace("/auth/login");
      return;
    }

    setName(userName || "User");
    setAuthLoading(false);
  }, [router]);


  if (authLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="bg-gray-100 h-screen w-screen overflow-hidden">

    
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>

     
      <div className="fixed top-14 left-0 w-64 h-[calc(100vh-56px)] z-40">
        <Sidebar role="USER" />
      </div>

     
      <div className="pt-16 ml-64 h-full overflow-y-auto p-6">

        
        <h1 className="text-2xl font-bold mb-6 text-gray-700">
          👋 Welcome {name}
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

        
          <Link
            href="/map"
            className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <h2 className="text-lg font-semibold mb-2">
              🗺 View Map
            </h2>
            <p className="text-sm text-gray-500">
              Explore nearby incidents and safe zones.
            </p>
          </Link>

        
          <Link
            href="/sos"
            className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <h2 className="text-lg font-semibold mb-2">
              🚨 Send SOS
            </h2>
            <p className="text-sm text-gray-500">
              Quickly alert authorities in emergencies.
            </p>
          </Link>

        
          <Link
            href="/crime"
            className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <h2 className="text-lg font-semibold mb-2">
              🚔 Report Crime
            </h2>
            <p className="text-sm text-gray-500">
              Report incidents happening around you.
            </p>
          </Link>

         
          <Link
            href="/emergency"
            className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <h2 className="text-lg font-semibold mb-2">
              📞 Emergency Contacts
            </h2>
            <p className="text-sm text-gray-500">
              Manage your trusted emergency contacts.
            </p>
          </Link>

        </div>
      </div>
    </div>
  );
}