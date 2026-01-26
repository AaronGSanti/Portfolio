import javascript from "../assets/languages/javascript.svg";
import sass from "../assets/languages/sass.svg";
import html from "../assets/languages/html.svg";
import css from "../assets/languages/css.svg";

import laravel from "../assets/languages/laravel.svg";
import bootstrap from "../assets/languages/bootstrap.svg";
import php from "../assets/languages/php.svg";
import mysql from "../assets/databases/mysql.svg";
import jquery from "../assets/languages/jquery.svg";
import tailwind from "../assets/languages/tailwind.svg";
import react from "../assets/languages/react.svg";
import typescript from "../assets/languages/typescript.svg";

//Meflix images
import meflix1 from "../assets/projects/meflix/meflix(1).png";
import meflix2 from "../assets/projects/meflix/meflix(2).png";
import meflix3 from "../assets/projects/meflix/meflix(3).png";

//ExperienceBision images
import bision from "../assets/projects/bision/bision.PNG";

//Modtech images
import tfg from "../assets/projects/modtech/tfg.PNG";
import tfg2 from "../assets/projects/modtech/tfg(2).PNG";
import tfg3 from "../assets/projects/modtech/tfg(3).PNG";
import tfg4 from "../assets/projects/modtech/tfg(4).PNG";
import tfg5 from "../assets/projects/modtech/tfg(5).PNG";

//BarrioFino Barberia images
import barrio from "../assets/projects/barrio_fino/admin.PNG";
import barrio2 from "../assets/projects/barrio_fino/admin(2).PNG";
import barrio3 from "../assets/projects/barrio_fino/admin(3).PNG";
import barrio4 from "../assets/projects/barrio_fino/admin(4).PNG";
import barrio5 from "../assets/projects/barrio_fino/admin(5).PNG";
import barrio6 from "../assets/projects/barrio_fino/admin(6).PNG";

//Portfolio images
import portfolio from "../assets/projects/portfolio/portfolio.PNG";

export const projects = [
    {
        id:"p1",
        title:"Meflix",
        description:"Pagina de visualizacion de contenidos multimedia.",
        tags: [
            {
                name: "JavaScript",
                icon: javascript    
            },
            {
                name: "SASS",
                icon: sass
            },
            {
                name: "HTML",
                icon: html
            },
            {
                name: "CSS",
                icon: css
            }
        ],
        images: [meflix1, meflix2, meflix3]
    },
    {
        id:"p2",
        title: "ExperienceBision",
        description: "Pagina para crear y gestionar eventos entre marcas de concesionarios.",
        tags: [
            {
                name:"Javascript",
                icon: javascript
            },
            {
                name: "Laravel",
                icon: laravel
            },
            {
                name: "Bootstrap",
                icon: bootstrap
            },
            {
                name: "MySql",
                icon: mysql
            },
            {
                name: "PHP",
                icon: php
            },
            {
                name: "JQuery",
                icon: jquery
            }
        ],
        images:[bision]
    },
    {
        id:"p3",
        title: "ModTech",
        description: "Proyecto fin de grado. Plataforma e-commerce (tienda online).",
        tags: [
            {
                name:"Javascript",
                icon: javascript
            },
            {
                name: "Laravel",
                icon: laravel
            },
            {
                name: "Bootstrap",
                icon: bootstrap
            },
            {
                name: "MySql",
                icon: mysql
            },
            {
                name: "PHP",
                icon: php
            },
            {
                name: "JQuery",
                icon: jquery
            },
            {
                name: "React",
                icon: react
            },
            {
                name: "Tailwind CSS",
                icon: tailwind
            },
        ],
        images:[tfg, tfg2, tfg3, tfg4, tfg5]
    },
    {
        id:"p4",
        title: "Barrio Fino Barberia",
        description: "Pagina de reservas de citas para una barberia.",
        tags: [
            {
                name: "Laravel",
                icon: laravel
            },
            {
                name: "MySql",
                icon: mysql
            },
            {
                name: "PHP",
                icon: php
            },
            {
                name: "React",
                icon: react
            },
            {
                name: "Tailwind CSS",
                icon: tailwind
            },
        ],
        images:[barrio6, barrio, barrio2, barrio3, barrio4, barrio5]
    }
]