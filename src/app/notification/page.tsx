"use client";

import { useState } from "react";
import axios from "@/lib/axios";
import Cookies from "js-cookie";

export default function NotificationPage() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const sendNotification = async () => {
    if (!message) {
      setStatus("Please enter a message");
      return;
    }

    setLoading(true);
    setStatus("");

    try {
      const token = Cookies.get("token");

      const res = await axios.post(
        "/notifications/send",
        { message },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStatus("✅ Notification sent to emergency contacts");
      setMessage("");

    } catch (err) {
      setStatus("❌ Failed to send notification");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen p-6">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          📩 Send Notification
        </h1>

        <textarea
          placeholder="Enter your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={4}
        />

        <button
          onClick={sendNotification}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          {loading ? "Sending..." : "Send to Emergency Contacts"}
        </button>

        {status && (
          <p className="mt-4 text-center text-sm text-gray-700">
            {status}
          </p>
        )}
      </div>
    </div>
  );
}