import gmail from "../assets/contact/gmail.svg";
import linkedin from "../assets/contact/linkedin.svg";
import Header from "../components/Header";

export default function Contact() {
  return (
    <>
      <Header />

      <main className="max-w-3xl px-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-white">
          Contacta conmigo, sin ningún tipo de compromiso.
        </h2>

        <div className="mt-10 space-y-4">
          {/* Gmail */}
          <a
            href="mailto:jgutierrezsanti32@gmail.com"
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:bg-white/10 hover:border-white/20"
          >
            <img
              src={gmail}
              alt="Gmail"
              className="h-10 w-10 opacity-90 transition group-hover:opacity-100"
            />

            <div className="flex flex-col">
              <span className="font-body font-semibold text-white">Email</span>
              <span className="font-body text-white/70 group-hover:text-white/90 transition">
                jgutierrezsanti32@gmail.com
              </span>
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/josue-aaron-gutierrez-santi-a53b7a335"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:bg-white/10 hover:border-white/20"
          >
            <img
              src={linkedin}
              alt="LinkedIn"
              className="h-10 w-10 opacity-90 transition group-hover:opacity-100"
            />

            <div className="flex flex-col">
              <span className="font-body font-semibold text-white">
                LinkedIn
              </span>
              <span className="font-body text-white/70 group-hover:text-white/90 transition">
                Ver perfil
              </span>
            </div>
          </a>
        </div>
      </main>
    </>
  );
}
