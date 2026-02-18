import type { Metadata } from "next";
import JoinForm from "@/components/JoinForm";
import AnimatedCounter from "@/components/AnimatedCounter";

export const metadata: Metadata = {
  title: "Metodología — Marco Boix",
  description:
    "Descubre la metodología Crece, Consolida, Repite y únete a la red de las buenas personas.",
  openGraph: {
    title: "Metodología — Marco Boix",
    description: "Descubre la metodología Crece, Consolida, Repite y únete a la red de las buenas personas.",
    url: "https://marcobiox.com/metodologia",
    siteName: "Marco Boix",
    type: "website",
  },
};

function MetodologiaHero() {
  return (
    <section className="bg-gradient-to-b from-navy to-[#243558] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <nav className="mb-6 text-sm text-white/60" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li><a href="/" className="transition-colors hover:text-white">Inicio</a></li>
            <li aria-hidden="true">/</li>
            <li className="text-white font-medium">Metodología</li>
          </ol>
        </nav>
        <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
          Network para las buenas personas.
        </h1>
        <div className="mx-auto mt-4 h-1 w-24 rounded bg-coral" />
        <p className="mt-6 leading-relaxed text-white/80">
          Profesionaliza y humaniza tus mensajes de negocio con la metodología
          &lsquo;Crece, Consolida, Repite&rsquo; para construir relaciones
          auténticas y duraderas.
        </p>
        <a
          href="#unete"
          className="mt-8 inline-block rounded-full bg-coral px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-coral-hover"
        >
          APLICA PARA UNIRTE
        </a>
      </div>
    </section>
  );
}

