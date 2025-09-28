import React from "react";
import { Navigate, useLocation } from "react-router-dom";

function parseToken(token) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload;
  } catch (e) {
    return null;
  }
}

const AdminRoute = ({ children }) => {
  const location = useLocation();
  let token = null;
  try { token = localStorage.getItem("token"); } catch {}
  const payload = token ? parseToken(token) : null;
  const isValid = !!payload && (!payload.exp || payload.exp > Math.floor(Date.now() / 1000));
  const isAdmin = isValid && payload?.role === "admin";

  if (!isAdmin) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
};

export default AdminRoute;
