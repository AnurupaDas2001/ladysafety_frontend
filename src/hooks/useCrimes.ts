import { useQuery } from "@tanstack/react-query";
import axios from "@/lib/axios";

export const useCrimes = () => {
  return useQuery({
    queryKey: ["crimes"],
    queryFn: async () => {
      const res = await axios.get("/crime");
      return res.data.data;
    },
  });
};