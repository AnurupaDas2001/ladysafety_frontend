"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import Link from "next/link";
import NotificationBell from "@/components/dashboard/NotificationBell";
import { getNotifications } from "@/lib/api";

export default function UserDashboard() {
  const router = useRouter();

  const [name, setName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<any[]>([]);

 
  useEffect(() => {
    const token = Cookies.get("token");
    const role = Cookies.get("role");
    const username = Cookies.get("name");

    if (!token || role?.toUpperCase() !== "USER") {
      router.replace("/auth/login");
      return;
    }

    setName(username || "User");
    setLoading(false);
  }, [router]);


  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await getNotifications();
        setNotifications(res?.data || []);
      } catch (err) {
        console.log("Notification error", err);
      }
    };

    fetchNotifications();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-lg">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden">

     
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow flex justify-between items-center px-4 h-14">
        <Navbar />
      </div>

      <div className="pt-14 flex h-[calc(100vh-56px)] overflow-hidden">

       
        <div className="fixed top-14 left-0 w-64 h-[calc(100vh-56px)]">
          <Sidebar role="USER" />
        </div>

       
        <div className="flex-1 ml-64 p-4 sm:p-6 min-w-0">

          
          <h1 className="text-2xl font-bold mb-6 text-gray-700">
            👋 Welcome {name}
          </h1>

          
          <Link
            href="/notification"
            className="block p-5 sm:p-6 bg-white rounded-2xl shadow hover:shadow-xl transition mb-6"
          >
            <h2 className="font-semibold text-lg mb-2">🔔 Notifications</h2>

            {notifications.length > 0 && (
              <div className="space-y-2">
                {notifications.slice(0, 3).map((n: any) => (
                  <div
                    key={n._id}
                    className={`p-3 rounded-lg text-sm border wrap-break-word ${
                      n.isRead
                        ? "bg-gray-100 text-gray-600"
                        : "bg-red-50 text-red-700 font-medium"
                    }`}
                  >
                    {n.message}
                    <span className="ml-2 text-xs px-2 py-1 bg-black text-white rounded">
                      {n.type}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Link>

         
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

            <Link
              href="/map"
              className="p-5 sm:p-6 bg-white rounded-2xl shadow hover:shadow-xl transition hover:-translate-y-1 duration-300"
            >
              <h2 className="font-semibold text-lg mb-2">🗺 View Map</h2>
              <p className="text-sm text-gray-500">
                Explore nearby incidents and safe zones
              </p>
            </Link>

            <Link
              href="/sos"
              className="p-5 sm:p-6 bg-white rounded-2xl shadow hover:shadow-xl transition hover:-translate-y-1 duration-300"
            >
              <h2 className="font-semibold text-lg mb-2">🚨 Send SOS</h2>
              <p className="text-sm text-gray-500">
                Alert authorities instantly in emergencies
              </p>
            </Link>

            <Link
              href="/crime"
              className="p-5 sm:p-6 bg-white rounded-2xl shadow hover:shadow-xl transition hover:-translate-y-1 duration-300"
            >
              <h2 className="font-semibold text-lg mb-2">🚔 Report Crime</h2>
              <p className="text-sm text-gray-500">
                Report incidents happening around you
              </p>
            </Link>

            <Link
              href="/emergency"
              className="p-5 sm:p-6 bg-white rounded-2xl shadow hover:shadow-xl transition hover:-translate-y-1 duration-300"
            >
              <h2 className="font-semibold text-lg mb-2">
                📞 Emergency Contacts
              </h2>
              <p className="text-sm text-gray-500">
                Manage your emergency contact list
              </p>
            </Link>

          </div>

        </div>
      </div>
    </div>
  );
}