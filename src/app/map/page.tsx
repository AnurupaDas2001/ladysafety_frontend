"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import axios from "@/lib/axios";
import { getCrimes } from "@/lib/api";


const Map = dynamic(() => import("@/components/map/Map"), {
  ssr: false,
});

export default function MapPage() {
  const [zones, setZones] = useState<any[]>([]);
  const [crimes, setCrimes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const zoneRes = await axios.get("/zones");
      setZones(zoneRes.data.data || []);

      try {
        const crimeData = await getCrimes();
        setCrimes(crimeData?.data || []);
      } catch {
        setCrimes([]);
      }
    } catch (err) {
      console.error("Error fetching map data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  
  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-linear-to-br from-purple-600 to-indigo-700 text-white">
        <div className="animate-spin h-12 w-12 border-4 border-white border-t-transparent rounded-full mb-4" />
        <p className="text-lg font-semibold tracking-wide">
          Loading Safety Map...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br">
      
  
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-800">
          🛡️ Safety Map Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Real-time zones & crime monitoring
        </p>
      </div>

      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div className="bg-white shadow rounded-xl p-4">
          <p className="text-sm text-gray-500">Total Zones</p>
          <h2 className="text-xl font-bold text-indigo-600">
            {zones.length}
          </h2>
        </div>

        <div className="bg-white shadow rounded-xl p-4">
          <p className="text-sm text-gray-500">Crimes Reported</p>
          <h2 className="text-xl font-bold text-red-600">
            {crimes.length}
          </h2>
        </div>

        <div className="bg-white shadow rounded-xl p-4">
          <p className="text-sm text-gray-500">Safe Zones</p>
          <h2 className="text-xl font-bold text-green-600">
            {zones.filter((z) => z.type === "SAFE").length}
          </h2>
        </div>

        <div className="bg-white shadow rounded-xl p-4">
          <p className="text-sm text-gray-500">Danger Zones</p>
          <h2 className="text-xl font-bold text-red-500">
            {zones.filter((z) => z.type !== "SAFE").length}
          </h2>
        </div>
      </div>

      <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
        
       
        <div className="absolute top-3 left-3 z-1000 bg-white/90 backdrop-blur px-3 py-2 rounded-lg shadow text-xs">
          <p className="font-semibold mb-1">Legend</p>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            Safe Zone
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            Danger Zone
          </div>
        </div>

    
        <Map zones={zones} crimes={crimes} />
      </div>
    </div>
  );
}