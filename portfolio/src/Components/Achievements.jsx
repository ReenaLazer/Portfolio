const achievements = [
  {
    year: "2026",
    title: "2nd Place - 24 Hour Hackathon",
    org: "Jai Sriram College of Engineering",
  },
  {
    year: "2025",
    title: "Reached Round 3 - Vishwakarma Awards",
    org: "IIT Hyderabad",
  },
  {
    year: "2025",
    title: "NPTEL Java Programming - Elite + Silver",
    org: "NPTEL",
  },
  {
    year: "2025",
    title: "NPTEL Certification in C Programming",
    org: "NPTEL",
  },
  {
    year: "2025",
    title: "Workshop - Data Science & Analytics",
    org: "IIT Madras",
  },
  {
    year: "2025",
    title: "TNWISE Hackathon",
    org: "Rajalakshmi Engineering College",
  },
  {
    year: "2025",
    title: "Air Quality Visualizer Presentation",
    org: "CMR College of Engineering",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="px-6 md:px-8 py-20 md:py-32">
      <div className="section-line"></div>

      <h1 className="editorial-title">ACHIEVEMENTS</h1>

      <p className="text-base md:text-xl mt-4 md:mt-6 mb-10 md:mb-16">
        & PARTICIPATIONS
      </p>

      <div>
        {achievements.map((item, index) => (
          <div
            key={index}
            className="border-b border-black py-6 md:py-10 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="text-gray-500 font-medium">[{item.year}]</div>

            <div>
              <h3 className="text-xl md:text-3xl font-semibold leading-tight">
                {item.title}
              </h3>

              <p className="mt-2 md:mt-3 text-sm md:text-base text-gray-600">
                {item.org}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
