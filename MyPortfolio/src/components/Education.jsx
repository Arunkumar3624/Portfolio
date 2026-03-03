import { GraduationCap, Medal } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";
import { certifications, education } from "../data/portfolioData";

export default function Education() {
  return (
    <SectionWrapper id="education" className="py-10 sm:py-12 lg:py-16">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation and continuous learning"
          subtitle="Strong engineering fundamentals with consistent practical application in software systems."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-cyan-100/10 bg-slate-900/50 p-5">
            <div className="mb-4 flex items-center gap-3">
              <GraduationCap size={20} className="text-cyan-300" />
              <h3 className="text-lg font-semibold text-slate-100">Education</h3>
            </div>
            {education.map((item) => (
              <div key={item.degree} className="rounded-lg border border-cyan-100/10 bg-slate-950/40 p-4">
                <p className="font-medium text-slate-100">{item.degree}</p>
                <p className="mt-1 text-sm text-slate-300">{item.timeline}</p>
                <p className="mt-1 text-sm text-cyan-300">{item.score}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-cyan-100/10 bg-slate-900/50 p-5">
            <div className="mb-4 flex items-center gap-3">
              <Medal size={20} className="text-cyan-300" />
              <h3 className="text-lg font-semibold text-slate-100">Certifications</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-300">
              {certifications.map((item) => (
                <li key={item} className="rounded-lg border border-cyan-100/10 bg-slate-950/40 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
