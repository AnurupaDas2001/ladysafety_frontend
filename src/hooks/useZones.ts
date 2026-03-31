import { useQuery } from "@tanstack/react-query";
import axios from "@/lib/axios";

export const useZones = () => {
  return useQuery({
    queryKey: ["zones"],
    queryFn: async () => {
      const res = await axios.get("/zones");
      return res.data.data;
    },
  });
};