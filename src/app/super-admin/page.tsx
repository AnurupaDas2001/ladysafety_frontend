"use client";

import { useEffect, useState } from "react";
import axios from "@/lib/axios";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

function Navbar() {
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
    <div className="h-16 w-full bg-white/80 backdrop-blur-lg shadow flex items-center justify-between px-6 border-b">
      <h1 className="font-bold text-lg text-gray-700">
        🚨 Safety Dashboard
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
            className={`text-white text-xs px-3 py-1 rounded-full ${getRoleColor()}`}
          >
            {role}
          </span>
        )}

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded shadow"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  banned: boolean;
}

export default function SuperAdminDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("/user/users");
      setUsers(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleMakeAdmin = async (id: string) => {
    await axios.put(`/user/make-admin/${id}`);
    fetchUsers();
  };

  const handleBanUser = async (id: string) => {
    await axios.put(`/user/ban/${id}`);
    fetchUsers();
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-linear-to-br from-purple-100 via-pink-100 to-red-100">

     
      <div className="fixed top-0 left-0 w-full h-16 z-50">
        <Navbar />
      </div>

      
      <div className="mt-16 h-[calc(100vh-64px)] overflow-y-auto p-6 pb-32">

      
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            👑 Super Admin Dashboard
          </h1>
          <p className="text-gray-500 mt-1">
            Manage users, roles and permissions
          </p>
        </div>

        
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full" />
          </div>
        ) : users.length === 0 ? (
          <p className="text-center text-gray-500">No users found</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((user) => (
              <div
                key={user._id}
                className="backdrop-blur-lg bg-white/70 border border-white/40 shadow-xl rounded-2xl p-5 hover:scale-[1.02] transition"
              >
                <div className="mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {user.name}
                  </h2>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>

                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  <span
                    className={`px-3 py-1 text-xs rounded-full font-medium ${
                      user.role === "ADMIN"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {user.role}
                  </span>

                  {user.banned && (
                    <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-600">
                      🚫 Banned
                    </span>
                  )}
                </div>

                <div className="flex gap-2 mt-3">
                  {user.role !== "ADMIN" && (
                    <button
                      onClick={() => handleMakeAdmin(user._id)}
                      className="flex-1 bg-green-500 text-white text-sm py-2 rounded-lg"
                    >
                      Make Admin
                    </button>
                  )}

                  {!user.banned && (
                    <button
                      onClick={() => handleBanUser(user._id)}
                      className="flex-1 bg-red-500 text-white text-sm py-2 rounded-lg"
                    >
                      Ban
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}