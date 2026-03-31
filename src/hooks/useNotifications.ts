import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import axios from "@/lib/axios";

export const useNotifications = () => {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const res = await axios.get("/notifications");
      return res.data.data;
    },
    refetchInterval: 5000, 
  });
};

export const useMarkAsRead = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      axios.put(`/notifications/${id}/read`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};