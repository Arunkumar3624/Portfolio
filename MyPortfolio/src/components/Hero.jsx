import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { developer } from "../data/portfolioData";
import profileImage from "../Mypic/hi.jpeg";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[length:200%_200%] bg-gradient-to-br from-sky-500/20 via-cyan-500/10 to-blue-600/20 blur-3xl animate-gradient-shift" />
        <div className="absolute inset-0 grid-background opacity-45" />
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="glass-card relative overflow-hidden p-8 sm:p-10 lg:p-14">
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
                <MapPin size={14} /> {developer.location}
              </p>
              <h1 className="max-w-3xl text-3xl font-bold leading-tight text-slate-100 sm:text-5xl lg:text-6xl">
                Building secure backend systems and scalable full-stack products.
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">{developer.summary}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  View Projects <ArrowRight size={16} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-slate-900/50 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/50 hover:text-cyan-200"
                >
                  Contact Me <Download size={16} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="mx-auto lg:mx-0"
            >
              <div className="relative h-48 w-48 rounded-full border border-cyan-200/20 bg-slate-900/40 p-1 shadow-glass sm:h-56 sm:w-56 lg:h-64 lg:w-64">
                <img
                  src={profileImage}
                  alt="Arunkumar P"
                  className="h-full w-full rounded-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-cyan-300/30 ring-offset-2 ring-offset-transparent" />
              </div>
            </motion.div>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 right-24 h-28 w-28 rounded-full bg-sky-400/20 blur-2xl" />
        </div>
      </div>
    </section>
  );
}
