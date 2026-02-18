"use client";

import { useState, useRef } from "react";

interface FaqItemProps {
  question: string;
  answer: string;
}

export default function FaqItem({ question, answer }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="rounded-xl border border-gray-border bg-white">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left font-semibold text-navy transition-colors hover:text-navy/70"
        aria-expanded={isOpen}
      >
        {question}
        <svg
          className={`h-5 w-5 shrink-0 text-gray-text transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          style={{ transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)" }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      <div
        ref={contentRef}
        className="grid transition-[grid-template-rows] duration-300 ease-in-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className={`px-6 pb-5 text-sm leading-relaxed text-gray-text transition-opacity duration-200 ${isOpen ? "opacity-100" : "opacity-0"}`}>
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
}
