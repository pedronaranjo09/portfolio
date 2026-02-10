// src/components/AISection.jsx

import React, { useState } from "react";
import aiProjects from "../data/aiProjects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

const AISection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="ai" className="py-16 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <h2 className="text-4xl font-bold mb-4">Artificial Intelligence</h2>
        <p className="text-gray-400 mb-12 max-w-2xl">
          Proyectos enfocados en Machine Learning, NLP y Computer Vision aplicados
          a automatización, análisis de datos y sistemas inteligentes.
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aiProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};

export default AISection;
