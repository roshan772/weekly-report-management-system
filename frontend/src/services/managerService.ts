import api from "../api/axios";

export const getManagerReports = async (params?: any) => {
  const response = await api.get("/manager/reports", {
    params,
  });

  return response.data;
};

export const getManagerDashboard = async () => {
  const response = await api.get("/manager/dashboard/summary");

  return response.data;
};
export const getTaskTrend = async () => {
  const response = await api.get("/manager/analytics/task-trend");

  return response.data;
};

export const getMemberSubmission = async () => {
  const response = await api.get("/manager/analytics/member-status");

  return response.data;
};

export const getProjectWorkload = async () => {
  const response = await api.get("/manager/analytics/projects");

  return response.data;
};

export const getActivityFeed = async () => {
  const response = await api.get("/manager/analytics/activity");

  return response.data;
};