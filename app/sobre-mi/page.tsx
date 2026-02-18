import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TimelineObserver from "./TimelineObserver";

export const metadata: Metadata = {
  title: "Sobre mí — Marco Boix",
  description:
    "Conoce a Marco Boix: su filosofía profesional, valores y trayectoria.",
  openGraph: {
    title: "Sobre mí — Marco Boix",
    description: "Conoce a Marco Boix: su filosofía profesional, valores y trayectoria.",
    url: "https://marcobiox.com/sobre-mi",
    siteName: "Marco Boix",
    type: "website",
  },
};

function AboutHero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* Portrait */}
        <div className="mx-auto md:mx-0">
          <Image
            src="/portrait.webp"
            alt="Marco Boix — Consultor de networking y comunicación empresarial"
            width={805}
            height={805}
            className="aspect-[4/5] w-full max-w-sm rounded-2xl object-cover object-[center_15%]"
            priority
          />
        </div>

        <div>
          <h1 className="font-serif text-4xl font-bold text-navy md:text-5xl">
            &iquest;Por qué yo?
          </h1>

          {/* Social proof numbers */}
          <div className="mt-6 flex flex-wrap divide-x divide-gray-200">
            <div className="px-6 first:pl-0">
              <p className="text-2xl font-bold text-navy">10+</p>
              <p className="text-xs text-gray-text">Años de experiencia</p>
            </div>
            <div className="px-6">
              <p className="text-2xl font-bold text-navy">500+</p>
              <p className="text-xs text-gray-text">Profesionales formados</p>
            </div>
            <div className="px-6">
              <p className="text-2xl font-bold text-navy">50+</p>
              <p className="text-xs text-gray-text">Empresas asesoradas</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <p className="leading-relaxed text-gray-text">
              Quiero rodearme de buenas personas. Esta es la base de mi filosofía
              profesional: construir una red sólida y auténtica donde la
              colaboración y el crecimiento mutuo son la norma. Mi objetivo es
              humanizar los negocios, creando relaciones que van más allá de lo
              transaccional, basadas en la coherencia y la confianza.
            </p>
            <p className="leading-relaxed text-gray-text">
              Creo firmemente que los negocios son, ante todo, relaciones entre
              personas. Cuando pones el foco en el valor que aportas y en la
              conexión genuina con los demás, los resultados llegan de forma
              natural. Por eso mi enfoque siempre parte de lo humano: entender
              qué necesitas, qué te mueve y cómo podemos crecer juntos.
            </p>
            <p className="leading-relaxed text-gray-text">
              Mi filosofía de networking se resume en una idea sencilla: primero
              disfrutas, luego haces negocio. He comprobado que las mejores
              oportunidades surgen cuando dejas de buscarlas y te centras en ser
              útil, en escuchar de verdad y en construir puentes entre personas
              que comparten valores similares.
            </p>
            <p className="leading-relaxed text-gray-text">
              Todo esto cristaliza en mi metodología &ldquo;Crece, Consolida,
              Repite&rdquo;: un sistema probado que te ayuda a dar pasos firmes,
              afianzar cada logro y escalar de manera sostenible. No se trata de
              correr, sino de avanzar con dirección y propósito.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Inline SVG icons for each value */
function CoherenciaIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 transition-colors duration-200">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  );
}

function CongruenciaIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 transition-colors duration-200">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z" />
    </svg>
  );
}

function AutenticidadIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 transition-colors duration-200">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
    </svg>
  );
}

function EstructuraIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 transition-colors duration-200">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
    </svg>
  );
}

const valueIcons = [CoherenciaIcon, CongruenciaIcon, AutenticidadIcon, EstructuraIcon];

