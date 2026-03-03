import { motion } from "framer-motion";
import { Braces, Database, Layers, Wrench } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";
import { skills } from "../data/portfolioData";

const icons = {
  Languages: Braces,
  Frameworks: Layers,
  Databases: Database,
  "Practices & Tools": Wrench
};

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="py-10 sm:py-12 lg:py-16">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills with execution depth"
          subtitle="Balanced across backend architecture, database design, API security, and frontend integration."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {skills.map((group) => {
            const Icon = icons[group.category] || Wrench;
            return (
              <div key={group.category} className="rounded-xl border border-cyan-200/10 bg-slate-900/50 p-5">
                <div className="mb-4 flex items-center gap-3">
                  <Icon size={18} className="text-cyan-300" />
                  <h3 className="text-base font-semibold text-slate-100">{group.category}</h3>
                </div>
                <div className="space-y-4">
                  {group.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm text-slate-200">{skill.name}</span>
                        <span className="text-xs font-medium text-cyan-300">{skill.level}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
