import { useEffect, useState } from "react";
import { useTypewriter } from "../hooks/use-typewriter";

const GREETING =
  "A lightweight, tray-first clipboard history manager for the desktop. Calicopy watches your clipboard, keeps every text entry on your machine, and lets you paste any earlier entry back into the app you were using with one click. Optional AI actions can translate, polish, or summarize an entry.";

const EMAIL = "janeokchen@163.com";

export function Hero() {
  const [actionsVisible, setActionsVisible] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const { displayed, done } = useTypewriter(GREETING);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActionsVisible(true);
      return;
    }
    const timeoutId = window.setTimeout(() => setActionsVisible(true), 400);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (copyState === "idle") return;
    const timeoutId = window.setTimeout(() => setCopyState("idle"), 2200);
    return () => window.clearTimeout(timeoutId);
  }, [copyState]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  const contactLabel =
    copyState === "copied"
      ? "Copied to clipboard"
      : copyState === "failed"
        ? "Copy failed"
        : "Reach us";

  return (
    <main
      id="top"
      className="relative z-[2] flex h-[100svh] min-h-[480px] flex-col justify-end overflow-hidden px-5 pb-[calc(2.5rem+env(safe-area-inset-bottom))] sm:px-8 md:justify-center md:px-10 md:pb-0 lg:px-14"
    >
      <section
        className="hero-content relative z-10 w-full max-w-[650px] lg:max-w-[560px]"
        aria-labelledby="hero-heading"
      >
        {/* <p className="aria-copy pointer-events-none mb-5 select-none text-[clamp(17px,1.8vw,22px)] leading-[1.32] font-normal sm:mb-6">
          <span id="hero-heading" className="sr-only">
            Hey there, meet A.R.I.A. {INTRO}
          </span>
          <span aria-hidden="true">Hey there, meet A.R.I.A,</span>
          <br aria-hidden="true" />
          <span aria-hidden="true">{INTRO}</span>
        </p> */}

        <p
          className="relative mb-5 max-w-[600px] text-[clamp(18px,2.1vw,26px)] leading-[1.35] font-normal text-white sm:mb-6"
          aria-live="off"
        >
          {/* 用完整文案占位锁定高度，避免打字机逐字显示时反复撑高引发 CLS */}
          <span className="invisible block" aria-hidden="true">
            {GREETING}
          </span>
          <span className="absolute inset-0" aria-hidden="true">
            {displayed}
            {!done && <span className="type-cursor" aria-hidden="true" />}
          </span>
          <span className="sr-only">{GREETING}</span>
        </p>

        <div
          className={`hero-actions flex flex-wrap items-center gap-y-1 ${actionsVisible ? "is-visible" : ""}`}
        >
          <a
            className="pill pill-download"
            href="#"
            aria-label="Download Calicopy"
          >
            DOWNLOAD
          </a>
          <button
            className="pill pill-contact"
            type="button"
            onClick={copyEmail}
            aria-label={`${contactLabel}: ${EMAIL}`}
          >
            <span>
              {contactLabel}:{" "}
              <span className="underline underline-offset-2">{EMAIL}</span>
            </span>
            <svg
              viewBox="0 0 16 16"
              className="h-3 w-3"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="5.25"
                y="2.25"
                width="8.5"
                height="10"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <path
                d="M10.75 12.25v1.5a1 1 0 0 1-1 1h-7.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h2"
                stroke="currentColor"
                strokeWidth="1.25"
              />
            </svg>
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copyState === "copied"
              ? `${EMAIL} copied to clipboard.`
              : copyState === "failed"
                ? `Copy failed. You can email ${EMAIL}.`
                : ""}
          </span>
        </div>
      </section>
    </main>
  );
}