function ValuesSection() {
  const values = [
    {
      title: "Coherencia",
      description:
        "Alinear lo que piensas, dices y haces para construir confianza.",
    },
    {
      title: "Congruencia",
      description:
        "Vivir tus valores en cada acción y decisión profesional.",
    },
    {
      title: "Autenticidad",
      description:
        "Mostrarte tal cual eres, creando conexiones genuinas y duraderas.",
    },
    {
      title: "Estructura",
      description:
        "Aplicar metodologías claras para un crecimiento sostenible y repetible.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="mb-10 text-center font-serif text-3xl font-bold text-navy md:text-4xl">
        Mis Valores
      </h2>
      <div className="mx-auto max-w-2xl divide-y divide-gray-100">
        {values.map((v, i) => {
          const Icon = valueIcons[i];
          return (
            <div
              key={v.title}
              className="group flex cursor-default gap-6 py-6 first:pt-0 last:pb-0 transition-all duration-200"
            >
              <div className="shrink-0 pt-1 text-navy transition-colors duration-200 group-hover:text-coral">
                <Icon />
              </div>
              <div className="transition-all duration-200 group-hover:pl-2">
                <h3 className="text-lg font-bold text-navy">{v.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-text">
                  {v.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function TimelineSection() {
  const items = [
    {
      title: "Fundador, Innova Consulting",
      period: "2020 - Presente",
      description:
        'Liderando un equipo para ayudar a las empresas a implementar la metodología "Crece, Consolida, Repite".',
      active: true,
    },
    {
      title: 'Lanzamiento del Programa "Líder Humano"',
      period: "2022",
      description:
        "Creación de un programa de mentoría para desarrollar liderazgo basado en la autenticidad y la conexión.",
      active: false,
    },
    {
      title: "Director de Estrategia, Tech Solutions",
      period: "2015 - 2020",
      description:
        "Desarrollo de estrategias de mercado que duplicaron el crecimiento de la empresa en 3 años.",
      active: false,
    },
    {
      title: "Máster en Comunicación Empresarial",
      period: "2014",
      description:
        "Especialización en cómo la comunicación auténtica impulsa los resultados de negocio.",
      active: false,
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="mb-12 text-center font-serif text-3xl font-bold text-navy md:text-4xl">
        Mi Trayectoria Profesional
      </h2>
      <div className="mx-auto max-w-2xl">
        <TimelineObserver>
          {items.map((item, i) => (
            <div
              key={i}
              className="timeline-item relative flex gap-6 pb-10 last:pb-0"
            >
              <div className="flex flex-col items-center">
                <div
                  className={`timeline-dot shrink-0 rounded-full ${item.active ? "h-5 w-5 bg-coral" : "h-3 w-3 bg-navy/40"}`}
                />
                {i < items.length - 1 && (
                  <div
                    className={`timeline-line flex-1 rounded-full ${item.active ? "w-1.5 bg-coral/50" : "w-1.5 bg-gray-border"}`}
                    style={item.active ? {
                      background: "linear-gradient(to bottom, var(--color-coral, #e8614d), var(--color-gray-border, #e5e7eb))",
                    } : undefined}
                  />
                )}
              </div>

              <div
                className={`timeline-card -mt-1 rounded-lg px-4 py-3 ${item.active ? "border-l-4 border-coral bg-coral/5" : ""}`}
              >
                <h3 className={`font-bold ${item.active ? "text-navy" : "text-navy/70"}`}>
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-coral">{item.period}</p>
                <p className={`mt-2 text-sm leading-relaxed ${item.active ? "text-gray-text" : "text-gray-text/70"}`}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </TimelineObserver>
      </div>

      {/* Timeline scroll-triggered animation */}
      <style>{`
        .timeline-item {
          opacity: 0;
          transform: translateY(20px);
        }
        .timeline-item .timeline-dot {
          transform: scale(0);
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .timeline-item .timeline-line {
          transform: scaleY(0);
          transform-origin: top;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.2s;
        }
        .timeline-item .timeline-card {
          opacity: 0;
          transition: opacity 0.5s ease 0.3s;
        }
        .timeline-item.is-visible {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .timeline-item.is-visible .timeline-dot {
          transform: scale(1);
        }
        .timeline-item.is-visible .timeline-line {
          transform: scaleY(1);
        }
        .timeline-item.is-visible .timeline-card {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}

function AboutCTA() {
  return (
    <section className="bg-navy py-16">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-serif text-3xl font-bold text-white md:text-4xl">
          &iquest;Quieres conocerme mejor?
        </h2>
        <p className="mt-4 text-white/80">
          Descubre cómo mi metodología puede impulsar tu negocio y tus relaciones
          profesionales.
        </p>
        <Link
          href="/metodologia#unete"
          className="mt-8 inline-block rounded-lg bg-coral px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-coral-hover"
        >
          Únete a mi red
        </Link>
        <br />
        <Link
          href="/contacto"
          className="mt-4 inline-block text-sm text-white/70 underline underline-offset-2 transition-colors hover:text-white"
        >
          O escríbeme directamente
        </Link>
      </div>
    </section>
  );
}

export default function SobreMiPage() {
  return (
    <div className="page-enter">
      <AboutHero />
      <ValuesSection />
      <TimelineSection />
      <AboutCTA />
    </div>
  );
}
