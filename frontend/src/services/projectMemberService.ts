import api from "../api/axios";

export const getUsers = async () => {
  const response = await api.get("/users");

  return response.data;
};

export const getProjectMembers = async (projectId: number) => {
  const response = await api.get(`/projects/${projectId}/members`);

  return response.data;
};

export const assignMember = async (data: any) => {
  const response = await api.post(
    "/projects/members",

    data,
  );

  return response.data;
};

export const removeMember = async (id: number) => {
  await api.delete(`/projects/members/${id}`);
};
