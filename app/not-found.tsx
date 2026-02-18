import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-navy">
      <div className="mx-auto max-w-lg px-6 text-center">
        <p className="text-8xl font-bold text-coral">404</p>
        <h1 className="mt-4 font-serif text-3xl font-bold text-white md:text-4xl">
          Página no encontrada
        </h1>
        <p className="mt-4 text-white/70">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-coral px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-coral-hover"
        >
          VOLVER AL INICIO
        </Link>
      </div>
    </section>
  );
}
