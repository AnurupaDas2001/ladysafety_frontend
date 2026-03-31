"use client";

import { useEffect, useState } from "react";
import axios from "@/lib/axios";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";

export default function SOSPage() {
  const router = useRouter();

  const [message, setMessage] = useState("");
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const token = Cookies.get("token");
    const role = Cookies.get("role");

    if (!token || role?.toUpperCase() !== "USER") {
      router.replace("/auth/login");
      return;
    }

    setAuthLoading(false);
  }, [router]);

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        alert("Failed to get location. Please allow location access.");
      }
    );
  };

  const triggerSOS = async () => {
    if (!location) {
      alert("📍 Please fetch location first");
      return;
    }

    try {
      setLoading(true);

      const token = Cookies.get("token");

      await axios.post(
        "/sos/trigger",
        {
          lat: location.lat,
          lng: location.lng,
          message: message || "Emergency! Need help!",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("🚨 SOS Sent Successfully!");

      setMessage("");
      setLocation(null);

    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to send SOS");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Checking authentication...
      </div>
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden">

      
      <div className="fixed top-0 left-0 w-full z-50 h-14">
        <Navbar />
      </div>

      
      <div className="fixed top-14 left-0 w-64 h-[calc(100vh-56px)]">
        <Sidebar role="USER" />
      </div>

     
      <div className="ml-64 pt-14 h-[calc(100vh-56px)] flex items-center justify-center">

        <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg space-y-4">

          <h1 className="text-xl font-bold text-center">
            🚨 Emergency SOS
          </h1>

          <button
            onClick={getLocation}
            className="w-full bg-blue-500 hover:bg-blue-600 transition text-white py-2 rounded-lg"
          >
            📍 Get Current Location
          </button>

          {location && (
            <div className="text-sm text-gray-600 bg-gray-100 p-2 rounded">
              Lat: {location.lat} <br />
              Lng: {location.lng}
            </div>
          )}

          <textarea
            placeholder="Optional message (e.g. I am in danger...)"
            className="w-full border p-3 rounded-lg"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button
            onClick={triggerSOS}
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 transition text-white py-3 rounded-lg text-lg"
          >
            {loading ? "Sending..." : "🚨 Trigger SOS"}
          </button>

        </div>

      </div>
    </div>
  );
}