import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

import { useAuth } from "../context/AuthContext";

interface Props {
  children: ReactNode;

  role?: string;
}

export default function ProtectedRoute({
  children,

  role,
}: Props) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (role) {
    const userRole = user.role.startsWith("ROLE_")
      ? user.role
      : `ROLE_${user.role}`;

    if (userRole !== role) {
      return <Navigate to="/dashboard" />;
    }
  }

  return children;
}
