import axios from "@/lib/axios";



export const getProfile = async () => {
  const res = await axios.get("/user/profile");
  return res.data;
};

export const addEmergencyContact = async (data: {
  name: string;
  phone: string;
  relation: string;
}) => {
  const res = await axios.post("/user/contact/add", data);
  return res.data;
};

export const removeEmergencyContact = async (phone: string) => {
  const res = await axios.delete("/user/contact/remove", {
    data: { phone },
  });
  return res.data;
};

export const getEmergencyContacts = async () => {
  const res = await axios.get("/user/profile");
  return res.data;
};



export const updateLocation = async (lat: number, lng: number) => {
  const res = await axios.post("/location/update", { lat, lng });
  return res.data;
};



export const getCrimes = async () => {
  const res = await axios.get("/crime");
  return res.data;
};

export const addCrime = async (data: any) => {
  const res = await axios.post("/crime", data);
  return res.data;
};

export const deleteCrime = async (id: string) => {
  const res = await axios.delete(`/crime/${id}`);
  return res.data;
};



export const approveCrime = async (id: string) => {
  const res = await axios.put(`/admin/approve/${id}`);
  return res.data;
};

export const rejectCrime = async (id: string) => {
  const res = await axios.put(`/admin/reject/${id}`);
  return res.data;
};



export const getNotifications = async () => {
  const res = await axios.get("/notifications");
  return res.data;
};