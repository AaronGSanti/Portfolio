import { useMemo, useState } from "react";
import { projects } from "../../data/projects";
import ProjectList from "./ProjectsList";
import ProjectsDetails from "./ProjectsDetails";

export default function ProjectsContainer() {
    const [selectedId, setSelectedId] = useState(null);

    const selectedProject = useMemo(
        () => projects.find((p) => p.id === selectedId ?? null),
        [selectedId],
    );

    return (
        <section className="max-w-screen-2xl grid grid-cols-1 gap-2 py-6 lg:grid-cols-2 lg:gap-10 lg:px-10">
        <div>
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
                Haz click en un proyecto para ver el detalle 
            </div>
            )}
        </div>
        </section>
    );
}
