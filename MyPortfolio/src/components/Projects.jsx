import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <SectionWrapper id="projects" className="py-10 sm:py-12 lg:py-16">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Projects"
          title="Production-style backend systems"
          subtitle="Focused on secure APIs, role-based workflows, and performant data retrieval."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group rounded-2xl border border-cyan-100/10 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-cyan-300/40"
            >
              <a href={project.url} target="_blank" rel="noreferrer" className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold text-slate-100 transition hover:text-cyan-200">{project.title}</h3>
                <ArrowUpRight className="text-cyan-300 transition group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
              </a>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-full border border-cyan-300/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
                    {tech}
                  </span>
                ))}
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
                {project.highlights.map((item) => (
                  <li key={item} className="relative pl-4 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-300">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
