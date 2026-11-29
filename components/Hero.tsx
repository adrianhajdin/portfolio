"use client";

import { useEffect, useState } from "react";
import { FaLocationArrow, FaUserSecret } from "react-icons/fa6";

import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import TypingHeading from "./ui/TypingHeading";

const Hero = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    if (open) document.addEventListener("keydown", onKey);

    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="pb-20 pt-36">
      {/**
       *  UI: Spotlights
       *  Link: https://ui.aceternity.com/components/spotlight
       */}
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="#34D399"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      {/**
       *  UI: grid
       *  change bg color to bg-black-100 and reduce grid color from
       *  0.2 to 0.03
       */}
      <div
        className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]
       absolute top-0 left-0 flex items-center justify-center"
      >
        {/* Radial gradient for the container to give a faded look */}
        <div
          // chnage the bg to bg-black-100, so it matches the bg color and will blend in
          className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100
         bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      <div className="relative z-10 my-20 flex flex-col items-center justify-center">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[46rem] flex flex-col items-center justify-center">
          <p className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80">
            Cyber Security & Digital Forensics
          </p>

          <TypingHeading className="text-[40px] leading-tight md:text-5xl lg:text-6xl" />

          <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
            Hi! I&apos;m Tlhalefang, a Cyber Security and Forensics Analyst.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto md:mt-10">
            <a href="#about" className="w-full md:w-auto">
              <MagicButton
                title="Show my work"
                icon={<FaLocationArrow />}
                position="right"
                otherClasses="!mt-0"
              />
            </a>

            <button
              className="relative inline-flex items-center gap-2 rounded-lg p-2 text-sm font-medium text-white bg-slate-950 px-7 backdrop-blur-3xl font-medium text-white hover:bg-emerald-700 md:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  className="shrink-0"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <g fill="none">
                    <path fill="currentColor" d="M3.8 13.02V9.5c0-3.46 0-5.19 1.01-6.32l.32-.32c1.12-1.02 2.85-1.04 6.31-1.07c.88-.01 1.32-.02 1.6.24l.09.08c.26.28.26.72.26 1.6v.84c0 1.89 0 2.83.58 3.41c.59.59 1.53.59 3.42.59h.75c.94 0 1.41 0 1.7.3c.3.29.3.76.3 1.7v2.48z" opacity=".2" />
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.8 12.71V9.1c0-3.13 0-4.69.83-5.77a4 4 0 0 1 .75-.74c1.07-.82 2.63-.82 5.76-.82c1.35 0 2.03 0 2.66.2l.48.2c.6.3 1.07.78 2.04 1.74l.84.84l.56.55c1.2 1.16 1.79 1.74 2.1 2.49c.32.74.32 1.57.32 3.24v1.7" />
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13.19 2.27V4.7c0 1.9 0 2.84.58 3.42c.59.59 1.53.59 3.42.59h2.44m-6.39 6.98l1.97 5.58c.24.67.36 1 .57 1s.33-.33.56-1l1.98-5.58m-7.88.36a3.3 3.3 0 1 0 0 5.9" />
                  </g>
                </svg]
                Download CV
              </button>

            <MagicButton
              title="Meet the hacker"
              icon={<FaUserSecret />}
              position="right"
              handleClick={() => setOpen(true)}
              otherClasses="!mt-0"
            />
          </div>


        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Meet the hacker"
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl border border-emerald-400/20 bg-[#04071D] p-6 md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-lg text-white/70 transition hover:border-emerald-400/40 hover:text-emerald-400"
            >
              ✕
            </button>

            <a
              href="/Tlhalefang_Ntshilane_CV.pdf"
              className="w-full md:w-auto mt-4 md:mt-0 text-center text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg p-2 download"
              download
            >
              Download CV
            </a>

            <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:gap-8">
              <img
                src="/tlhalefang-hero.png"
                alt="Tlhalefang Ntshilane"
                className="w-[180px] shrink-0 rounded-xl drop-shadow-[0_0_40px_rgba(52,211,153,0.25)] md:w-[240px]"
              />

              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-white md:text-2xl">
                  Tlhalefang Ntshilane
                </h3>
                <p className="mt-1 text-sm text-emerald-400">
                  Cyber Security &amp; Digital Forensics Analyst
                </p>

                <p className="mt-4 text-sm leading-relaxed text-white-200 md:text-base">
                  I investigate incidents, recover evidence and document every
                  step so anyone can follow it. I also build and ship full stack
                  web apps from first line to deploy.
                </p>

                <p className="mt-3 text-sm leading-relaxed text-white-200 md:text-base">
                  Currently open to junior SOC, incident response and forensics
                  roles.
                </p>

                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-6 inline-flex items-center gap-2 text-sm text-emerald-400"
                >
                  Let&apos;s talk <FaLocationArrow />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;
