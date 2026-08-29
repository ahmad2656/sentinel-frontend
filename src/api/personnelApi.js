import axiosInstance from "./axiosInstance";

export const getAllPersonnel = async (params) => {
  const response = await axiosInstance.get("/personnel", { params });
  return response.data;
};

export const getPersonnelById = async (id) => {
  const response = await axiosInstance.get(`/personnel/${id}`);
  return response.data;
};

export const createPersonnel = async (payload) => {
  const response = await axiosInstance.post("/personnel", payload);
  return response.data;
};

export const updatePersonnel = async (id, payload) => {
  const response = await axiosInstance.put(`/personnel/${id}`, payload);
  return response.data;
};

export const deletePersonnel = async (id) => {
  const response = await axiosInstance.delete(`/personnel/${id}`);
  return response.data;
};

export const getCategoryDistribution = async () => {
  const response = await axiosInstance.get("/personnel/distribution");
  return response.data;
};