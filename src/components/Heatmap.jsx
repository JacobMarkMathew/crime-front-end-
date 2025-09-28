import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet.heat";

// Kerala rough bounding box
const KERALA_BOUNDS = {
  minLat: 8.18,
  maxLat: 12.85,
  minLng: 74.85,
  maxLng: 77.59,
};

const centerKerala = [10.352, 76.512];

function inKerala(lat, lng) {
  return lat >= KERALA_BOUNDS.minLat && lat <= KERALA_BOUNDS.maxLat &&
         lng >= KERALA_BOUNDS.minLng && lng <= KERALA_BOUNDS.maxLng;
}

function HeatLayer({ points }) {
  const map = useMap();
  useEffect(() => {
    const layer = L.heatLayer(points, { radius: 25, blur: 18, maxZoom: 12 });
    layer.addTo(map);
    if (points.length) {
      const latlngs = points.map(([lat, lng]) => [lat, lng]);
      const bounds = L.latLngBounds(latlngs);
      map.fitBounds(bounds, { padding: [30, 30] });
    } else {
      map.setView(centerKerala, 7);
    }
    return () => {
      map.removeLayer(layer);
    };
  }, [map, points]);
  return null;
}

// Optional overlay to show count tooltips on top of heat
function CountMarkers({ data }) {
  const map = useMap();
  useEffect(() => {
    const layer = L.layerGroup();
    data.forEach(({ lat, lng, count, hasUser }) => {
      // Derive color: red if user has reports here OR high density; yellow for low density; else green-ish
      let fillColor = '#86efac'; // green-200 fallback
      if (hasUser || count >= 5) fillColor = '#dc2626'; // red-600
      else if (count > 0 && count < 5) fillColor = '#eab308'; // yellow-500

      const marker = L.circleMarker([lat, lng], {
        radius: Math.min(5 + count, 14),
        color: '#111827',
        weight: 0.6,
        fillColor,
        fillOpacity: 0.65
      }).bindTooltip(`${count} complaints${hasUser ? ' (you reported here)' : ''}`, { permanent: false });
      marker.addTo(layer);
    });
    layer.addTo(map);
    return () => { map.removeLayer(layer); };
  }, [map, data]);
  return null;
}

const Heatmap = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState(""); // empty = all
  const [groupBy, setGroupBy] = useState('coordinates'); // 'coordinates' | 'location'

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");
      const qs = new URLSearchParams();
      if (category) qs.set('category', category);
      if (groupBy) qs.set('groupBy', groupBy);
      // When grouping by coordinates, send coarse precision (~1km)
      if (groupBy === 'coordinates') {
        qs.set('precision', '2');
      }
      const url = `http://localhost:3030/api/complaints/heatmap${qs.toString() ? `?${qs.toString()}` : ''}`;
      const res = await axios.get(url, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setItems(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load heatmap data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const id = setInterval(fetchData, 60000); // auto-refresh every 60s
    return () => clearInterval(id);
  }, [category, groupBy]);

  // map aggregated data to heat points and filter to Kerala (backend already filters, this is safety)
  const { heatPoints, markerData } = useMemo(() => {
    const pts = [];
    const markers = [];
    for (const { lat, lng, count, hasUser } of items) {
      if (typeof lat === 'number' && typeof lng === 'number' && inKerala(lat, lng)) {
        const intensity = Math.min(0.2 + count * 0.15, 1.0);
        pts.push([lat, lng, intensity]);
        markers.push({ lat, lng, count, hasUser: !!hasUser });
      }
    }
    return { heatPoints: pts, markerData: markers };
  }, [items]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold text-gray-800">Kerala Crime Heatmap</h1>
            <div className="flex items-center gap-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border rounded-md px-2 py-1 text-sm bg-white"
                title="Filter by category"
              >
                <option value="">All categories</option>
                <option value="accident">Accident</option>
                <option value="theft">Theft</option>
                <option value="drunk_driving">Drunk driving</option>
                <option value="traffic_violation">Traffic violation</option>
                <option value="other">Other</option>
              </select>
              <select
                value={groupBy}
                onChange={(e) => setGroupBy(e.target.value)}
                className="border rounded-md px-2 py-1 text-sm bg-white"
                title="Group by"
              >
                <option value="location">Group by location</option>
                <option value="coordinates">Group by coordinates</option>
              </select>
              <button onClick={fetchData} className="border rounded-md px-3 py-1 text-sm bg-white hover:bg-gray-50">Refresh</button>
            </div>
          </div>

          {loading && <div className="bg-white shadow rounded p-4">Loading...</div>}
          {error && <div className="bg-red-50 border border-red-300 text-red-700 rounded p-3 mb-3">{error}</div>}

          <div className="rounded shadow overflow-hidden" style={{ height: 520 }}>
            <MapContainer center={centerKerala} zoom={7} style={{ height: "100%", width: "100%" }}>
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
              />
              <HeatLayer points={heatPoints.map(([lat, lng, intensity]) => [lat, lng, intensity])} />
              <CountMarkers data={markerData} />
            </MapContainer>
          </div>

          {heatPoints.length === 0 && !loading && (
            <div className="text-gray-600 mt-3">No points within Kerala yet. Submit complaints with coordinates.</div>
          )}

          <div className="bg-white rounded shadow p-3 mt-3 text-sm text-gray-700">
            Legend: <span className="inline-block w-3 h-3 rounded-sm mr-1" style={{background:'#dc2626'}}></span>Red = Your reports here or 5+ complaints; <span className="inline-block w-3 h-3 rounded-sm mx-1" style={{background:'#eab308'}}></span>Yellow = 1-4 complaints; <span className="inline-block w-3 h-3 rounded-sm mx-1" style={{background:'#86efac'}}></span>Green = none.
          </div>
        </div>
      </div>
    </>
  );
};

export default Heatmap;
