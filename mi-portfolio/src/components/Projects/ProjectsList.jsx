export default function ProjectList({ projects = [] , selectedId, onSelect }) {
    return (
        <section className="space-y-4 p-4 mx-2">
        {projects.map((project) => (
            <p
            key={project.id}
            onClick={() => onSelect(project.id)}
            className={[
                "font-body cursor-pointer text-2xl font-medium transition-all duration-300 ease-out hover:translate-x-1",
                project.id === selectedId
                ? "text-white"
                : "text-zinc-400 hover:text-white",
            ].join(" ")}
            >
            {project.title}
            </p>
        ))}
        </section>
    );
}
