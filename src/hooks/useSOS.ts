"use client";

import { useMutation } from "@tanstack/react-query";
import axios from "@/lib/axios";


interface SOSPayload {
  lat: number;
  lng: number;
  message: string;
}

export const useSOS = () => {
  return useMutation({
    mutationFn: (data: SOSPayload) =>
      axios.post("/sos/trigger", data),
  });
};