function PillarsSection() {
  const pillars = [
    {
      number: "01",
      title: "Crecimiento Estructurado",
      color: "bg-navy",
      icon: (
        <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.306a11.95 11.95 0 015.814-5.518l2.74-1.22m0 0l-5.94-2.281m5.94 2.28l-2.28 5.941" />
        </svg>
      ),
      description:
        "Aplica un sistema claro y repetible para expandir tu red de contactos de forma profesional y sostenible en el tiempo.",
    },
    {
      number: "02",
      title: "Relaciones Auténticas",
      color: "bg-coral",
      icon: (
        <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      ),
      description:
        "Conecta con otros profesionales y emprendedores de manera genuina, humana y enfocada en el valor mutuo a largo plazo.",
    },
    {
      number: "03",
      title: "Metodología Probada",
      color: "bg-navy",
      icon: (
        <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      description:
        "Sigue el método 'Crece, Consolida, Repite' para asegurar un desarrollo constante y resultados medibles en tu networking.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-center font-serif text-3xl font-bold text-navy">
        &iquest;Por qué unirte?
      </h2>
      <p className="mt-2 text-center text-gray-text">
        Descubre los pilares de nuestra metodología.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {pillars.map((p, i) => (
          <div key={p.title} className="relative flex flex-col">
            {/* Number badge */}
            <div className="absolute -top-4 left-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-coral text-sm font-bold text-white shadow-md">
              {p.number}
            </div>
            {/* Card */}
            <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-gray-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className={`${p.color} flex items-center gap-3 px-6 py-4`}>
                {p.icon}
                <h3 className="font-semibold text-white">{p.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-gray-text">
                  {p.description}
                </p>
              </div>
            </div>
            {/* Connecting arrow (between cards, hidden on mobile) */}
            {i < pillars.length - 1 && (
              <div className="absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 md:block">
                <svg className="h-5 w-5 text-coral" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function FormSection() {
  return (
    <section id="unete" className="bg-gray-bg py-16">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center font-serif text-3xl font-bold text-navy">
          Aplica para unirte
        </h2>
        <p className="mt-2 text-center text-gray-text">
          Completa el formulario para comenzar tu viaje con nosotros.
        </p>
        <div className="mt-10 rounded-2xl border border-gray-border bg-white p-8 shadow-lg md:p-10">
          <JoinForm />
        </div>
      </div>
    </section>
  );
}

function MetodologiaTestimonials() {
  const testimonials = [
    {
      name: "Ana Pérez",
      role: "Fundadora de TechSolutions",
      quote:
        "La metodología de Marco transformó mi manera de hacer networking. Pasé de enviar mensajes genéricos a construir relaciones que realmente aportan valor a mi negocio.",
      bgColor: "bg-coral",
    },
    {
      name: "Carlos Gómez",
      role: "Consultor Financiero",
      quote:
        "Creía que sabía conectar, pero este sistema me dio la estructura que necesitaba para hacerlo de forma consistente y auténtica. Los resultados han sido increíbles.",
      bgColor: "bg-navy",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-center font-serif text-3xl font-bold text-navy">
        Lo que dicen nuestros miembros
      </h2>
      <p className="mt-2 text-center text-gray-text">
        Historias reales de crecimiento y conexión.
      </p>
      <div className="mt-12 space-y-6">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="flex gap-6 rounded-xl border border-gray-border border-l-4 border-l-coral bg-white p-6 shadow-sm md:p-8"
          >
            <div className="hidden shrink-0 sm:block">
              <div className={`${t.bgColor} flex h-14 w-14 items-center justify-center rounded-full`}>
                <span className="text-xl font-bold text-white">
                  {t.name.charAt(0)}
                </span>
              </div>
            </div>
            <div>
              <span className="font-serif text-5xl leading-none text-coral/30">&ldquo;</span>
              <p className="-mt-4 italic leading-relaxed text-gray-text">
                {t.quote}
              </p>
              <p className="mt-4 font-semibold text-navy">
                - {t.name}, {t.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    {
      value: 250,
      suffix: "+",
      label: "Miembros Activos",
      description: "Profesionales comprometidos con el crecimiento mutuo",
      icon: (
        <svg className="mx-auto mb-3 h-8 w-8 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      ),
    },
    {
      value: 50,
      suffix: "+",
      label: "Eventos Realizados",
      description: "Encuentros presenciales y virtuales de alto valor",
      icon: (
        <svg className="mx-auto mb-3 h-8 w-8 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
        </svg>
      ),
    },
    {
      value: 15,
      suffix: "+",
      label: "Países Conectados",
      description: "Una red internacional sin fronteras",
      icon: (
        <svg className="mx-auto mb-3 h-8 w-8 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-gray-bg py-16">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <div className="mx-auto mb-8 h-1 w-16 rounded bg-coral" />
        <h2 className="font-serif text-3xl font-bold text-navy">
          Nuestra red en números
        </h2>
        <p className="mt-2 text-gray-text">
          El impacto de una comunidad comprometida.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              {s.icon}
              <p className="text-5xl font-bold text-coral">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-gray-text">{s.label}</p>
              <p className="mt-1 text-xs text-gray-text/70">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const faqs = [
    {
      question: "¿Qué es la metodología 'Crece, Consolida, Repite'?",
      answer: "Es un sistema probado en tres fases que te ayuda a expandir tu red profesional de forma estructurada, afianzar cada relación construida y escalar los resultados de manera sostenible y repetible.",
    },
    {
      question: "¿Quién puede unirse a la red?",
      answer: "Cualquier profesional, emprendedor o directivo que comparta nuestros valores de autenticidad, colaboración y crecimiento mutuo. No hay requisitos de sector ni de experiencia específica.",
    },
    {
      question: "¿Cuánto cuesta formar parte?",
      answer: "La comunidad se basa en el valor aportado, no en cuotas. Organizamos eventos mensuales sin coste de entrada. Lo único que pedimos es compromiso y participación activa.",
    },
    {
      question: "¿Cómo son los eventos?",
      answer: "Organizamos encuentros mensuales el tercer jueves de cada mes, combinando formación práctica, networking estructurado y momentos de conexión informal. También realizamos eventos virtuales para miembros internacionales.",
    },
    {
      question: "¿Puedo asistir a un evento antes de unirme?",
      answer: "Por supuesto. Puedes asistir como invitado a un evento para conocer la comunidad de primera mano antes de decidir si quieres formar parte de ella.",
    },
  ];

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-center font-serif text-3xl font-bold text-navy">
        Preguntas frecuentes
      </h2>
      <p className="mt-2 text-center text-gray-text">
        Todo lo que necesitas saber antes de unirte.
      </p>
      <div className="mt-10 space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-xl border border-gray-border bg-white"
          >
            <summary className="flex cursor-pointer items-center justify-between px-6 py-5 text-left font-semibold text-navy transition-colors hover:text-coral">
              {faq.question}
              <svg
                className="h-5 w-5 shrink-0 text-gray-text transition-transform group-open:rotate-180"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </summary>
            <div className="px-6 pb-5 text-sm leading-relaxed text-gray-text">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function MetodologiaPage() {
  return (
    <>
      <MetodologiaHero />
      <PillarsSection />
      <FormSection />
      <MetodologiaTestimonials />
      <StatsSection />
      <FaqSection />
    </>
  );
}
