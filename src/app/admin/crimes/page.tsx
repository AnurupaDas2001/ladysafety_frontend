"use client";

import { useCrimes } from "@/hooks/useCrimes";
import { approveCrime, rejectCrime } from "@/lib/api"; 
import { useState } from "react";

interface Crime {
  _id: string;
  type: string;
  description: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  location?: {
    lat: number;
    lng: number;
  };
  image?: string;
}

export default function AdminCrimesPage() {
  const { data, isLoading, error, refetch } = useCrimes();
  const [loadingId, setLoadingId] = useState<string | null>(null);

 
  let crimes: Crime[] = [];

  if (Array.isArray(data)) {
    crimes = data;
  } else if (data?.data) {
    crimes = Array.isArray(data.data) ? data.data : [data.data];
  }

 
  const handleApprove = async (id: string) => {
    try {
      setLoadingId(id);
      await approveCrime(id);
      await refetch();
    } catch (err) {
      console.error("Approve failed:", err);
    } finally {
      setLoadingId(null);
    }
  };

  const handleReject = async (id: string) => {
    try {
      setLoadingId(id);
      await rejectCrime(id);
      await refetch();
    } catch (err) {
      console.error("Reject failed:", err);
    } finally {
      setLoadingId(null);
    }
  };

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">Error loading crimes</p>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold mb-4">🚔 Admin Crime Panel</h1>

      {crimes.length === 0 && <p>No crimes found</p>}

      {crimes.map((crime) => (
        <div
          key={crime._id}
          className="p-4 bg-white shadow rounded border space-y-2"
        >
          <p className="font-bold text-red-600">{crime.type}</p>
          <p>{crime.description}</p>

          <p className="text-sm text-gray-500">
            Status:{" "}
            <span
              className={`font-semibold ${
                crime.status === "APPROVED"
                  ? "text-green-600"
                  : crime.status === "REJECTED"
                  ? "text-red-600"
                  : "text-yellow-600"
              }`}
            >
              {crime.status}
            </span>
          </p>

          {crime.location && (
            <p className="text-xs text-gray-400">
              📍 {crime.location.lat}, {crime.location.lng}
            </p>
          )}

          {crime.image && (
            <img
              src={`http://localhost:3003${crime.image}`}
              className="mt-2 w-40 rounded"
              alt="crime"
            />
          )}

      
          {crime.status === "PENDING" && (
            <div className="flex gap-3 mt-3">
              <button
                onClick={() => handleApprove(crime._id)}
                disabled={loadingId === crime._id}
                className="px-4 py-1 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
              >
                {loadingId === crime._id ? "Processing..." : "Approve"}
              </button>

              <button
                onClick={() => handleReject(crime._id)}
                disabled={loadingId === crime._id}
                className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
              >
                {loadingId === crime._id ? "Processing..." : "Reject"}
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}