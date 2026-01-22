import { Link } from "react-router-dom";

function navStyle() {
    return `
        relative font-body font-semibold text-white opacity-70
        transition-all duration-300 hover:opacity-100
        after:absolute after:left-0 after:-bottom-1
        after:h-[2px] after:w-0 after:bg-white
        after:transition-all after:duration-300
        hover:after:w-full
    `;
}

export default function NavBar() {
  return (
    <>
      <ul className="mt-3 gap-12">
        <li>
          <Link
            to="/"
            className={navStyle()}
          >
            *
          </Link>
        </li>
        <li>
          <Link
            to="/stacks"
            className={navStyle()}
          >
            STACKS TECNOLOGICOS
          </Link>
        </li>
        <li>
          <Link
            to="/projects"
            className={navStyle()}
          >
            PROYECTOS
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className={navStyle()}
          >
            CONTACTO
          </Link>
        </li>
      </ul>
    </>
  );
}
