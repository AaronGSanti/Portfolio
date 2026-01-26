import Header from "../components/Header";

import bootstrap from "../assets/languages/bootstrap.svg";
import css from "../assets/languages/css.svg";
import html from "../assets/languages/html.svg";
import java from "../assets/languages/java.svg";
import javascript from "../assets/languages/javascript.svg";
import laravel from "../assets/languages/laravel.svg";
import php from "../assets/languages/php.svg";
import react from "../assets/languages/react.svg";
import sass from "../assets/languages/sass.svg";
import tailwind from "../assets/languages/tailwind.svg";
import typescript from "../assets/languages/typescript.svg";

import eclipse from "../assets/entornos/eclipse.svg";
import intellij from "../assets/entornos/intellij-idea.svg";
import visual from "../assets/entornos/visual-studio-code.svg";

import figma from "../assets/development/figma.svg";
import git from "../assets/development/git-icon.svg";
import github from "../assets/development/github-icon.svg";
import postman from "../assets/development/postman-icon.svg";

import sql from "../assets/databases/mysql.svg";
import postgre from "../assets/databases/postgresql.svg";

export default function Stacks() {
  return (
    <>
      <Header />

      <main className="mx-auto px-6 pt-24">
        <p className="font-body text-white text-2xl max-w-6xl">
          Desarrollador web con más de 2 años de experiencia, enfocado
          en crear soluciones prácticas, escalables y bien diseñadas.
        </p>

        {/* Languages */}
        <div className="mt-10 flex flex-wrap gap-4">
            <img src={java} alt="Java" className="h-10 opacity-80 hover:opacity-100 transition" title="Java"/>
            <img src={javascript} alt="JavaScript" className="h-10 opacity-80 hover:opacity-100 transition" title="JavaScript"/>
            <img src={typescript} alt="Typescript" className="h-10 opacity-80 hover:opacity-100 transition" title="Typescript"/>
            <img src={laravel} alt="Laravel" className="h-10 opacity-80 hover:opacity-100 transition" title="Laravel"/>
            <img src={php} alt="PHP" className="h-10 opacity-80 hover:opacity-100 transition" title="PHP"/>
            <img src={react} alt="React" className="h-10 opacity-80 hover:opacity-100 transition" title="React"/>
            <img src={sass} alt="Sass" className="h-10 opacity-80 hover:opacity-100 transition" title="SASS"/>
            <img src={bootstrap} alt="Bootstrap" className="h-10 opacity-80 hover:opacity-100 transition" title="Bootstrap"/>
            <img src={css} alt="CSS" className="h-10 opacity-80 hover:opacity-100 transition" title="CSS"/>
            <img src={html} alt="HTML" className="h-10 opacity-80 hover:opacity-100 transition" title="HTML"/>
            <img src={tailwind} alt="Tailwind" className="h-10 opacity-80 hover:opacity-100 transition" title="Tailwind CSS"/>
            <img src={sql} alt="sql" className="h-10 opacity-80 hover:opacity-100 transition" title="MySQL"/>
            <img src={postgre} alt="postgre" className="h-10 opacity-80 hover:opacity-100 transition" title="PostgreSQL"/>
        </div>

        {/** Developments */}
        <div className="mt-5 flex flex-wrap gap-4">
            <img src={figma} alt="figma" className="h-10 opacity-80 hover:opacity-100 transition" title="Figma"/>
            <img src={git} alt="git" className="h-10 opacity-80 hover:opacity-100 transition" title="Git"/>
            <img src={github} alt="github" className="h-10 opacity-80 hover:opacity-100 transition" title="Github"/>
            <img src={postman} alt="postman" className="h-10 opacity-80 hover:opacity-100 transition" title="Postman"/>
        </div>

        {/**Entornos*/}
        <div className="mt-5 flex flex-wrap gap-4">
            <img src={eclipse} alt="eclipse" className="h-10 opacity-80 hover:opacity-100 transition" title="Eclipse"/>
            <img src={intellij} alt="intellij" className="h-10 opacity-80 hover:opacity-100 transition" title="Intellij Idea"/>
            <img src={visual} alt="visual" className="h-10 opacity-80 hover:opacity-100 transition" title="Visul Studio Code"/>
        </div>
      </main>
    </>
  );
}
