"use client";

import { useState, useEffect } from "react";
import axios from "@/lib/axios";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const role = Cookies.get("role");

    if (!role) return; 

    if (role === "ADMIN") router.replace("/admin");
    else if (role === "SUPER_ADMIN") router.replace("/super-admin");
    else if (role === "USER") router.replace("/dashboard");
  }, []);

  const login = async () => {
    try {
      setLoading(true);

      const res = await axios.post("/auth/login", {
        email,
        password,
      });

      console.log("LOGIN RESPONSE:", res.data);

      const token = res.data.token;
      const role = res.data.user?.role || res.data.role;
      const name = res.data.user?.name;

      if (!token || !role) {
        alert("Invalid response from server");
        return;
      }

     
      const finalRole = role.toUpperCase().replace("SUPERADMIN", "SUPER_ADMIN");

      
      Cookies.set("token", token, { expires: 7 });
      Cookies.set("role", finalRole, { expires: 7 });
      if (name) Cookies.set("name", name, { expires: 7 });

     
      setTimeout(() => {
        if (finalRole === "ADMIN") {
          router.replace("/admin");
        } else if (finalRole === "SUPER_ADMIN") {
          router.replace("/super-admin");
        } else {
          router.replace("/dashboard");
        }
      }, 100);

    } catch (err: any) {
      console.log(err.response?.data);
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-linear-to-br">
      
      <div className="w-96 bg-white border border-gray-200 rounded-xl p-8 shadow-lg">
        
        <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
          Login
        </h2>

        <div className="space-y-4">
          
          <input
            type="email"
            placeholder="Email"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:border-purple-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:border-purple-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={login}
            disabled={loading}
            className="w-full bg-linear-to-r from-purple-600 via-pink-500 to-red-400 text-white py-3 rounded-md font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

             <p className="text-sm text-center text-gray-500 mt-4">
          Did not registert?{" "}
          <span
            className="text-pink-600 cursor-pointer hover:underline"
            onClick={() => router.push("/auth/register")} 
          >
            Register
          </span>
        </p>

        </div>

      </div>
    </div>
  );
}