import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";

import Register from "./pages/auth/Register";

import Dashboard from "./pages/member/Dashboard";

import MyProjects from "./pages/member/MyProjects";

import CreateReport from "./pages/member/CreateReport";

import MyReports from "./pages/member/MyReports";

import ManagerDashboard from "./pages/manager/ManagerDashboard";

import Projects from "./pages/manager/Projects";

import CreateProject from "./pages/manager/CreateProject";

import Notifications from "./pages/notification/Notifications";

import ProtectedRoute from "./routes/ProtectedRoute";

import AssignMembers from "./pages/manager/AssignMembers";

import ReviewReports from "./pages/manager/ReviewReports";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/projects"
        element={
          <ProtectedRoute>
            <MyProjects />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <MyReports />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports/new"
        element={
          <ProtectedRoute>
            <CreateReport />
          </ProtectedRoute>
        }
      />

      <Route
        path="/manager"
        element={
          <ProtectedRoute role="ROLE_MANAGER">
            <ManagerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/manager/projects"
        element={
          <ProtectedRoute role="ROLE_MANAGER">
            <Projects />
          </ProtectedRoute>
        }
      />

      <Route
        path="/manager/projects/create"
        element={
          <ProtectedRoute role="ROLE_MANAGER">
            <CreateProject />
          </ProtectedRoute>
        }
      />

      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <Notifications />
          </ProtectedRoute>
        }
      />
      <Route
        path="/manager/projects/:id/members"
        element={
          <ProtectedRoute role="ROLE_MANAGER">
            <AssignMembers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/manager/reports/review"
        element={
          <ProtectedRoute role="ROLE_MANAGER">
            <ReviewReports />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
