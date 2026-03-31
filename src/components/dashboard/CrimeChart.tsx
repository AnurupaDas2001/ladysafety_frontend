"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function CrimeChart({
  pending,
  approved,
  rejected,
}: {
  pending: number;
  approved: number;
  rejected: number;
}) {
  const data = [
    { name: "Pending", value: pending },
    { name: "Approved", value: approved },
    { name: "Rejected", value: rejected },
  ];

  const total = pending + approved + rejected;

  const COLORS = ["#facc15", "#22c55e", "#ef4444"];

  return (
    <div className="bg-white p-6 rounded-2xl shadow w-full min-h-105 flex flex-col">

     
      <h2 className="text-lg font-semibold mb-4">
        📊 Crime Status Overview
      </h2>

      
      <div className="h-65">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="45%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={2}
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

     
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 text-sm">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
          Pending ({pending})
        </div>

        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          Approved ({approved})
        </div>

        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="w-3 h-3 bg-red-500 rounded-full"></span>
          Rejected ({rejected})
        </div>
      </div>

   
      <p className="text-center text-xs text-gray-400 mt-2 pb-2">
        Total: {total} crimes
      </p>

    </div>
  );
}