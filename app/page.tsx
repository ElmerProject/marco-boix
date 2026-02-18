import Link from "next/link";
import ScrollAnimations from "@/components/ScrollAnimations";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAFA] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h1
          className="hero-fade font-serif text-4xl font-bold leading-tight text-navy md:text-5xl lg:text-6xl"
          style={{ animationDelay: "0ms" }}
        >
          Profesionalizar y humanizar el mensaje
        </h1>
        <p
          className="hero-fade mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-text md:text-xl"
          style={{ animationDelay: "150ms" }}
        >
          Profesionaliza y humaniza tus mensajes de negocio con la metodología
          &lsquo;Crece, Consolida, Repite&rsquo; para construir relaciones
          auténticas y duraderas.
        </p>

        {/* CTA Buttons */}
        <div
          className="hero-fade mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ animationDelay: "300ms" }}
        >
          <Link
            href="/metodologia#unete"
            className="inline-block rounded-lg bg-coral px-8 py-3.5 font-medium text-white transition-all duration-300 hover:bg-coral-hover hover:shadow-md"
          >
            <span className="sm:hidden">Únete</span>
            <span className="hidden sm:inline">Únete a mi red</span>
          </Link>
          <Link
            href="/metodologia"
            className="inline-block rounded-lg border-2 border-navy px-8 py-3.5 font-medium text-navy transition-all duration-300 hover:bg-navy hover:text-white hover:shadow-md"
          >
            Descubre la metodología
          </Link>
        </div>

        {/* SVG chart — Crece → Consolida → Repite */}
        <div
          className="mx-auto mt-14 w-full max-w-lg md:max-w-2xl lg:max-w-3xl"
          data-parallax=""
          style={{
            animation: "fadeSlideUp 0.7s ease-out 0.45s both",
            transform: "translateY(calc(var(--scroll-y, 0) * -0.02px))",
            willChange: "transform",
          }}
        >
          <svg
            viewBox="0 0 720 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
            aria-label="Gráfico de la metodología: Crece, Consolida, Repite"
          >
            {/* Grid — fades in first */}
            <g className="chart-grid">
              <line x1="60" y1="260" x2="660" y2="260" stroke="#D1D5DB" strokeWidth="1" />
              <line x1="60" y1="210" x2="660" y2="210" stroke="#E5E7EB" strokeWidth="0.7" strokeDasharray="4 4" />
              <line x1="60" y1="160" x2="660" y2="160" stroke="#E5E7EB" strokeWidth="0.7" strokeDasharray="4 4" />
              <line x1="60" y1="110" x2="660" y2="110" stroke="#E5E7EB" strokeWidth="0.7" strokeDasharray="4 4" />
              <line x1="60" y1="60" x2="660" y2="60" stroke="#E5E7EB" strokeWidth="0.7" strokeDasharray="4 4" />
            </g>

            {/* Phase separators */}
            <line x1="260" y1="50" x2="260" y2="260" stroke="#E5E7EB" strokeWidth="0.7" strokeDasharray="6 4" className="chart-grid" />
            <line x1="460" y1="50" x2="460" y2="260" stroke="#E5E7EB" strokeWidth="0.7" strokeDasharray="6 4" className="chart-grid" />

            {/* Area fill — reveals after line draws */}
            <path
              d="M70 240 C110 230, 150 195, 190 155 Q220 125, 260 115 L320 113 Q370 112, 420 112 L460 112 C490 105, 520 70, 560 45 Q590 30, 650 22 L650 260 L70 260 Z"
              fill="url(#heroAreaGradient)"
              className="chart-area"
            />

            {/* Main curve — draws itself */}
            <path
              d="M70 240 C110 230, 150 195, 190 155 Q220 125, 260 115 L320 113 Q370 112, 420 112 L460 112 C490 105, 520 70, 560 45 Q590 30, 650 22"
              stroke="url(#heroLineGradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              className="chart-line"
              pathLength="1"
            />

            {/* Data points — pop in sequentially after line passes */}
            <circle cx="70" cy="240" r="6" fill="#1B2A4A" className="chart-dot chart-dot-1" />
            <circle cx="260" cy="115" r="7" fill="#1B2A4A" className="chart-dot chart-dot-2" />
            <circle cx="460" cy="112" r="7" fill="#E8654A" className="chart-dot chart-dot-3" />
            <circle cx="650" cy="22" r="8" fill="#E8654A" className="chart-dot chart-dot-4">
              <animate attributeName="r" values="8;11;8" dur="2s" repeatCount="indefinite" />
            </circle>

            {/* Phase accent bars */}
            <rect x="70" y="266" width="185" height="4" rx="2" fill="#1B2A4A" opacity="0.5" className="chart-bar chart-bar-1" />
            <rect x="265" y="266" width="190" height="4" rx="2" fill="#E8654A" opacity="0.35" className="chart-bar chart-bar-2" />
            <rect x="465" y="266" width="185" height="4" rx="2" fill="#E8654A" opacity="0.6" className="chart-bar chart-bar-3" />

            {/* Phase labels */}
            <text x="162" y="292" fontSize="16" fontWeight="700" fill="#1B2A4A" fontFamily="Inter, sans-serif" textAnchor="middle" className="chart-label chart-label-1">CRECE</text>
            <text x="360" y="292" fontSize="16" fontWeight="700" fill="#E8654A" fontFamily="Inter, sans-serif" textAnchor="middle" className="chart-label chart-label-2">CONSOLIDA</text>
            <text x="558" y="292" fontSize="16" fontWeight="700" fill="#E8654A" fontFamily="Inter, sans-serif" textAnchor="middle" className="chart-label chart-label-3">REPITE</text>

            <text x="162" y="308" fontSize="11" fill="#9CA3AF" fontFamily="Inter, sans-serif" textAnchor="middle" className="chart-label chart-label-1">Impulso inicial</text>
            <text x="360" y="308" fontSize="11" fill="#9CA3AF" fontFamily="Inter, sans-serif" textAnchor="middle" className="chart-label chart-label-2">Afianza resultados</text>
            <text x="558" y="308" fontSize="11" fill="#9CA3AF" fontFamily="Inter, sans-serif" textAnchor="middle" className="chart-label chart-label-3">Escala de nuevo</text>

            <defs>
              <linearGradient id="heroAreaGradient" x1="360" y1="22" x2="360" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1B2A4A" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#1B2A4A" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="heroLineGradient" x1="70" y1="130" x2="650" y2="130" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1B2A4A" />
                <stop offset="40%" stopColor="#1B2A4A" />
                <stop offset="60%" stopColor="#E8654A" />
                <stop offset="100%" stopColor="#E8654A" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Scroll indicator */}
        <div
          className="mt-8 flex justify-center"
          style={{ animation: "fadeIn 1s ease-out 1.5s both" }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B2A4A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-50"
            style={{ animation: "bounceDown 2s ease-in-out infinite" }}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: (
        <svg className="h-10 w-10 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.306a11.95 11.95 0 015.814-5.518l2.74-1.22m0 0l-5.94-2.281m5.94 2.28l-2.28 5.941" />
        </svg>
      ),
      title: "Crecimiento Estructurado",
      description:
        "Sigue un camino claro y repetible para escalar tu impacto profesional.",
    },
    {
      icon: (
        <svg className="h-10 w-10 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      ),
      title: "Relaciones Auténticas",
      description:
        "Construye una red poderosa basada en conexiones genuinas y valor mutuo.",
    },
    {
      icon: (
        <svg className="h-10 w-10 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
        </svg>
      ),
      title: "Metodología Accionable",
      description:
        "Implementa estrategias prácticas que humanizan tu mensaje y generan resultados.",
    },
  ];

  return (
    <section className="bg-gray-bg py-12">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-10 text-center font-serif text-3xl font-bold text-navy md:text-4xl">
          ¿Qué ofrecemos?
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`animate-on-scroll stagger-${i + 1} card-hover rounded-2xl bg-white p-8 shadow-sm`}
            >
              <div className="mb-4">
                {f.icon}
              </div>
              <h3 className="mb-2 text-lg font-bold text-navy">{f.title}</h3>
              <p className="text-sm leading-relaxed text-gray-text">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NetworkSection() {
  return (
    <section className="bg-pink-bg py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-serif text-3xl font-bold text-navy md:text-4xl">
          Network de las buenas personas
        </h2>
        <p className="mt-6 leading-relaxed text-gray-text">
          Únete a una comunidad curada de profesionales dedicados al crecimiento,
          la colaboración y el apoyo mutuo. Aquí, creemos que los negocios más
          fuertes se construyen sobre una base de confianza y valores compartidos.
          No se trata solo de lo que sabes, sino con quién construyes.
        </p>
        <div className="mx-auto mt-8 h-px w-16 bg-coral/40" />
        <Link
          href="/metodologia#unete"
          className="mt-8 inline-block rounded-lg bg-coral px-8 py-3.5 font-medium text-white transition-all duration-300 hover:bg-coral-hover hover:shadow-md"
        >
          Conoce la comunidad
        </Link>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: "Ana García",
      role: "CEO, InnovaTech",
      quote:
        "La metodología de Marco transformó nuestra forma de comunicar. Ahora conectamos de verdad con nuestros clientes y los resultados son evidentes.",
    },
    {
      name: "Carlos Rodríguez",
      role: "Fundador, Soluciones Creativas",
      quote:
        "El enfoque en relaciones auténticas ha sido un cambio de juego para nuestro negocio. Crecimiento sostenible y una red de contactos invaluable.",
    },
    {
      name: "Laura Martínez",
      role: "Directora de Marketing, NexGen",
      quote:
        "Gracias a la red de Marco encontré partners estratégicos que han acelerado nuestro crecimiento. La confianza y la calidad humana del grupo son incomparables.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-center font-serif text-3xl font-bold text-navy md:text-4xl">
        Lo que dicen de nosotros
      </h2>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <div
            key={t.name}
            className={`animate-on-scroll stagger-${i + 1} card-hover rounded-2xl bg-white p-8 shadow-sm`}
          >
            <p className="italic leading-relaxed text-gray-text">
              {t.quote}
            </p>
            <div className="mt-6">
              <p className="font-semibold text-navy">&mdash; {t.name}</p>
              <p className="text-sm text-gray-text">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section
      className="relative overflow-hidden bg-navy py-16"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 50%, rgba(232,101,74,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.04) 0%, transparent 50%)",
      }}
    >
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-serif text-3xl font-bold leading-snug text-white md:text-5xl">
          ¿Listo para escalar tu negocio a través de relaciones auténticas?
        </h2>
        <Link
          href="/metodologia#unete"
          className="mt-8 inline-block rounded-lg bg-coral px-8 py-3.5 font-medium text-white transition-all duration-300 hover:bg-coral-hover hover:shadow-md"
        >
          Únete a mi red
        </Link>
        <p className="mt-4 text-sm text-white/60">
          ¿Tienes dudas?{" "}
          <a
            href="/contacto"
            className="text-coral underline underline-offset-2 transition-colors hover:text-white"
          >
            Escríbenos
          </a>
        </p>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="page-enter">
      <ScrollAnimations />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        /* Hero stagger entrance */
        @keyframes heroFade {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-fade {
          opacity: 0;
          animation: heroFade 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes bounceDown {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }

        /* Chart animation sequence */
        .chart-grid {
          opacity: 0;
          animation: fadeIn 0.6s ease-out 0.5s forwards;
        }

        /* Line draws itself using stroke-dashoffset */
        .chart-line {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: chartDraw 2.2s cubic-bezier(0.4, 0, 0.2, 1) 0.8s forwards;
        }
        @keyframes chartDraw {
          to { stroke-dashoffset: 0; }
        }

        /* Area fill fades in after line finishes */
        .chart-area {
          opacity: 0;
          animation: chartAreaReveal 1s ease-out 2.4s forwards;
        }
        @keyframes chartAreaReveal {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* Dots pop in as the line reaches their position */
        .chart-dot {
          opacity: 0;
          transform-origin: center;
          transform-box: fill-box;
        }
        .chart-dot-1 { animation: dotPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.8s forwards; }
        .chart-dot-2 { animation: dotPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 1.5s forwards; }
        .chart-dot-3 { animation: dotPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 2.2s forwards; }
        .chart-dot-4 { animation: dotPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 2.8s forwards; }
        @keyframes dotPop {
          0%   { opacity: 0; transform: scale(0); }
          70%  { opacity: 1; transform: scale(1.4); }
          100% { opacity: 1; transform: scale(1); }
        }

        /* Phase bars slide in from left */
        .chart-bar {
          transform-origin: left center;
          transform: scaleX(0);
        }
        .chart-bar-1 { animation: barSlide 0.5s ease-out 1.5s forwards; }
        .chart-bar-2 { animation: barSlide 0.5s ease-out 2.2s forwards; }
        .chart-bar-3 { animation: barSlide 0.5s ease-out 2.8s forwards; }
        @keyframes barSlide {
          to { transform: scaleX(1); }
        }

        /* Labels fade up in sync with their phase */
        .chart-label {
          opacity: 0;
          transform: translateY(8px);
        }
        .chart-label-1 { animation: labelUp 0.4s ease-out 1.7s forwards; }
        .chart-label-2 { animation: labelUp 0.4s ease-out 2.4s forwards; }
        .chart-label-3 { animation: labelUp 0.4s ease-out 3.0s forwards; }
        @keyframes labelUp {
          to { opacity: 1; transform: translateY(0); }
        }
      `,
        }}
      />
      <HeroSection />
      <FeaturesSection />
      <NetworkSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
