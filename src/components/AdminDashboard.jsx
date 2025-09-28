import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const STATUS_OPTIONS = ["Pending", "In Progress", "Resolved"];

const AdminDashboard = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");

  const fetchAll = async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3030/api/crimes", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const list = Array.isArray(res.data) ? res.data : [];
      setItems(list);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const filtered = useMemo(() => {
    if (!filter) return items;
    return items.filter((c) => String(c.status || "").toLowerCase() === filter.toLowerCase());
  }, [items, filter]);

  const onUpdateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(`http://localhost:3030/api/crimes/${id}`, { status }, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      fetchAll();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold text-gray-800">Admin Dashboard</h1>
            <div className="flex items-center gap-2">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border rounded-md px-2 py-1 text-sm"
              >
                <option value="">All</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button onClick={fetchAll} className="border rounded-md px-3 py-1 text-sm bg-white hover:bg-gray-50">Refresh</button>
            </div>
          </div>

          {loading && <div className="bg-white shadow rounded p-4">Loading...</div>}
          {error && <div className="bg-red-50 border border-red-300 text-red-700 rounded p-3 mb-3">{error}</div>}

          <div className="bg-white shadow rounded overflow-auto">
            <table className="min-w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">Title</th>
                  <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">Reported By</th>
                  <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">Location</th>
                  <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">Date</th>
                  <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">Photo</th>
                  <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c._id} className="border-t">
                    <td className="px-4 py-2 text-sm">{c.title}</td>
                    <td className="px-4 py-2 text-sm">{c.user?.name || c.user || "-"}</td>
                    <td className="px-4 py-2 text-sm">{c.location}</td>
                    <td className="px-4 py-2 text-sm">{c.datetime ? new Date(c.datetime).toLocaleString() : "-"}</td>
                    <td className="px-4 py-2 text-sm">{c.status}</td>
                    <td className="px-4 py-2 text-sm">
                      {c.photo ? (
                        <a href={`http://localhost:3030${c.photo}`} target="_blank" rel="noreferrer" className="text-indigo-600">View</a>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="px-4 py-2 text-sm">
                      <select
                        className="border rounded px-2 py-1 text-sm"
                        value={c.status}
                        onChange={(e) => onUpdateStatus(c._id, e.target.value)}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && !loading && (
                  <tr>
                    <td colSpan={7} className="px-4 py-6 text-center text-sm text-gray-600">No complaints found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
