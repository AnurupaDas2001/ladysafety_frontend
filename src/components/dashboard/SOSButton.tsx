"use client";

import { useSOS } from "@/hooks/useSOS";

export default function SOSButton() {
  const { mutate } = useSOS();

  return (
    <button
      onClick={() =>
        mutate({
          lat: 22.57,
          lng: 88.36,
          message: "HELP!",
        })
      }
      className="bg-red-600 text-white px-6 py-3 rounded"
    >
      🚨 SOS
    </button>
  );
}