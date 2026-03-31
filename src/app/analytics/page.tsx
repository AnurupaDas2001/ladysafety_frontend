"use client";

import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { getCrimes, getEmergencyContacts } from "@/lib/api";
import axios from "@/lib/axios";

export default function UserAnalyticsPage() {
  const [crimeCount, setCrimeCount] = useState(0);
  const [contactCount, setContactCount] = useState(0);
  const [zoneCount, setZoneCount] = useState(0);

  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
     
      const crimeRes = await getCrimes();
      setCrimeCount(crimeRes.data?.length || 0);

      
      const contactRes = await getEmergencyContacts();
      setContactCount(
        contactRes?.data?.emergencyContacts?.length || 0
      );

      
      const zoneRes = await axios.get("/zones");
      setZoneCount(zoneRes.data?.data?.length || 0);

    } catch (err) {
      console.log("Analytics error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const data = [
    { name: "Crimes", value: crimeCount },
    { name: "Contacts", value: contactCount },
    { name: "Zones", value: zoneCount },
  ];

  const total = crimeCount + contactCount + zoneCount;

  const COLORS = ["#ef4444", "#3b82f6", "#22c55e"];

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading analytics...
      </div>
    );
  }

 return (
  <div className="p-6 flex flex-col items-center space-y-6">

    
    <h1 className="text-2xl font-bold text-center">
      📊 My Dashboard Analytics
    </h1>

   
    <div className="bg-white p-6 rounded-2xl shadow w-full max-w-lg mx-auto">

      <h2 className="text-lg font-semibold mb-4 text-center">
        Overview
      </h2>

      
      <div className="h-65 flex justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"   
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              labelLine={false}
              label={false}
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip />

           
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-lg font-bold fill-gray-700"
            >
              {total}
            </text>
          </PieChart>
        </ResponsiveContainer>
      </div>

      
      <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm">

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-red-500 rounded-full"></span>
          Crimes ({crimeCount})
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
          Contacts ({contactCount})
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          Zones ({zoneCount})
        </div>

      </div>

      <p className="text-center text-xs text-gray-400 mt-2">
        Total: {total} records
      </p>
    </div>

    
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-lg mx-auto">

      <div className="bg-white p-4 rounded-xl shadow text-center">
        <p className="text-sm text-gray-500">Crimes</p>
        <h2 className="text-xl font-bold text-red-500">
          {crimeCount}
        </h2>
      </div>

      <div className="bg-white p-4 rounded-xl shadow text-center">
        <p className="text-sm text-gray-500">Contacts</p>
        <h2 className="text-xl font-bold text-blue-500">
          {contactCount}
        </h2>
      </div>

      <div className="bg-white p-4 rounded-xl shadow text-center">
        <p className="text-sm text-gray-500">Zones</p>
        <h2 className="text-xl font-bold text-green-500">
          {zoneCount}
        </h2>
      </div>

    </div>

  </div>
);
}