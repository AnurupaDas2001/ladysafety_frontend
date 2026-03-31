"use client";

import { useState } from "react";
import axios from "@/lib/axios";
import { useRouter } from "next/navigation";

export default function Register() {
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter(); 

  const register = async () => {
    try {
      setLoading(true);
      await axios.post("/auth/register", data);
      alert("Registered successfully");

      
      router.push("/login");

    } catch (err: any) {
      console.log(err.response?.data);
      alert("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-linear-to-br from-purple-600 via-pink-500 to-red-400">
      
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96">
        
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Create Account 
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            onChange={(e) =>
              setData({ ...data, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            onChange={(e) =>
              setData({ ...data, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            onChange={(e) =>
              setData({ ...data, password: e.target.value })
            }
          />

          <button
            onClick={register}
            disabled={loading}
            className="w-full bg-linear-to-r from-purple-600 to-pink-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </div>

        <p className="text-sm text-center text-gray-500 mt-4">
          Already have an account?{" "}
          <span
            className="text-pink-600 cursor-pointer hover:underline"
            onClick={() => router.push("/auth/login")} 
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}