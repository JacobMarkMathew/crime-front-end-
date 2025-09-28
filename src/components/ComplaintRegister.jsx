import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { MapContainer, TileLayer, useMapEvents, CircleMarker } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const ComplaintRegister = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    datetime: "",
    category: "other",
  });
  const [coords, setCoords] = useState({ lat: "", lng: "" });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const geoTimer = useRef(null);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    // Debounce geocoding when updating location text
    if (id === "location") {
      if (geoTimer.current) clearTimeout(geoTimer.current);
      if (value && value.length > 3) {
        geoTimer.current = setTimeout(() => {
          geocodeAddress(value);
        }, 700);
      }
    }
  };

  const handleFileChange = (e) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
  };

  const geocodeAddress = async (text) => {
    try {
      if (!text || text.trim().length < 3) return;
      setError("");
      // Bias to Kerala for better accuracy
      const q = encodeURIComponent(text + ", Kerala, India");
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${q}&limit=1&addressdetails=0`;
      const res = await fetch(url, {
        headers: {
          'Accept': 'application/json',
          // Add a descriptive UA per Nominatim usage policy
          'User-Agent': 'kerala-crime-portal/1.0 (educational)'
        }
      });
      if (!res.ok) throw new Error(`Geocoding failed (${res.status})`);
      const arr = await res.json();
      if (Array.isArray(arr) && arr.length > 0) {
        const { lat, lon } = arr[0];
        setCoords({ lat: String(lat), lng: String(lon) });
      } else {
        setError("No coordinates found for this address");
      }
    } catch (e2) {
      setError(e2.message || "Failed to geocode location");
    }
  };

  const centerKerala = [10.352, 76.512];

  const MapClicker = ({ onPick }) => {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        onPick({ lat: String(lat), lng: String(lng) });
      }
    });
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const { title, description, location, datetime, category } = form;
    if (!title || !description || !location || !datetime) {
      setError("All fields are required");
      return;
    }

    try {
      setSubmitting(true);
      const data = new FormData();
      data.append("title", title);
      data.append("description", description);
      data.append("location", location);
      data.append("datetime", datetime);
      data.append("category", category || "other");
      if (file) data.append("photo", file);
      if (coords.lat && coords.lng) {
        data.append("lat", coords.lat);
        data.append("lng", coords.lng);
      }

      const res = await axios.post("http://localhost:3030/api/crimes", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          ...(localStorage.getItem("token")
            ? { Authorization: `Bearer ${localStorage.getItem("token")}` }
            : {}),
        },
      });

      if (res.status === 200 || res.status === 201) {
        setSuccess(res.data?.message || "Crime registered successfully");
        // Clear form
        setForm({ title: "", description: "", location: "", datetime: "", category: "other" });
        setCoords({ lat: "", lng: "" });
        setFile(null);
        // Refresh page after a short delay so user sees the success message
        setTimeout(() => {
          window.location.reload();
        }, 1000);
        return;
      }
      setError(res.data?.message || "Failed to submit crime");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit crime");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow p-6 md:p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Register a Complaint
        </h2>

        {error && (
          <div className="mb-4 rounded border border-red-300 bg-red-50 text-red-700 p-3">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 rounded border border-green-300 bg-green-50 text-green-700 p-3">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Crime Title
            </label>
            <input
              id="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g., Theft, Assault"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Crime Description
            </label>
            <textarea
              id="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              placeholder="Describe what happened..."
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              id="category"
              value={form.category}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
              <option value="accident">Accident</option>
              <option value="theft">Theft</option>
              <option value="drunk_driving">Drunk driving</option>
              <option value="traffic_violation">Traffic violation</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700">
              Location
            </label>
            <input
              id="location"
              type="text"
              value={form.location}
              onChange={handleChange}
              placeholder="Enter location or address"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                className="inline-flex justify-center rounded-md bg-white border border-gray-300 text-gray-700 px-3 py-1.5 text-sm hover:bg-gray-50"
                onClick={() => geocodeAddress(form.location)}
              >
                Get coordinates
              </button>
            </div>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs text-gray-600">Latitude</label>
                <input
                  type="number"
                  step="any"
                  value={coords.lat}
                  onChange={(e) => setCoords((p) => ({ ...p, lat: e.target.value }))}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  placeholder="e.g., 10.015"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600">Longitude</label>
                <input
                  type="number"
                  step="any"
                  value={coords.lng}
                  onChange={(e) => setCoords((p) => ({ ...p, lng: e.target.value }))}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  placeholder="e.g., 76.27"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  className="w-full inline-flex justify-center items-center rounded-md bg-gray-100 px-4 py-2 text-gray-800 font-medium border hover:bg-gray-200"
                  onClick={() => {
                    if (!navigator.geolocation) {
                      setError("Geolocation is not supported by this browser.");
                      return;
                    }
                    navigator.geolocation.getCurrentPosition(
                      (pos) => {
                        setCoords({ lat: pos.coords.latitude.toString(), lng: pos.coords.longitude.toString() });
                      },
                      (err) => setError(err.message || "Unable to retrieve location"),
                      { enableHighAccuracy: true, timeout: 10000 }
                    );
                  }}
                >
                  Use my location
                </button>
              </div>
            </div>
            <div className="mt-4">
              <div className="text-xs text-gray-600 mb-1">Pick on map (click to set coordinates)</div>
              <div style={{ height: 260 }} className="rounded border overflow-hidden">
                <MapContainer
                  center={(coords.lat && coords.lng) ? [Number(coords.lat), Number(coords.lng)] : centerKerala}
                  zoom={(coords.lat && coords.lng) ? 13 : 8}
                  style={{ height: "100%", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                  />
                  {coords.lat && coords.lng && (
                    <CircleMarker center={[Number(coords.lat), Number(coords.lng)]} radius={8} pathOptions={{ color: '#2563eb', fillColor: '#2563eb', fillOpacity: 0.6 }} />
                  )}
                  <MapClicker onPick={setCoords} />
                </MapContainer>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="datetime" className="block text-sm font-medium text-gray-700">
              Date & Time of Crime
            </label>
            <input
              id="datetime"
              type="datetime-local"
              value={form.datetime}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="photo" className="block text-sm font-medium text-gray-700">
              Upload Photo/Evidence (optional)
            </label>
            <input
              id="photo"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="mt-1 block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
            {file && (
              <p className="text-xs text-gray-500 mt-1">Selected: {file.name}</p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex justify-center items-center rounded-md bg-indigo-600 px-4 py-2 text-white font-medium shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Complaint"}
            </button>
          </div>
        </form>
        </div>
      </div>
    </>
  );
};

export default ComplaintRegister;
