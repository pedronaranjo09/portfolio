import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects } from "../data/projects";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-white/10">
      
      <h2 className="text-4xl font-bold mb-4 text-center">
        Proyectos con impacto real
      </h2>

      <p className="text-gray-400 text-center mb-14">
        Casos donde los datos se transformaron en decisiones de negocio.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={() => setSelectedProject(project)}
          />
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
