import React from "react";
import Navbar from "./Navbar";

const videos = [
  {
    title: 'Kerala MVD | Road Safety Awareness',
    url: 'https://youtu.be/Px8TccZmhIA?si=bOA8DRtPwDtVYY3X',
    desc: 'General best practices for safer roads.'
  },
  {
    title: 'Helmet & Seatbelt Save Lives',
    url: 'https://youtu.be/pYuqLZxcz3A?si=hmY09JWyy46StCC1',
    desc: 'Why basic protection matters.'
  },
  {
    title: 'Don’t Drink and Drive',
    url: 'https://www.youtube.com/watch?v=WcH4qTD1wSY',
    desc: 'Consequences and prevention tips.'
  },
  {
    title: 'Speeding Kills: Slow Down',
    url: 'https://youtu.be/4j0xfYN35dI?si=47aiRRwyGf0omH5p',
    desc: 'Impact of overspeeding and reaction time.'
  },
  {
    title: 'Pedestrian Safety Basics',
    url: 'https://youtu.be/iNpYCmFYuFA?si=onwpjMm9S3435IHi',
    desc: 'Crosswalks, visibility, and right-of-way.'
  },
  {
    title: 'Lane Discipline & Indicators',
    url: 'https://www.youtube.com/watch?v=J4wGx4C5o3M',
    desc: 'Signaling and merging responsibly.'
  }
];

const AwarenessVideos = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Page Hero */}
        <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white">Road Safety Awareness Videos</h1>
            <p className="text-amber-100 text-sm mt-1">Curated videos on safe driving and traffic etiquette</p>
          </div>
        </div>

        <section className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((v, i) => (
              <a
                key={i}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block rounded-2xl bg-white p-5 shadow hover:shadow-xl border border-gray-100 transition overflow-hidden"
                title={v.title}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition" />
                <div className="flex items-start gap-4 relative">
                  <div className="w-12 h-12 flex items-center justify-center bg-red-50 text-red-600 rounded-md font-bold shadow-inner">
                    ▶
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{v.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{v.desc}</p>
                    <span className="inline-flex items-center text-xs text-red-600 mt-2 font-medium">YouTube →</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default AwarenessVideos;
