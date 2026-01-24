import ProjectCarousel from "./ProjectsCarousel";

export default function ProjectsDetails({project, onClose}){
    return(
        <article className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-xl">
            {/**Carousel */}
            {project.images?.length > 0 && <ProjectCarousel images={project.images}/>}

            <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h3 className="text-2xl font-semibold">{project.title}</h3>
                        <p className="mt-2 text-sm text-zinc-400">{project.description}</p>
                    </div>

                    <button
                    onClick={onClose}
                    className="rounded-xl border border-zinc-700 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-900">
                        Cerrar
                    </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-4">
                    {project.tags.map((tag) => (
                        <div
                        key={tag.name}
                        className="flex items-center gap-2"
                        >
                        <img
                            src={tag.icon}
                            className="h-6 w-6"
                            title={tag.name}
                        />
                        </div>
                    ))}
                    </div>
            </div>
        </article>
    );
}