import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ScrollAnimator from "@/components/ScrollAnimator";

export const metadata: Metadata = {
  title: "Contacto — Marco Boix",
  description: "Contacta con Marco Boix. Envía un mensaje o agenda una llamada.",
  openGraph: {
    title: "Contacto — Marco Boix",
    description: "Contacta con Marco Boix. Envía un mensaje o agenda una llamada.",
    url: "https://marcobiox.com/contacto",
    siteName: "Marco Boix",
    type: "website",
  },
};

function ContactInfo() {
  const items = [
    {
      icon: (
        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      ),
      title: "Email",
      value: "hola@marcobiox.com",
      href: "mailto:hola@marcobiox.com",
    },
    {
      icon: (
        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
        </svg>
      ),
      title: "LinkedIn",
      value: "/in/marcobiox",
      href: "https://linkedin.com/in/marcobiox",
    },
    {
      icon: (
        <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
      title: "WhatsApp",
      value: "+34 600 000 000",
      href: "https://wa.me/34600000000",
    },
    {
      icon: (
        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
      title: "Ubicación",
      value: "Águilas, Murcia, España",
      href: "https://www.google.com/maps/search/Águilas,+Murcia,+España",
    },
  ];

  return (
    <div>
      <h2 className="mb-6 text-xl font-bold text-navy">
        Otras formas de conectar
      </h2>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={item.title}
            className={`group flex items-center gap-4 rounded-2xl shadow-sm bg-white p-5 card-hover animate-on-scroll stagger-${index + 1}`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy transition-transform duration-300 group-hover:scale-105">
              {item.icon}
            </div>
            <div>
              <p className="font-semibold text-navy">{item.title}</p>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-sm text-coral underline underline-offset-2 transition-colors hover:text-coral-hover"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-sm text-gray-text">{item.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mb-6 mt-10 text-xl font-bold text-navy">
        Agenda una llamada
      </h2>
      <div className="rounded-2xl shadow-sm bg-white p-6">
        <div className="flex items-center justify-between rounded-lg bg-navy px-4 py-3 text-white">
          <button className="text-lg" aria-label="Mes anterior">&lsaquo;</button>
          <span className="text-sm font-semibold">Febrero 2026</span>
          <button className="text-lg" aria-label="Mes siguiente">&rsaquo;</button>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs">
          {["LU", "MA", "MI", "JU", "VI", "SA", "DO"].map((d) => (
            <div key={d} className="py-2 font-semibold text-navy">{d}</div>
          ))}
          {/* Feb 2026 starts on Sunday, so 6 blank cells (Mon-Sat) */}
          {Array.from({ length: 6 }, (_, i) => (
            <div key={`blank-${i}`} />
          ))}
          {Array.from({ length: 28 }, (_, i) => {
            const day = i + 1;
            const today = new Date();
            const cellDate = new Date(2026, 1, day);
            const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
            const cellMidnight = new Date(2026, 1, day);
            const isToday =
              cellDate.getFullYear() === today.getFullYear() &&
              cellDate.getMonth() === today.getMonth() &&
              cellDate.getDate() === today.getDate();
            const isPast = cellMidnight < todayMidnight;
            const isWeekday = (() => {
              const dow = cellDate.getDay();
              return dow !== 0 && dow !== 6;
            })();
            return (
              <div
                key={day}
                className={`rounded py-2 text-sm transition-colors duration-150 ${
                  isToday
                    ? "bg-coral text-white font-semibold ring-2 ring-coral ring-offset-2 animate-[ringPulse_1.5s_ease_1]"
                    : isPast
                      ? "text-gray-300 cursor-not-allowed"
                      : isWeekday
                        ? "text-navy hover:bg-pink-bg cursor-pointer"
                        : "text-gray-text/50"
                }`}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function ContactoPage() {
  return (
    <div className="page-enter">
      <ScrollAnimator />

      <section className="bg-navy py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Hablemos
            <span
              className="ml-1 font-light text-coral"
              style={{
                animation: "blink 0.6s step-end 3, cursorFade 2s ease forwards",
              }}
            >
              |
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-white/80">
            Estoy aquí para ayudarte a crecer. Contáctame a través del formulario o
            elige una de las opciones a continuación.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid gap-8 lg:gap-10 md:grid-cols-2 lg:grid-cols-[1fr_380px]">
          <div>
            <h2 className="mb-6 text-xl font-bold text-navy">
              Envíame un mensaje
            </h2>
            <ContactForm />
          </div>
          <ContactInfo />
        </div>
      </section>
    </div>
  );
}
