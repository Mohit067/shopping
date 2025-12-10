import axiosInstance from "./axiosInstance";

export const registerUser = (data) => {
  return axiosInstance.post("/auth/register", data);
};

export const loginUser = (data) => {
  return axiosInstance.post("/auth/login", data);
};

export const getMe = () => {
  return axiosInstance.get("/auth/me");
};

export const logoutUser = () => {
  return axiosInstance.post("/auth/logout");
};
