import { useMemo, useState } from "react";
import { projects } from "../../data/projects";
import ProjectList from "./ProjectsList";
import ProjectsDetails from "./ProjectsDetails";

function aStyle() {
    return `
        relative font-body font-semibold text-white opacity-70
        transition-all duration-300 hover:opacity-100
        after:absolute after:left-0 after:-bottom-1
        after:h-[2px] after:w-0 after:bg-white
        after:transition-all after:duration-300
        hover:after:w-full
    `;
}

export default function ProjectsContainer() {
    const [selectedId, setSelectedId] = useState(null);

    const selectedProject = useMemo(
        () => projects.find((p) => p.id === selectedId ?? null),
        [selectedId],
    );

    return (
        <section className="w-full mx-auto max-w-screen-2xl grid grid-cols-1 gap-6 py-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-10">
            <div>
                <p className="font-body text-white text-3xl mb-3">Puedes consultar el codigo de mis 
                    <a href="https://github.com/AaronGSanti" className={aStyle()} target="_blank" rel="noopener noreferrer"> proyectos</a></p>
                <ProjectList
                projects={projects}
                selectedId={selectedId}
                onSelect={setSelectedId}
                />
            </div>
            <div className="lg:sticky lg:top-10">
                {selectedProject ? (
                <ProjectsDetails
                    project={selectedProject}
                    onClose={() => setSelectedId(null)}
                />
                ) : (
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-zinc-400">
                    Selecciona un proyecto para ver el detalle 
                </div>
                )}
            </div>
        </section>
    );
}
