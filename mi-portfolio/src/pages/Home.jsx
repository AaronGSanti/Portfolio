import Header from "../components/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main className=" max-w-6xl px-6 pt-24">
        <p className="font-body text-white text-3xl max-w-3xl">
          Nacido en Lima, Perú (2001).
        </p>
        <p className="font-body text-white text-3xl max-w-3xl">
          Curioso por defecto, desarrollador por decisión.
        </p><br />
        <p className="font-body text-white text-3xl max-w-3xl">
          La vida es código: prueba, falla, refactoriza y continúa.
        </p>
      </main>
    </>
  );
}
