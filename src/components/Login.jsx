import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "./Navbar";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Basic token validity check (parsing exp claim if present)
  const isTokenValid = (token) => {
    if (!token || typeof token !== "string") return false;
    try {
      const parts = token.split(".");
      if (parts.length !== 3) return false;
      const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
      if (!payload || !payload.exp) return true; // consider valid when no exp for this app
      const nowInSeconds = Math.floor(Date.now() / 1000);
      return payload.exp > nowInSeconds;
    } catch (e) {
      return false;
    }
  };

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      if (isTokenValid(token)) {
        const userStr = localStorage.getItem("user");
        let role = null;
        try { role = userStr ? JSON.parse(userStr)?.role : null; } catch {}
        navigate(role === 'admin' ? "/admin" : "/home", { replace: true });
      }
    } catch {}
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:3030/login", { email, password });
      const { token, user } = res.data || {};
      if (token) {
        try {
          localStorage.setItem("token", token);
          localStorage.setItem("user", JSON.stringify(user));
          localStorage.setItem("auth", "true");
        } catch (_) {}
        navigate(user?.role === 'admin' ? "/admin" : "/home");
      } else {
        setError(res.data?.message || "Login failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow p-6 md:p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Login</h2>

          {error && (
            <div className="mb-4 rounded border border-red-300 bg-red-50 text-red-700 p-3">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex justify-center items-center rounded-md bg-indigo-600 px-4 py-2 text-white font-medium shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-gray-600">
            New here?{' '}
            <Link to="/signup" className="text-indigo-600 font-medium">Create an account</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
