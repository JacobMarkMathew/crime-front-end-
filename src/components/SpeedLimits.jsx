import React, { useMemo, useState } from "react";
import Navbar from "./Navbar";

const SpeedLimits = () => {
  const [vehQuery, setVehQuery] = useState("");
  const [roadType, setRoadType] = useState(""); // '' means all

  const speedData = useMemo(
    () => [
      // Class 1
      { cls: 1, vehicle: "Motor Cycle", nearSchool: 30, ghat: 45, corp: 50, nh: 60, sh: 50, fourLane: 70, other: 50 },
      { cls: 1, vehicle: "Motor Car", nearSchool: 30, ghat: 45, corp: 50, nh: 85, sh: 80, fourLane: 90, other: 70 },
      { cls: 1, vehicle: "Autorickshaw", nearSchool: 30, ghat: 35, corp: 30, nh: 50, sh: 50, fourLane: 50, other: 40 },
      { cls: 1, vehicle: "Light motor vehicles other than a transport vehicle", nearSchool: 30, ghat: 45, corp: 50, nh: 85, sh: 80, fourLane: 90, other: 60 },
      { cls: 1, vehicle: "Light motor vehicle and a transport vehicle", nearSchool: 30, ghat: 45, corp: 50, nh: 65, sh: 65, fourLane: 70, other: 60 },
      { cls: 1, vehicle: "Medium or Heavy Passenger Motor vehicle", nearSchool: 30, ghat: 40, corp: 40, nh: 65, sh: 65, fourLane: 70, other: 60 },
      { cls: 1, vehicle: "Medium or Heavy goods vehicle", nearSchool: 30, ghat: 40, corp: 40, nh: 65, sh: 65, fourLane: 65, other: 60 },
      // Class 2
      { cls: 2, vehicle: "Heavy goods Vehicle", nearSchool: 30, ghat: 30, corp: 40, nh: 60, sh: 60, fourLane: 65, other: 40 },
      { cls: 2, vehicle: "Heavy passenger Vehicle", nearSchool: 30, ghat: 30, corp: 40, nh: 60, sh: 60, fourLane: 65, other: 40 },
      // Class 3
      { cls: 3, vehicle: "LMV with 2-wheeled trailer ≤ 800 kg GVW", nearSchool: 25, ghat: 30, corp: 40, nh: 60, sh: 60, fourLane: 60, other: 60 },
      { cls: 3, vehicle: "LMV with 2-wheeled trailer > 800 kg GVW", nearSchool: 25, ghat: 30, corp: 40, nh: 50, sh: 50, fourLane: 50, other: 60 },
      { cls: 3, vehicle: "Medium Goods Vehicle", nearSchool: 25, ghat: 30, corp: 40, nh: 65, sh: 65, fourLane: 65, other: 50 },
      { cls: 3, vehicle: "Medium Passenger Vehicle", nearSchool: 25, ghat: 30, corp: 40, nh: 65, sh: 65, fourLane: 65, other: 50 },
      { cls: 3, vehicle: "Heavy Goods Vehicle", nearSchool: 25, ghat: 30, corp: 40, nh: 50, sh: 65, fourLane: 65, other: 50 },
      { cls: 3, vehicle: "Heavy passenger Vehicle", nearSchool: 25, ghat: 30, corp: 40, nh: 65, sh: 65, fourLane: 65, other: 50 },
      { cls: 3, vehicle: "Heavy Goods Vehicle used by Fire Brigade", nearSchool: 25, ghat: 30, corp: 40, nh: 65, sh: 65, fourLane: 65, other: 50 },
      { cls: 3, vehicle: "Heavy Passenger Vehicle used by Fire Brigade", nearSchool: 25, ghat: 30, corp: 40, nh: 65, sh: 65, fourLane: 65, other: 50 },
      // Class 4
      { cls: 4, vehicle: "Any other class of vehicle not covered by entries 1, 2, 3", nearSchool: 25, ghat: 30, corp: 30, nh: 30, sh: 30, fourLane: 30, other: 30 },
    ], []);

  const headers = [
    { key: "nearSchool", label: "Near School" },
    { key: "ghat", label: "In Ghat Roads" },
    { key: "corp", label: "Within Corporation / Municipality" },
    { key: "nh", label: "National Highway" },
    { key: "sh", label: "State Highway" },
    { key: "fourLane", label: "Four Lane Road" },
    { key: "other", label: "All other Places" },
  ];

  const displayedHeaders = useMemo(() => {
    if (!roadType) return headers;
    return headers.filter((h) => h.key === roadType);
  }, [roadType]);

  const filteredRows = useMemo(() => {
    const q = vehQuery.trim().toLowerCase();
    let rows = speedData;
    if (q) rows = rows.filter((r) => r.vehicle.toLowerCase().includes(q));
    return rows;
  }, [vehQuery, speedData]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Page Hero */}
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white">Speed Limits in Kerala</h1>
            <p className="text-blue-100 text-sm mt-1">Kerala Govt. order No. 20/2014/TRAN dated 28/02/2014</p>
          </div>
        </div>

        <section className="max-w-7xl mx-auto px-4 py-6">
          {/* Controls */}
          <div className="bg-white/90 backdrop-blur rounded-xl shadow p-4 mb-4 border border-gray-100">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-700">Search vehicle</label>
                <input
                  id="vehQuery"
                  placeholder="e.g., Motor Car, Autorickshaw"
                  className="border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  value={vehQuery}
                  onChange={(e) => setVehQuery(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-700">Road type</label>
                <select
                  className="border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  value={roadType}
                  onChange={(e) => setRoadType(e.target.value)}
                >
                  <option value="">All</option>
                  <option value="nearSchool">Near School</option>
                  <option value="ghat">In Ghat Roads</option>
                  <option value="corp">Within Corporation / Municipality</option>
                  <option value="nh">National Highway</option>
                  <option value="sh">State Highway</option>
                  <option value="fourLane">Four Lane Road</option>
                  <option value="other">All other Places</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="rounded-2xl bg-white shadow border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 sticky top-0 z-10">
                  <tr className="text-gray-700">
                    <th className="px-4 py-3 text-left font-semibold">Class</th>
                    <th className="px-4 py-3 text-left font-semibold">Vehicles</th>
                    {displayedHeaders.map((h) => (
                      <th key={h.key} className="px-4 py-3 text-left font-semibold">{h.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-gray-800 divide-y divide-gray-100">
                  {filteredRows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 ? 'bg-gray-50/50' : ''}>
                      <td className="px-4 py-3 font-medium text-gray-700">{row.cls}</td>
                      <td className="px-4 py-3">{row.vehicle}</td>
                      {displayedHeaders.map((h) => (
                        <td key={h.key} className="px-4 py-3">{row[h.key]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default SpeedLimits;
