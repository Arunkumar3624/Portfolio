import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";
import { developer } from "../data/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({
    from_name: "",
    reply_to: "",
    message: ""
  });
  const [status, setStatus] = useState({ loading: false, success: "", error: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, success: "", error: "" });

    if (!formData.from_name || !formData.reply_to || !formData.message) {
      setStatus({ loading: false, success: "", error: "Please fill all fields." });
      return;
    }

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.from_name,
          reply_to: formData.reply_to,
          message: formData.message,
          to_name: developer.name
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus({ loading: false, success: "Message sent successfully.", error: "" });
      setFormData({ from_name: "", reply_to: "", message: "" });
    } catch {
      setStatus({
        loading: false,
        success: "",
        error: "Failed to send message. Please try again."
      });
    }
  };

  return (
    <SectionWrapper id="contact" className="py-10 sm:py-12 lg:py-16">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Contact"
          title="Let us build something robust"
          subtitle="Open to backend, API, and full-stack opportunities where quality architecture and execution matter."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-cyan-100/10 bg-slate-900/55 p-5">
            <div className="space-y-4 text-sm text-slate-300">
              <p className="flex items-center gap-3"><MapPin size={16} className="text-cyan-300" /> {developer.location}</p>
              <p className="flex items-center gap-3"><Phone size={16} className="text-cyan-300" /> {developer.phone}</p>
              <a href={`mailto:${developer.email}`} className="flex items-center gap-3 transition hover:text-cyan-300"><Mail size={16} className="text-cyan-300" /> {developer.email}</a>
              <a href={developer.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-cyan-300"><Linkedin size={16} className="text-cyan-300" /> LinkedIn Profile</a>
              <a href={developer.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-cyan-300"><Github size={16} className="text-cyan-300" /> GitHub Profile</a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-xl border border-cyan-100/10 bg-slate-900/55 p-5">
            <div className="grid gap-3">
              <input
                type="text"
                name="from_name"
                value={formData.from_name}
                onChange={handleChange}
                placeholder="Your Name"
                className="rounded-lg border border-cyan-100/15 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
              />
              <input
                type="email"
                name="reply_to"
                value={formData.reply_to}
                onChange={handleChange}
                placeholder="Your Email"
                className="rounded-lg border border-cyan-100/15 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
              />
              <textarea
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className="rounded-lg border border-cyan-100/15 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
              />
              <button
                type="submit"
                disabled={status.loading}
                className="rounded-lg bg-gradient-to-r from-cyan-500 to-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                {status.loading ? "Sending..." : "Send Message"}
              </button>
              {status.success ? <p className="text-sm text-emerald-300">{status.success}</p> : null}
              {status.error ? <p className="text-sm text-rose-300">{status.error}</p> : null}
            </div>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
