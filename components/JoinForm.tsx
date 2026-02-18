"use client";

import { useState, type FormEvent } from "react";

const steps = [
  { number: 1, label: "Info Personal" },
  { number: 2, label: "Metas" },
  { number: 3, label: "Motivación" },
];

export default function JoinForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      return;
    }
    setStatus("sending");
    // TODO: wire up form submission
    setTimeout(() => setStatus("sent"), 1000);
  }

  if (status === "sent") {
    return (
      <div className="text-center py-8">
        <p className="text-lg font-semibold text-navy">
          Solicitud enviada correctamente
        </p>
        <p className="mt-2 text-sm text-gray-text">
          Revisaremos tu solicitud y te contactaremos pronto.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Step indicator */}
      <div className="mb-8 flex items-center justify-between">
        {steps.map((step, i) => (
          <div key={step.number} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                  step.number <= currentStep
                    ? "bg-navy text-white"
                    : "bg-gray-bg text-gray-text"
                }`}
              >
                {step.number}
              </div>
              <span className="mt-1.5 text-sm font-medium text-gray-text">{step.label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className="relative mx-2 h-1 flex-1 overflow-hidden rounded-full bg-gray-border">
                <div
                  className={`absolute inset-y-0 left-0 rounded-full bg-navy transition-all duration-300 ${
                    step.number < currentStep ? "w-full" : "w-0"
                  }`}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {currentStep === 1 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="join-nombre" className="mb-1.5 block text-sm font-medium text-navy">
                  Nombre
                </label>
                <input
                  id="join-nombre"
                  type="text"
                  required
                  placeholder="Tu nombre"
                  className="w-full rounded-lg border border-gray-border px-4 py-3 text-sm outline-none transition-colors focus:border-navy"
                />
              </div>
              <div>
                <label htmlFor="join-apellidos" className="mb-1.5 block text-sm font-medium text-navy">
                  Apellidos
                </label>
                <input
                  id="join-apellidos"
                  type="text"
                  required
                  placeholder="Tus apellidos"
                  className="w-full rounded-lg border border-gray-border px-4 py-3 text-sm outline-none transition-colors focus:border-navy"
                />
              </div>
            </div>
            <div>
              <label htmlFor="join-email" className="mb-1.5 block text-sm font-medium text-navy">
                Email
              </label>
              <input
                id="join-email"
                type="email"
                required
                placeholder="tu@email.com"
                className="w-full rounded-lg border border-gray-border px-4 py-3 text-sm outline-none transition-colors focus:border-navy"
              />
            </div>
          </>
        )}

        {currentStep === 2 && (
          <>
            <div>
              <label htmlFor="join-objetivo" className="mb-1.5 block text-sm font-medium text-navy">
                &iquest;Cuál es tu objetivo principal?
              </label>
              <input
                id="join-objetivo"
                type="text"
                required
                placeholder="Ej: Ampliar mi red de contactos profesionales"
                className="w-full rounded-lg border border-gray-border px-4 py-3 text-sm outline-none transition-colors focus:border-navy"
              />
            </div>
            <div>
              <label htmlFor="join-sector" className="mb-1.5 block text-sm font-medium text-navy">
                &iquest;En qué sector trabajas?
              </label>
              <input
                id="join-sector"
                type="text"
                required
                placeholder="Ej: Tecnología, Consultoría, Marketing..."
                className="w-full rounded-lg border border-gray-border px-4 py-3 text-sm outline-none transition-colors focus:border-navy"
              />
            </div>
          </>
        )}

        {currentStep === 3 && (
          <div>
            <label htmlFor="join-motivacion" className="mb-1.5 block text-sm font-medium text-navy">
              &iquest;Por qué quieres unirte a esta comunidad?
            </label>
            <textarea
              id="join-motivacion"
              rows={5}
              required
              placeholder="Cuéntanos qué te motiva..."
              className="w-full resize-y rounded-lg border border-gray-border px-4 py-3 text-sm outline-none transition-colors focus:border-navy"
            />
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep - 1)}
              className="w-full rounded-lg border border-gray-border px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-gray-bg sm:w-auto"
            >
              ATRÁS
            </button>
          )}
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-lg bg-navy px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-navy-light disabled:opacity-60 sm:w-auto"
          >
            {currentStep < 3
              ? "SIGUIENTE"
              : status === "sending"
                ? "ENVIANDO..."
                : "ENVIAR SOLICITUD"}
          </button>
        </div>
      </form>
    </div>
  );
}
