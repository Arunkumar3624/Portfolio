import { developer } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-cyan-100/10 py-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} {developer.name}. All rights reserved.</p>
        <p className="text-slate-500">Built with React, TailwindCSS, and Framer Motion.</p>
      </div>
    </footer>
  );
}
