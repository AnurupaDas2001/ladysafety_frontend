"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar({ role }: { role: string }) {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `flex items-center gap-2 p-2 rounded-lg transition ${
      pathname === path
        ? "bg-blue-500 text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <div className="w-64 h-screen bg-white shadow-lg p-4 flex flex-col">

     
      <h2 className="text-xl font-bold mb-6 text-gray-800">
        🚨 Safety App
      </h2>

  
      <div className="flex flex-col gap-2">

       
        {role === "USER" && (
          <>
            <Link href="/map" className={linkClass("/map")}>
              🗺 Map
            </Link>

            <Link href="/sos" className={linkClass("/sos")}>
              🚨 SOS
            </Link>

             <Link href="/emergency" className={linkClass("/emergency")}>
             📞 Emergency
            </Link>
           
           <Link href="/notification" className={linkClass("/notification")}>
             📩 Notification
            </Link>

            <Link href="/crime" className={linkClass("/crime")}>
            🚨  Crime
            </Link>

            <Link href="/analytics" className={linkClass("/analytics")}>
            📊Analytics
            </Link>

          </>
        )}

      
        {role === "ADMIN" && (
          <>

            <Link href="/admin/zones" className={linkClass("/admin/zones")}>
              ⚠ Zones
            </Link>
          </>
        )}

     
        {role === "SUPER_ADMIN" && (
          <>
            <Link
              href="/super-admin/users"
              className={linkClass("/super-admin/users")}
            >
              👥 Users
            </Link>

            <Link
              href="/super-admin/infrastructure"
              className={linkClass("/super-admin/infrastructure")}
            >
              🏢 Infrastructure
            </Link>
          </>
        )}

      </div>

     
      <div className="mt-auto text-xs text-gray-400 pt-6">
        © 2026 Safety App
      </div>
    </div>
  );
}