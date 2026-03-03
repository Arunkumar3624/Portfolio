import { Code2, Database, Server, ShieldCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";
import { developer, languages } from "../data/portfolioData";

const strengths = [
  {
    icon: Server,
    title: "Backend Engineering",
    text: "Designing reliable, production-grade APIs with clean architecture and secure flows."
  },
  {
    icon: Database,
    title: "Data Systems",
    text: "Building normalized SQL schemas and document strategies with optimized query performance."
  },
  {
    icon: ShieldCheck,
    title: "Security & Access",
    text: "Implementing JWT auth and RBAC models for safe role-based operations."
  },
  {
    icon: Code2,
    title: "Full-Stack Delivery",
    text: "Collaborating across frontend and backend to ship complete products rapidly."
  }
];

export default function About() {
  return (
    <SectionWrapper id="about" className="py-10 sm:py-12 lg:py-16">
      <div className="section-wrap">
        <SectionHeading eyebrow="About" title="Architecting systems, not just screens." subtitle={developer.summary} />
        <div className="grid gap-4 md:grid-cols-2">
          {strengths.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-cyan-200/10 bg-slate-900/50 p-5 transition hover:border-cyan-300/40 hover:bg-slate-900/70">
              <Icon size={20} className="text-cyan-300" />
              <h3 className="mt-3 text-lg font-semibold text-slate-100">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-300 sm:text-base">
          Languages: <span className="font-medium text-slate-100">{languages.join(" | ")}</span>
        </p>
      </div>
    </SectionWrapper>
  );
}
