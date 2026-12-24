import { useEffect } from "react";
import { Icon } from "@iconify/react";

// * Modal reutilizable que renderiza los detalles de cualquier proyecto desde projects.json
const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  if (!project) {
    return null;
  }

  const hasLiveUrl = project.live_url && project.live_url !== "#";
  const hasRepoUrl = project.repo_url && project.repo_url !== "#";

  return (
    <div
      className="fixed inset-0 z-30 px-4 bg-zinc-950 bg-opacity-50 flex items-center justify-center transition-opacity"
      onClick={onClose}
    >
      <div
        className="min-w-[340px] max-w-3xl w-full max-h-[85vh] overflow-y-auto bg-zinc-900 border border-zinc-700 rounded-2xl p-6 shadow-lg relative opacity-100 transform scale-100 transition-all duration-300 space-y-4"
        onClick={(e) => {
          e.stopPropagation();
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          className="bg-neutral-800 hover:bg-neutral-700 text-gray-400 hover:text-gray-200 p-[7px] rounded-lg absolute top-3.5 right-3.5"
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          <Icon icon="ic:round-close" className="text-lg" />
        </button>

        <h3 id="project-modal-title" className="text-xl sm:text-2xl font-bold pr-10">
          {project.title}
        </h3>

        {project.description && (
          <p className="text-sm sm:text-base font-light text-gray-300 leading-relaxed">
            {project.description}
          </p>
        )}

        {project.goal && (
          <div>
            <h4 className="text-sm sm:text-base font-semibold text-sky-400 mb-1">
              Objetivo
            </h4>
            <p className="text-sm sm:text-base font-light text-gray-300 leading-relaxed">
              {project.goal}
            </p>
          </div>
        )}

        {project.results && (
          <div>
            <h4 className="text-sm sm:text-base font-semibold text-sky-400 mb-1">
              Resultados
            </h4>
            <p className="text-sm sm:text-base font-light text-gray-300 leading-relaxed">
              {project.results}
            </p>
          </div>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-medium bg-zinc-800 border border-zinc-700 text-sky-400 rounded-lg"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {(hasLiveUrl || hasRepoUrl) && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {hasLiveUrl && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-sky-500 hover:bg-sky-600 text-white rounded-xl transition-colors"
              >
                <Icon icon="ph:globe" className="text-base" />
                <span>Ver demo</span>
              </a>
            )}
            {hasRepoUrl && (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-gray-200 rounded-xl transition-colors"
              >
                <Icon icon="mdi:github" className="text-base" />
                <span>Repositorio</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectModal;
