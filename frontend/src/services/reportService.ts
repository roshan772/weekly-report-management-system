import api from "../api/axios";

export const getMyReports = async () => {
  const response = await api.get("/reports/my");

  return response.data;
};

export const createReport = async (data: any) => {
  const response = await api.post("/reports", data);

  return response.data;
};

export const updateReport = async (id: number, data: any) => {
  const response = await api.put(`/reports/${id}`, data);

  return response.data;
};

export const submitReport = async (id: number) => {
  const response = await api.patch(`/reports/${id}/submit`);

  return response.data;
};

export const deleteReport = async (id: number) => {
  await api.delete(`/reports/${id}`);
};
