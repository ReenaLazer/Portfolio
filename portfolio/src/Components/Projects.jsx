import { useState } from "react";

const projects = [
  {
    title: "Air Quality Visualizer & Forecast Application",
    description:
      "Developed a real-time AQI monitoring and forecasting web application using machine learning and APIs.",
    technologies: ["Python", "Machine Learning", "REST API"],
    features: [
      "Real-time AQI monitoring",
      "Pollutant-wise analysis",
      "Future air quality prediction",
    ],
  },
  {
    title: "Beach Sand Grain Size Detection System",
    description:
      "Built an image processing system to analyze beach sand grain size distribution using machine learning techniques.",
    technologies: ["Python", "OpenCV", "ML"],
    features: [
      "Automated grain detection",
      "Environmental monitoring",
      "Image analysis pipeline",
    ],
  },
  {
    title: "Hybrid Explainable YOLOU-Net",
    description:
      "Developed a hybrid deep learning framework for accurate oil spill detection with Explainable AI integration.",
    technologies: ["YOLO", "Deep Learning", "XAI"],
    features: [
      "Oil spill detection",
      "Explainable predictions",
      "Improved reliability",
    ],
  },
  {
    title: "FedResilient",
    description:
      "Designed a resilient federated learning framework to handle non-IID data and client failures.",
    technologies: ["Federated Learning", "Python"],
    features: [
      "Client dropout handling",
      "Poison attack resistance",
      "Healthcare simulations",
    ],
  },
  {
    title: "Multimodal AI Workload Scheduler",
    description:
      "Built a Docker-based AI workload scheduler supporting image, text and audio processing tasks.",
    technologies: ["Docker", "REST API", "Python"],
    features: [
      "Resource-aware scheduling",
      "Multimodal processing",
      "Modular architecture",
    ],
  },
];

export default function Projects() {
  const [openProject, setOpenProject] = useState(null);

  const toggleProject = (index) => {
    setOpenProject(openProject === index ? null : index);
  };

  return (
    <section id="projects" className="px-6 md:px-8 py-20 md:py-32">
      <div className="section-line"></div>

      <h1 className="editorial-title">PROJECTS</h1>

      <div className="mt-10 md:mt-20">
        {projects.map((project, index) => (
          <div key={index} className="border-b border-black">
            <button
              onClick={() => toggleProject(index)}
              className="w-full py-6 md:py-10 text-left grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="text-gray-500">
                [{String(index + 1).padStart(2, "0")}]
              </div>

              <div className="flex justify-between items-start">
                <h3 className="text-xl md:text-3xl font-semibold leading-tight pr-4">
                  {project.title}
                </h3>

                <span className="text-2xl md:text-3xl flex-shrink-0">
                  {openProject === index ? "−" : "+"}
                </span>
              </div>
            </button>

            {openProject === index && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-8 md:pb-10">
                <div></div>

                <div>
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-6">
                    <h4 className="font-semibold mb-3">Technologies</h4>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 border rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="font-semibold mb-3">Key Features</h4>

                    <ul className="space-y-2 text-sm md:text-base">
                      {project.features.map((feature) => (
                        <li key={feature}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
