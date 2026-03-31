"use client";

import { useEffect, useState } from "react";
import {
  getCrimes,
  addCrime,
  deleteCrime,
  getProfile,
} from "@/lib/api";

interface Crime {
  _id: string;
  type: string;
  description: string;
  location: {
    lat: number;
    lng: number;
  };
  image?: string;
  user?: any;
}

export default function CrimesPage() {
  const [form, setForm] = useState({
    type: "",
    description: "",
    lat: "",
    lng: "",
  });

  const [file, setFile] = useState<File | null>(null);
  const [crimes, setCrimes] = useState<Crime[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

 
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((prev) => ({
          ...prev,
          lat: pos.coords.latitude.toString(),
          lng: pos.coords.longitude.toString(),
        }));
      },
      (err) => console.log("Location error:", err)
    );
  }, []);

  
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getProfile();
        setUser(res.data);
      } catch {
        console.log("User fetch error");
      }
    };

    fetchUser();
  }, []);

 
  const fetchCrimes = async () => {
  try {
    const res = await getCrimes();

    console.log("CRIMES DATA:", res.data); 

    setCrimes(res.data);

  } catch {
    console.log("Crime fetch error");
  }
};

  useEffect(() => {
    fetchCrimes();
  }, []);

  
  const handleSubmit = async () => {
    if (!form.type || !form.description) {
      alert("Fill required fields");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("type", form.type);
      formData.append("description", form.description);
      formData.append("lat", form.lat);
      formData.append("lng", form.lng);

      if (file) formData.append("image", file);

      await addCrime(formData);

      await fetchCrimes();

      setForm({
        type: "",
        description: "",
        lat: form.lat,
        lng: form.lng,
      });

      setFile(null);

      alert("✅ Crime Reported");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  
  const handleDelete = async (id: string) => {
    try {
      await deleteCrime(id);
      fetchCrimes();
    } catch {
      alert("Delete error");
    }
  };


  const indexOfLast = currentPage * itemsPerPage;
  const currentData = crimes.slice(indexOfLast - itemsPerPage, indexOfLast);
  const totalPages = Math.ceil(crimes.length / itemsPerPage);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">🚨 Crime Reporting</h1>

      <div className="grid md:grid-cols-2 gap-6">

      
        <div className="bg-white p-4 rounded shadow space-y-3">

          <h2 className="font-semibold">Report Crime</h2>

         
          <input
            value={user?.name || ""}
            readOnly
            className="border p-2 w-full bg-gray-100 rounded"
          />

          <input
            placeholder="Crime Type"
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
            className="border p-2 w-full rounded"
          />

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="border p-2 w-full rounded"
          />

          
          <input
            value={`Lat: ${form.lat}`}
            readOnly
            className="border p-2 w-full bg-gray-100 rounded"
          />

          <input
            value={`Lng: ${form.lng}`}
            readOnly
            className="border p-2 w-full bg-gray-100 rounded"
          />

         
          <input
            type="file"
            onChange={(e) =>
              setFile(e.target.files?.[0] || null)
            }
          />

          <button
            onClick={handleSubmit}
            className="bg-red-600 text-white py-2 w-full rounded"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>

      
        <div className="bg-white p-4 rounded shadow">

          <h2 className="font-semibold mb-3">Crimes</h2>

          <table className="w-full text-sm border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Type</th>
                <th className="border p-2">Desc</th>
                <th className="border p-2">Location</th>
                <th className="border p-2">Image</th>
                <th className="border p-2">User</th>
                <th className="border p-2">Action</th>
              </tr>
            </thead>

            <tbody>
              {currentData.map((c) => (
                <tr key={c._id}>
                  <td className="border p-2">{c.type}</td>

                  <td className="border p-2">{c.description}</td>

                  <td className="border p-2">
                    <a
                      href={`https://www.google.com/maps?q=${c.location?.lat},${c.location?.lng}`}
                      target="_blank"
                      className="text-blue-600 underline"
                    >
                      View
                    </a>
                  </td>

                 
                  <td className="border p-2">
                    {c.image ? (
                      <img
                        src={`http://localhost:3003${c.image}`}
                        alt="crime"
                        className="w-16 h-16 object-cover rounded"
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>

                
                  <td className="border p-2">
                    {c.user?.name || "User"}
                  </td>

                  <td className="border p-2">
                    <button
                      onClick={() => handleDelete(c._id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-between mt-3">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              Prev
            </button>

            <span>
              {currentPage} / {totalPages || 1}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              Next
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}