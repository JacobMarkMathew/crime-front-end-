import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

// Status mapping aligned with backend (default: "Pending")
const STATUS_STEPS = ["pending", "under_review", "in_progress", "resolved"];

const statusToProgress = (status) => {
  const idx = STATUS_STEPS.indexOf(String(status || "").toLowerCase());
  if (idx === -1) return 10; // unknown -> minimal progress
  return Math.round(((idx + 1) / STATUS_STEPS.length) * 100);
};

const humanize = (s) =>
  String(s || "")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());

const ComplaintStatus = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3030/api/crimes", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const list = Array.isArray(res.data) ? res.data : res.data?.crimes || [];
      setItems(list);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const empty = useMemo(() => !loading && !error && items.length === 0, [loading, error, items]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-800">Your Complaints</h1>
          <div className="flex gap-2">
            <Link
              to="/complaint"
              className="inline-flex items-center justify-center rounded-md bg-indigo-600 text-white font-medium px-4 py-2 shadow hover:bg-indigo-700"
            >
              File New Complaint
            </Link>
            <button
              onClick={fetchComplaints}
              className="inline-flex items-center justify-center rounded-md bg-white border border-gray-300 text-gray-700 px-4 py-2 hover:bg-gray-50"
            >
              Refresh
            </button>
          </div>
        </div>

        {loading && (
          <div className="rounded-lg bg-white shadow p-6">Loading your complaints...</div>
        )}

        {error && (
          <div className="rounded-lg border border-red-300 bg-red-50 text-red-700 p-4 mb-4">{error}</div>
        )}

        {empty && (
          <div className="rounded-lg bg-white shadow p-6 text-gray-600">
            You haven't reported any complaints yet. Start by
            <Link to="/complaint" className="text-indigo-600 font-medium ml-1">filing a new complaint</Link>.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((c) => {
            const progress = statusToProgress(c.status);
            const photoSrc = c.photo
              ? (c.photo.startsWith("http") ? c.photo : `http://localhost:3030${c.photo}`)
              : null;
            return (
              <div key={c._id || c.id} className="rounded-xl bg-white shadow p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{c.title || "Untitled"}</h3>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {c.location || "Unknown location"}
                    </p>
                  </div>
                  <span
                    className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium"
                    style={{ backgroundColor: "#EEF2FF", color: "#3730A3" }}
                  >
                    {humanize((c.status || "Pending").toString())}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mt-3 line-clamp-3">
                  {c.description || "No description provided."}
                </p>

                <div className="mt-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 text-xs text-gray-500">
                  Reported: {c.datetime ? new Date(c.datetime).toLocaleString() : "N/A"}
                </div>

                {photoSrc && (
                  <div className="mt-3">
                    <img
                      src={photoSrc}
                      alt="evidence"
                      className="rounded-md border object-cover max-h-40 w-full"
                    />
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>
      </div>
    </>
  );
};

export default ComplaintStatus;
