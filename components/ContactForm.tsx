"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";

interface FormErrors {
  nombre?: string;
  email?: string;
  asunto?: string;
  mensaje?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function RequiredAsterisk() {
  return <span className="ml-0.5 text-red-500">*</span>;
}

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(form: HTMLFormElement): FormErrors {
    const data = new FormData(form);
    const errs: FormErrors = {};

    const nombre = (data.get("nombre") as string)?.trim();
    const email = (data.get("email") as string)?.trim();
    const asunto = (data.get("asunto") as string)?.trim();
    const mensaje = (data.get("mensaje") as string)?.trim();

    if (!nombre) errs.nombre = "El nombre es obligatorio.";
    if (!email) {
      errs.email = "El email es obligatorio.";
    } else if (!EMAIL_REGEX.test(email)) {
      errs.email = "Introduce un email válido.";
    }
    if (!asunto) errs.asunto = "El asunto es obligatorio.";
    if (!mensaje) errs.mensaje = "El mensaje es obligatorio.";

    return errs;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);

    const errs = validate(e.currentTarget);
    setErrors(errs);

    if (Object.keys(errs).length > 0) return;

    setStatus("sending");
    // TODO: wire up form submission
    setTimeout(() => setStatus("sent"), 1000);
  }

  function clearError(field: keyof FormErrors) {
    if (submitted && errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleChange(field: keyof FormErrors) {
    return (_e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      clearError(field);
    };
  }

  const inputBase =
    "w-full rounded-lg border px-4 py-3 text-sm outline-none transition-all focus:border-coral focus:ring-2 focus:ring-coral/20 input-glow transition-shadow duration-200";
  const inputOk = "border-gray-border";
  const inputErr = "border-red-500 ring-2 ring-red-500/20";

  if (status === "sent") {
    return (
      <div className="rounded-2xl shadow-sm bg-white p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
              style={{ animation: "checkDraw 0.5s ease 0.2s forwards" }}
            />
          </svg>
        </div>
        <p
          className="text-lg font-semibold text-navy"
          style={{ opacity: 0, animation: "pageEnter 0.3s ease 0.3s forwards" }}
        >
          Mensaje enviado correctamente
        </p>
        <p
          className="mt-2 text-sm text-gray-text"
          style={{ opacity: 0, animation: "pageEnter 0.3s ease 0.5s forwards" }}
        >
          Te responderé lo antes posible.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <p className="mb-4 text-xs font-medium text-gray-text">
          Información personal
        </p>
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-nombre" className="mb-1.5 block text-sm font-medium text-navy">
                Nombre<RequiredAsterisk />
              </label>
              <input
                id="contact-nombre"
                name="nombre"
                type="text"
                placeholder="Introduce tu nombre"
                onChange={handleChange("nombre")}
                className={`${inputBase} ${errors.nombre ? inputErr : inputOk}`}
              />
              {errors.nombre && (
                <p className="mt-1 text-xs text-red-500">{errors.nombre}</p>
              )}
            </div>
            <div>
              <label htmlFor="contact-apellido" className="mb-1.5 block text-sm font-medium text-navy">
                Apellido
              </label>
              <input
                id="contact-apellido"
                name="apellido"
                type="text"
                placeholder="Introduce tu apellido"
                className={`${inputBase} ${inputOk}`}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-navy">
                Email<RequiredAsterisk />
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="tu@email.com"
                onChange={handleChange("email")}
                className={`${inputBase} ${errors.email ? inputErr : inputOk}`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>
            <div>
              <label htmlFor="contact-telefono" className="mb-1.5 block text-sm font-medium text-navy">
                Teléfono (Opcional)
              </label>
              <input
                id="contact-telefono"
                name="telefono"
                type="tel"
                placeholder="Tu número de teléfono"
                className={`${inputBase} ${inputOk}`}
              />
            </div>
          </div>
        </div>
      </div>

      <hr className="border-gray-border" />

      <div>
        <p className="mb-4 text-xs font-medium text-gray-text">
          Tu mensaje
        </p>
        <div className="space-y-5">
          <div>
            <label htmlFor="contact-asunto" className="mb-1.5 block text-sm font-medium text-navy">
              Asunto<RequiredAsterisk />
            </label>
            <input
              id="contact-asunto"
              name="asunto"
              type="text"
              placeholder="¿Sobre qué quieres hablar?"
              onChange={handleChange("asunto")}
              className={`${inputBase} ${errors.asunto ? inputErr : inputOk}`}
            />
            {errors.asunto && (
              <p className="mt-1 text-xs text-red-500">{errors.asunto}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-mensaje" className="mb-1.5 block text-sm font-medium text-navy">
              Mensaje<RequiredAsterisk />
            </label>
            <textarea
              id="contact-mensaje"
              name="mensaje"
              rows={6}
              placeholder="Escribe tu mensaje aquí..."
              onChange={handleChange("mensaje")}
              className={`${inputBase} resize-y ${errors.mensaje ? inputErr : inputOk}`}
            />
            {errors.mensaje && (
              <p className="mt-1 text-xs text-red-500">{errors.mensaje}</p>
            )}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-press w-full rounded-lg bg-coral py-3.5 text-sm font-medium text-white transition-all duration-100 hover:bg-coral-hover disabled:opacity-60"
      >
        {status === "sending" ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Enviando...
          </span>
        ) : "Enviar mensaje"}
      </button>

      <p className="text-center text-xs text-gray-text">
        Al enviar, aceptas nuestra política de privacidad.
      </p>
    </form>
  );
}
