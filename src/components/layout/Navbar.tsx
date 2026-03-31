"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export default function Navbar() {
  const router = useRouter();

  const [role, setRole] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
 
    setRole(Cookies.get("role") || null);
    setName(Cookies.get("name") || null);
  }, []);

  const logout = () => {
   
    Cookies.remove("token");
    Cookies.remove("role");
    Cookies.remove("name");

    router.replace("/auth/login");
  };

  const getRoleColor = () => {
    if (role === "SUPER_ADMIN") return "bg-purple-500";
    if (role === "ADMIN") return "bg-blue-500";
    return "bg-green-500";
  };

  return (
    <div className="h-14 w-full bg-white shadow flex items-center justify-between px-6">

     
      <h1 className="font-bold text-lg text-gray-700">
        🚨 Dashboard
      </h1>

     
      <div className="flex items-center gap-4">

     
        <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
          <span>👤</span>
          <span className="text-sm font-medium text-gray-700">
            {name || "User"}
          </span>
        </div>

       
        {role && (
          <span
            className={`text-white text-sm px-3 py-1 rounded-full ${getRoleColor()}`}
          >
            {role}
          </span>
        )}

        
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-1 rounded shadow"
        >
          Logout
        </button>

      </div>
    </div>
  );
}