import api from "../api/axios";

export const getPendingReports = async () => {
  const response = await api.get("/manager/reports/pending");

  return response.data;
};

export const approveReport = async (id: number) => {
  const response = await api.patch(`/manager/reports/${id}/approve`);

  return response.data;
};

export const rejectReport = async (id: number) => {
  const response = await api.patch(`/manager/reports/${id}/reject`);

  return response.data;
};
