"use client";

export default function NotificationCard({ n }: any) {
  return (
    <div className="border p-3 rounded mb-2 bg-white dark:bg-gray-800">
      <p>{n.message}</p>
      <p className="text-xs text-gray-500">{n.status}</p>
    </div>
  );
}