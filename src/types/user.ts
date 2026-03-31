export interface User {
  _id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN" | "SUPER_ADMIN";
}

export interface Notification {
  _id: string;
  message: string;
  status: string;
}

export interface Zone {
  _id: string;
  name: string;
  type: string;
}