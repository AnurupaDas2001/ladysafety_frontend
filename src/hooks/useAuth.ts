import { useQuery } from "@tanstack/react-query";
import axios from "@/lib/axios";

export const useUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const res = await axios.get("/auth/me");
      return res.data.data;
    },
  });
};