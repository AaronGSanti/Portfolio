import Header from "../components/Header";
import ProjectsContainer from "../components/Projects/ProjectsContainer";
export default function Projects (){
    return(
        <>
            <Header/>
            <main className="overflow-hidden">
                <ProjectsContainer/>
            </main>
        </>
    )
}