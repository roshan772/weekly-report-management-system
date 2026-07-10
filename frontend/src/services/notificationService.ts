import api from "../api/axios";

export const getNotifications = async () => {
  const response = await api.get("/notifications");

  return response.data;
};

export const getUnreadCount = async () => {
  const response = await api.get("/notifications/unread-count");

  return response.data;
};

export const markAsRead = async (id: number) => {
  await api.patch(`/notifications/${id}/read`);
};
