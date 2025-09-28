import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, FileText, MapPin, Lightbulb } from "lucide-react"
import Navbar from './Navbar'

const Home = () => {
  
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white relative">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-28">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4">
                <img src="/logo512.png" alt="Justice Connect" className="w-16 h-16 rounded-md shadow-md ring-1 ring-white/20 bg-white/10 object-contain" />
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                  Justice Connect <br /> Crime & Safety Portal
                </h1>
              </div>
              <p className="mt-6 text-blue-100 text-lg">
                Report traffic violations, unsafe driving, or criminal activity. 
                Together we can make Kerala’s roads safer and smarter.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/complaint"
                  className="inline-flex items-center justify-center rounded-xl bg-amber-400 text-blue-900 font-semibold px-6 py-3 shadow hover:bg-amber-300 transition"
                >
                  Report a Crime
                </Link>
                <Link
                  to="/status"
                  className="inline-flex items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm text-white border border-white/40 font-medium px-6 py-3 hover:bg-white/20 transition"
                >
                  View Status
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center rounded-xl bg-blue-600/40 text-white border border-white/20 px-6 py-3 hover:bg-blue-600/60 transition"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-gray-800 text-center">What You Can Do</h2>
          <p className="text-center text-gray-600 mt-2">
            Empowering citizens to ensure safer roads and communities
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <FileText className="w-8 h-8 text-blue-700" />, title: "Report Incidents", desc: "Submit details, attach photos, and help authorities respond faster." },
              { icon: <Shield className="w-8 h-8 text-blue-700" />, title: "Track Status", desc: "Receive updates as your complaint moves through the process." },
              { icon: <Lightbulb className="w-8 h-8 text-blue-700" />, title: "Safety Tips", desc: "Browse traffic safety guidelines and road safety measures." }
            ].map((feature, i) => (
              <div key={i} className="rounded-2xl bg-white shadow-md hover:shadow-lg transition p-8 text-center">
                <div className="flex justify-center">{feature.icon}</div>
                <h3 className="mt-4 text-xl font-semibold text-gray-800">{feature.title}</h3>
                <p className="mt-2 text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Safety Menu */}
        <section className="max-w-7xl mx-auto px-4 pb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Safety Menu</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/road-safety-rules" className="group relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition border border-gray-100">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition"></div>
              <div className="p-6 relative">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shadow">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">Road Safety Rules</h3>
                </div>
                <p className="text-sm text-gray-600 mt-2">Do’s and don’ts for safe driving in Kerala.</p>
                <span className="mt-4 inline-flex items-center text-blue-700 font-medium">View →</span>
              </div>
            </Link>
            <Link to="/speed-limits" className="group relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition border border-gray-100">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-teal-600/10 opacity-0 group-hover:opacity-100 transition"></div>
              <div className="p-6 relative">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shadow">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">Speed Limits in Kerala</h3>
                </div>
                <p className="text-sm text-gray-600 mt-2">Official speed limits by vehicle and road type.</p>
                <span className="mt-4 inline-flex items-center text-emerald-700 font-medium">View →</span>
              </div>
            </Link>
            <Link to="/awareness-videos" className="group relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition border border-gray-100">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition"></div>
              <div className="p-6 relative">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shadow">
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">Awareness Videos</h3>
                </div>
                <p className="text-sm text-gray-600 mt-2">Curated YouTube videos on road safety.</p>
                <span className="mt-4 inline-flex items-center text-amber-700 font-medium">Watch →</span>
              </div>
            </Link>
          </div>
        </section>

        

        {/* Call to Action */}
        <section className="max-w-7xl mx-auto px-4 pb-20">
          <div className="rounded-3xl bg-gradient-to-r from-blue-800 to-blue-600 text-white p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-lg">
            <div>
              <h3 className="text-3xl font-bold">See something? Say something.</h3>
              <p className="mt-2 text-blue-100">
                It takes just a minute to file a report. Attach photos or location for faster action.
              </p>
            </div>
            <Link
              to="/complaint"
              className="inline-flex items-center justify-center rounded-xl bg-amber-400 text-blue-900 font-semibold px-8 py-4 shadow hover:bg-amber-300 transition"
            >
              File a Complaint
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t bg-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4 py-8 text-center text-sm">
            <p className="font-medium">© {new Date().getFullYear()} Kerala Motor Vehicle Department</p>
            <p className="mt-1 text-blue-200">Together for safer roads</p>
          </div>
        </footer>
      </div>
    </>
  )
}

export default Home
