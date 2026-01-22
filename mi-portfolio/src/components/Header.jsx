import NavBar from "./NavBar";

export default function Header() {
  return (
    <header className="w-full px-6 pt-6 text-end">
      <h1 className="mt-20 font-display text-7xl font-bold tracking-tight text-white drop-shadow-lg text-end">
        Josue Aaron Gutierrez Santi
      </h1>
      <h3 className="mt-4 font-display text-5xl font-bold tracking-tight text-white drop-shadow-lg text-end">
        Full Stack Developer
      </h3>
      <NavBar/>
    </header>
  );
}
