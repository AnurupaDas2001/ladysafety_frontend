"use client";

import { useState, useEffect } from "react";
import { addEmergencyContact, getEmergencyContacts } from "@/lib/api";

interface Contact {
  name: string;
  phone: string;
  relation: string;
}

export default function EmergencyPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    relation: "",
  });

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const fetchContacts = async () => {
    try {
      const res = await getEmergencyContacts();
      const contactsFromBackend = res?.data?.emergencyContacts || [];

      const formatted = contactsFromBackend.map((c: any) => ({
        name: c.name,
        phone: c.phone,
        relation: c.relation,
      }));

      setContacts(formatted);
    } catch {
      console.log("Error fetching contacts");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleAdd = async () => {
    if (!form.name || !form.phone || !form.relation) {
      alert("Fill required fields");
      return;
    }

    try {
      setLoading(true);

      await addEmergencyContact(form);
      await fetchContacts();

      setForm({
        name: "",
        phone: "",
        relation: "",
      });

      alert("✅ Contact Added");
    } catch (err: any) {
      alert(err.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  const indexOfLast = currentPage * itemsPerPage;
  const currentData = contacts.slice(indexOfLast - itemsPerPage, indexOfLast);
  const totalPages = Math.ceil(contacts.length / itemsPerPage);

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        📞 Emergency Contacts
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* ADD CONTACT */}
        <div className="bg-white p-4 rounded shadow space-y-3">

          <h2 className="font-semibold">Add Contact</h2>

          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="border p-2 w-full rounded"
          />

          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
            className="border p-2 w-full rounded"
          />

          <input
            placeholder="Relation"
            value={form.relation}
            onChange={(e) =>
              setForm({ ...form, relation: e.target.value })
            }
            className="border p-2 w-full rounded"
          />

          <button
            onClick={handleAdd}
            className="bg-green-600 text-white py-2 w-full rounded"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>

        
        <div className="bg-white p-4 rounded shadow">

          <h2 className="font-semibold mb-3">Contacts</h2>

          <table className="w-full text-sm border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Name</th>
                <th className="border p-2">Phone</th>
                <th className="border p-2">Relation</th>
              </tr>
            </thead>

            <tbody>
              {currentData.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center p-4">
                    No contacts found
                  </td>
                </tr>
              ) : (
                currentData.map((c, i) => (
                  <tr key={i}>
                    <td className="border p-2">{c.name}</td>
                    <td className="border p-2">{c.phone}</td>
                    <td className="border p-2">{c.relation}</td>
                  </tr>
                ))
              )}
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