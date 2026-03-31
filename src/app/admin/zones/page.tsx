"use client";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import axios from "@/lib/axios";

interface Zone {
  _id: string;
  name: string;
  type: string;
  description: string;
  geometry: {
    type: string;
    coordinates: number[][][];
  };
}

export default function ZonesPage() {
  const router = useRouter();

  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  const [form, setForm] = useState({
    name: "",
    description: "",
    type: "SAFE",
    coordinates: "",
  });

  
  useEffect(() => {
    const token = Cookies.get("token");
    const role = Cookies.get("role");

    if (!token || role !== "ADMIN") {
      router.replace("/auth/login");
      return;
    }

    setAuthorized(true);
    fetchZones();
  }, []);


  const fetchZones = async () => {
    try {
      const res = await axios.get("/zones");
      setZones(res.data?.data || []);
    } catch (err) {
      console.log("Fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  const parseCoordinates = (input: string) => {
    return [
      input.split("|").map((pair) => {
        const [lng, lat] = pair.split(",").map(Number);
        return [lng, lat];
      }),
    ];
  };


  const handleCreate = async (e: any) => {
    e.preventDefault();

    try {
      await axios.post("/zones", {
        name: form.name,
        type: form.type,
        description: form.description,
        geometry: {
          type: "Polygon",
          coordinates: parseCoordinates(form.coordinates),
        },
      });

      setForm({
        name: "",
        description: "",
        type: "SAFE",
        coordinates: "",
      });

      fetchZones();
    } catch (err: any) {
      console.log("Create error", err.response?.data || err.message);
    }
  };

 
  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`/zones/${id}`);
      fetchZones();
    } catch (err) {
      console.log("Delete error", err);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading zones...
      </div>
    );
  }

  if (!authorized) return null;

  return (
    <div className="h-screen w-full overflow-hidden">

  
  <div className="fixed top-0 left-0 w-full h-16 z-50">
    <Navbar />
  </div>

  <div className="fixed top-12 left-0 w-64 h-[calc(100vh-64px)]">
    <Sidebar role="ADMIN" />
  </div>

  
  <div className="ml-64 mt-16 h-[calc(100vh-64px)] overflow-y-auto p-6 pb-32 space-y-6">

        <h1 className="text-2xl font-bold">
          🗺 Zone Management
        </h1>

        
        <div className="bg-white p-6 rounded-2xl shadow">
          <form
            onSubmit={handleCreate}
            className="grid md:grid-cols-2 gap-4"
          >
            <input
              type="text"
              placeholder="Zone Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="p-2 border rounded w-full"
              required
            />

            <input
              type="text"
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="p-2 border rounded w-full"
              required
            />

            <select
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
              className="p-2 border rounded w-full"
            >
              <option value="SAFE">SAFE</option>
              <option value="DANGER">DANGER</option>
            </select>

            <input
              type="text"
              placeholder="Coordinates (lng,lat | lng,lat ...)"
              value={form.coordinates}
              onChange={(e) =>
                setForm({ ...form, coordinates: e.target.value })
              }
              className="p-2 border rounded col-span-2 w-full"
              required
            />

            <button className="bg-blue-500 text-white rounded px-4 py-2 col-span-2 hover:bg-blue-600">
              Add Zone
            </button>
          </form>
        </div>

      
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4">
            📍 Zones List
          </h2>

          {zones.length === 0 ? (
            <p className="text-gray-500">No zones found</p>
          ) : (
            <div className="space-y-3">
              {zones.map((zone) => (
                <div
                  key={zone._id}
                  className="p-4 border rounded-xl flex justify-between items-start gap-4 hover:shadow"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-lg">
                      {zone.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {zone.description}
                    </p>

                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        zone.type === "SAFE"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {zone.type}
                    </span>

                    <p className="text-xs text-gray-400 mt-1 wrap-break-word">
                      {zone.geometry.coordinates[0]
                        .map((coord) => coord.join(","))
                        .join(" | ")}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDelete(zone._id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 whitespace-nowrap"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}