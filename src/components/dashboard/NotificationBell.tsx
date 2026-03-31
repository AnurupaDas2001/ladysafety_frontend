"use client";

import { Bell } from "lucide-react";
import { useNotifications } from "@/hooks/useNotifications";

export default function NotificationBell() {
  const { data = [] } = useNotifications(); 

  return (
    <div className="relative">
      <Bell />

      {data.length > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
          {data.length}
        </span>
      )}
    </div>
  );
}