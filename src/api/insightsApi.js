import axiosInstance from "./axiosInstance";

export const getInsights = async () => {
  const response = await axiosInstance.get("/insights");
  return response.data;
};