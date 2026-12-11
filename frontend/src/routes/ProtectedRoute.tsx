import { Navigate, Outlet } from "react-router";

export function ProtectedRoute() {
  const accessToken = localStorage.getItem("accessToken");

  if (!accessToken) {
    return <Navigate to="/login" replace></Navigate>;
  }

  return <Outlet></Outlet>;
}
