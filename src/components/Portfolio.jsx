import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";

import ProjectModal from "./Projects/ProjectModal";
import projectsData from "../data/projects.json";

// * Mapeo de categorías del JSON a etiquetas visibles en español
const CATEGORY_LABELS = {
  todo: "Todo",
  web: "Web",
  ecommerce: "E-commerce",
  desktop: "Escritorio",
  mobile: "Móvil",
};

const CATEGORIES = ["todo", "web", "ecommerce", "desktop", "mobile"];

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("todo");
  const [isActive, setIsActive] = useState(false);

  const filterProjects = (category) => {
    setActiveFilter(category);
    setIsActive(false);
  };

  const filteredProjects =
    activeFilter === "todo"
      ? projectsData
      : projectsData.filter((project) => project.category === activeFilter);

  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.addEventListener("keydown", handleEscKey);
    return () => {
      document.removeEventListener("keydown", handleEscKey);
    };
  }, []);

  const hasValidImage = (image) =>
    Boolean(image && image !== "/placeholder.svg");

  return (
    <article className="text-gray-200 text-left">
      <header>
        <h2 className="text-gray-100 text-3xl font-bold">Portafolio</h2>
      </header>

      <div className="w-8 h-1 mt-2 mb-3 sm:mt-6 sm:mb-7 sm:w-10 sm:h-1.5 rounded-sm bg-sky-500"></div>

      <section>
        <ul className="hidden md:flex justify-start items-center gap-6 pl-2 mb-8">
          {CATEGORIES.map((category) => (
            <li key={category}>
              <button
                onClick={() => filterProjects(category)}
                className={`text-sm transition-all duration-300 hover:text-gray-400 ${
                  activeFilter === category ? "text-sky-500" : "text-gray-300"
                }`}
              >
                {CATEGORY_LABELS[category]}
              </button>
            </li>
          ))}
        </ul>

        <div className="relative md:hidden mb-8">
          <button
            className={`text-gray-300 flex justify-between items-center w-full px-4 py-3 border-zinc-700 border rounded-2xl text-sm font-light ${
              isActive ? "active" : ""
            }`}
            onClick={() => setIsActive(!isActive)}
          >
            <div>{CATEGORY_LABELS[activeFilter]}</div>
            <div>
              <Icon
                icon="uiw:down"
                className={`text-gray-300 transition-transform duration-300 ${
                  isActive ? "rotate-180" : ""
                }`}
              />
            </div>
          </button>

          <ul
            className={`absolute top-full bg-zinc-900 mt-2 w-full p-2 border border-zinc-700 rounded-2xl z-20 ${
              isActive ? "visible opacity-100" : "invisible opacity-0"
            }`}
          >
            {CATEGORIES.map((category) => (
              <li key={category}>
                <button
                  onClick={() => filterProjects(category)}
                  className={`bg-zinc-900 text-gray-300 text-start text-sm font-light w-full py-2 px-2.5 rounded-lg hover:bg-zinc-700 ${
                    activeFilter === category ? "font-semibold text-sky-500" : ""
                  }`}
                >
                  {CATEGORY_LABELS[category]}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-2.5">
          {filteredProjects.map((project) => (
            <li
              key={project.id}
              className="block animate-scaleUp transition-transform duration-200 ease-in-out"
              data-category={project.category}
            >
              <button
                className="w-full text-left"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative w-full h-44 sm:h-48 overflow-hidden rounded-xl mb-4 bg-zinc-800">
                  <figure className="relative w-full h-full rounded-xl overflow-hidden transition-transform duration-300 transform hover:scale-110">
                    {hasValidImage(project.image) ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-zinc-800 text-zinc-500">
                        <Icon icon="ph:code-bold" className="text-4xl" />
                      </div>
                    )}
                    <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10 opacity-0 transition-opacity duration-300 hover:opacity-100 flex items-center justify-center">
                      <div className="bg-zinc-700 rounded-xl p-4">
                        <Icon icon="ph:eye" className="text-sky-500 text-xl" />
                      </div>
                    </div>
                  </figure>
                </div>
                <h3 className="text-base leading-snug">{project.title}</h3>
                <p className="text-sm font-light text-gray-400">
                  {CATEGORY_LABELS[project.category] || project.category}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <div
        className={`fixed inset-0 flex items-center justify-center z-50 transition-opacity duration-300 ${
          selectedProject ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </article>
  );
};

export default Portfolio;
