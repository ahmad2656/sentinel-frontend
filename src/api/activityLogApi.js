import axiosInstance from "./axiosInstance";

export const getRecentActivities = async (params) => {
  const response = await axiosInstance.get("/activity-log", { params });
  return response.data;
};

export const getActivitiesByEntity = async (entityId) => {
  const response = await axiosInstance.get(`/activity-log/entity/${entityId}`);
  return response.data;
};