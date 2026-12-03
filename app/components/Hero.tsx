"use client";

import { motion } from "framer-motion";
import { Sticker } from "./Sticker";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-6xl flex-col items-center gap-14 px-6 pb-24 pt-12 md:flex-row md:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="min-w-0 flex-[2]"
      >
        <p className="section-label mb-5">01 / hello</p>
        <h1 className="mb-6 font-display text-[38px] font-bold leading-[1.12] tracking-tight md:text-5xl lg:text-[60px]">
          Hi, I&apos;m Suha. I build full-stack apps that{" "}
          <span className="box-decoration-clone rounded-md bg-butter px-2">
            actually help people.
          </span>
        </h1>
        <p className="mb-7 max-w-xl text-lg text-navy-soft md:text-[19px]">
          Computer Science (Software Engineering) at Trent University. React on
          the front, APIs and databases behind it, and lately RAG pipelines that
          keep AI answers grounded. Most of what I build is for women&apos;s
          health.
        </p>

        <div className="mb-8 flex flex-wrap gap-2.5">
          <Sticker color="coral" tilt={-2}>
            React + Next.js
          </Sticker>
          <Sticker color="navy" tilt={1.5}>
            AI / RAG
          </Sticker>
          <Sticker color="butter" tilt={-1}>
            APIs + databases
          </Sticker>
          <Sticker color="outline" tilt={2}>
            UI design
          </Sticker>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a href="#work" className="btn-primary">
            See my work →
          </a>
          <a
            href="/Suha_Qazi_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Resume
          </a>
          <span className="ml-2 inline-flex items-center gap-2 text-sm text-navy-soft">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#2A9D8F]"
              aria-hidden="true"
            />
            Graduating May 2027 · open to new grad roles
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, rotate: 0 }}
        animate={{ opacity: 1, rotate: 3 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative w-[280px] flex-shrink-0 bg-white px-3.5 pb-4 pt-3.5 shadow-[0_10px_30px_rgba(30,58,95,0.15)] md:w-[300px]"
      >
        <div
          className="absolute -top-3.5 left-1/2 h-[26px] w-24 -translate-x-1/2 -rotate-[4deg] bg-coral/55"
          aria-hidden="true"
        />
        <img
          src="/images/profile1.jpeg"
          alt="Suha Qazi"
          className="h-[320px] w-full object-cover md:h-[340px]"
        />
        <p className="mt-2.5 text-center font-hand text-2xl">
          GTA / Peterborough, ON
        </p>
      </motion.div>
    </section>
  );
}
