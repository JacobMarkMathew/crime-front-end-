import React from "react";
import Navbar from "./Navbar";
import { Shield, CheckCircle2 } from "lucide-react";

const rules = [
  {
    title: "Always wear seatbelts and helmets",
    desc: "Drivers and passengers must wear seatbelts. Two-wheeler riders and pillion riders must wear BIS-certified helmets."
  },
  {
    title: "Follow speed limits",
    desc: "Adhere to posted limits and the Kerala government speed table. Adjust speed for weather, traffic, and road conditions."
  },
  {
    title: "No drunk/drugged driving",
    desc: "Never drive under the influence. Arrange a designated driver or use public transport/cabs."
  },
  {
    title: "Respect traffic signals and signs",
    desc: "Stop on red, follow lane markings, obey stop and yield signs, and give way to emergency vehicles."
  },
  {
    title: "Lane discipline and indicators",
    desc: "Keep to your lane, avoid sudden lane changes, and indicate well in advance when turning or overtaking."
  },
  {
    title: "Safe overtaking",
    desc: "Overtake only from the right where permitted, with clear visibility and safe gap. Never overtake at bends or junctions."
  },
  {
    title: "Maintain safe distance",
    desc: "Use the 2–3 second rule (more in rain/fog). Avoid tailgating to allow for reaction time."
  },
  {
    title: "No mobile phone while driving",
    desc: "Using a handheld device while driving distracts and is punishable. Use hands-free only when necessary."
  },
  {
    title: "Pedestrian and school zones",
    desc: "Slow down near schools and crossings. Stop to allow pedestrians to cross at designated areas."
  },
  {
    title: "Vehicle fitness and documents",
    desc: "Ensure valid insurance, PUC, registration, and licence. Keep lights, brakes, tyres in good condition."
  }
];

const RoadSafetyRules = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Page Hero */}
        <div className="bg-gradient-to-r from-indigo-700 via-blue-700 to-blue-800">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-3">
              <Shield className="w-7 h-7" /> Road Safety Rules
            </h1>
            <p className="text-blue-100 text-sm mt-1">Basic do's and don'ts for safer roads in Kerala</p>
          </div>
        </div>

        <section className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rules.map((r, i) => (
              <div
                key={i}
                className="relative rounded-2xl bg-white p-6 shadow hover:shadow-xl border border-gray-100 transition overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-indigo-600/5 opacity-0 hover:opacity-100 transition" />
                <div className="relative flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shadow">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{r.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{r.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default RoadSafetyRules;
