import React from "react";
import { Navigate, useLocation } from "react-router-dom";

// Basic JWT validation: checks presence and expiration (exp claim)
function isTokenValid(token) {
  if (!token || typeof token !== "string") return false;
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
    if (!payload || !payload.exp) return true; // if no exp, consider valid for this demo
    const nowInSeconds = Math.floor(Date.now() / 1000);
    return payload.exp > nowInSeconds;
  } catch (e) {
    return false;
  }
}

const ProtectedRoute = ({ children }) => {
  let token;
  try {
    token = localStorage.getItem("token");
  } catch (e) {
    token = null;
  }
  const location = useLocation();

  if (!isTokenValid(token)) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
};

export default ProtectedRoute;
