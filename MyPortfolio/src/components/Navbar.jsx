import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { developer, navLinks } from "../data/portfolioData";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-100/10 bg-slate-950/60 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="text-lg font-semibold tracking-tight text-slate-100">
          <span className="gradient-text">Arunkumar</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href={developer.github} target="_blank" rel="noreferrer" className="rounded-full border border-cyan-100/15 p-2 text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-300">
            <Github size={16} />
          </a>
          <a href={developer.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-cyan-100/15 p-2 text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-300">
            <Linkedin size={16} />
          </a>
          <a href={`mailto:${developer.email}`} className="rounded-full border border-cyan-100/15 p-2 text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-300">
            <Mail size={16} />
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg border border-cyan-100/15 p-2 text-slate-100 md:hidden"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-cyan-100/10 bg-slate-950/95 px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-cyan-500/10 hover:text-cyan-300"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
