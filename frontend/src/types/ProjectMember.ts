export interface ProjectMember {
  id: number;

  user: {
    id: number;

    fullName: string;

    email: string;
  };

  project: {
    id: number;

    name: string;
  };

  role: string;
}
