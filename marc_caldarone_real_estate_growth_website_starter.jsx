import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, TrendingUp, Shield, Building2, Briefcase, Megaphone, Phone, Mail, MapPin, Calendar, Sparkles } from "lucide-react";

/**
 * Canvas-safe React file
 * - Removes shadcn/ui imports (Button, Card, etc.) and replaces with lightweight local components
 * - No Next.js-specific imports
 * - Works in the canvas preview without extra setup
 *
 * NOTE about the headshot:
 *   The <img src="/77.jpeg" /> will work once the image is placed at the web root in your deployment (e.g., Next.js /public/77.jpeg).
 *   In canvas, the preview may not have that file, but the site will still run.
 */

// Lightweight UI primitives
const Button = ({ className = "", size = "md", children, ...props }) => (
  <button
    {...props}
    className={[
      "inline-flex items-center justify-center font-semibold bg-indigo-600 text-white",
      "hover:bg-indigo-700 transition-colors",
      "rounded-2xl shadow-sm",
      size === "lg" ? "px-5 py-3 text-base" : size === "sm" ? "px-3 py-2 text-sm" : "px-4 py-2 text-sm",
      className,
    ].join(" ")}
  >
    {children}
  </button>
);

const Card = ({ className = "", children }) => (
  <div className={["bg-white border border-gray-200 rounded-2xl", "shadow-sm", className].join(" ")}>{children}</div>
);
const CardHeader = ({ className = "", children }) => (
  <div className={["p-6", className].join(" ")}>{children}</div>
);
const CardTitle = ({ className = "", children }) => (
  <h3 className={["text-xl font-bold text-gray-900", className].join(" ")}>{children}</h3>
);
const CardContent = ({ className = "", children }) => (
  <div className={["px-6 pb-6", className].join(" ")}>{children}</div>
);

// Helper animation presets
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
  viewport: { once: true, amount: 0.2 },
};

const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div className="text-center mb-10">
    {eyebrow && (
      <motion.div {...fadeUp} className="text-sm font-semibold tracking-widest uppercase text-indigo-500">
        {eyebrow}
      </motion.div>
    )}
    <motion.h2 {...fadeUp} className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p {...fadeUp} className="mt-3 max-w-2xl mx-auto text-base md:text-lg text-gray-600">
        {subtitle}
      </motion.p>
    )}
  </div>
);

function Nav() {
  const links = [
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#results", label: "Results" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-indigo-600 grid place-items-center shadow-sm">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="font-extrabold tracking-tight text-gray-900">Marc Caldarone</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-gray-700 hover:text-gray-900">
              {l.label}
            </a>
          ))}
          <a href="#contact">
            <Button className="rounded-2xl">Book a Call</Button>
          </a>
        </nav>
        <a href="#contact" className="md:hidden">
          <Button size="sm" className="rounded-xl">Contact</Button>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-amber-50" />
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-200 blur-3xl opacity-40" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-amber-200 blur-3xl opacity-40" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <motion.div {...fadeUp} className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold bg-white/80 border border-gray-200 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-indigo-500" /> Leadership • Recruiting • Growth
            </motion.div>
            <motion.h1 {...fadeUp} className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 max-w-4xl">
              Helping real estate businesses grow—
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-amber-600"> sustainably and profitably</span>
            </motion.h1>
            <motion.p {...fadeUp} className="mt-6 text-lg md:text-xl text-gray-700 max-w-2xl">
              Since 2000, I’ve led market centers and teams to higher productivity, stronger recruiting and retention, and diversified revenue—across Northern Westchester, Putnam, Dutchess, and Connecticut.
            </motion.p>
            <motion.div {...fadeUp} className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a href="#contact"><Button size="lg" className="rounded-2xl">Schedule a Conversation</Button></a>
              <a href="#services" className="text-sm font-semibold text-gray-800 hover:text-gray-900">Explore Services →</a>
            </motion.div>
          </div>
          <motion.div {...fadeUp} className="relative">
            <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-amber-600 p-[1px] shadow-lg">
              <div className="rounded-3xl bg-white p-2">
                <img src="/77.jpeg" alt="Marc Caldarone Headshot" className="rounded-2xl object-cover w-full h-auto" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const items = [
    { icon: <TrendingUp className="h-5 w-5" />, title: "Agent Growth & Recruiting", desc: "Systems, scripts, and coaching to attract the right agents—and help them perform in today’s market." },
    { icon: <Shield className="h-5 w-5" />, title: "Operational Excellence", desc: "Accountability rhythms, training calendars, and metrics that translate to per‑agent productivity." },
    { icon: <Briefcase className="h-5 w-5" />, title: "Revenue Channel Design", desc: "Mortgage, insurance, and title integration—structured for compliance and win‑win value." },
    { icon: <Building2 className="h-5 w-5" />, title: "Property Management Integration", desc: "Absorb or build PM operations with clear P&L models, service levels, and growth plans." },
    { icon: <Megaphone className="h-5 w-5" />, title: "Speaking & Workshops", desc: "Market-ready playbooks for recruiting, retention, and leadership culture." },
    { icon: <Users className="h-5 w-5" />, title: "Homeowner Advisory (Non‑Listing)", desc: "Consulting for homeowners seeking guidance without listing representation." },
  ];
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="What I Do" title="Strategy + execution for sustainable growth" subtitle="I blend hands‑on leadership with clear, repeatable systems—so improvements stick long after the kickoff." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div key={i} {...fadeUp}>
              <Card className="rounded-2xl shadow-sm">
                <CardHeader className="flex flex-row items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-700 grid place-items-center">{item.icon}</div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-gray-600 -mt-2 pb-6">{item.desc}</CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div {...fadeUp}>
          <SectionTitle eyebrow="About Marc" title="Operator, coach, and growth partner" subtitle="Licensed since 2000 • Led market centers since 2005 • CEO/Team Leader at Keller Williams Realty Partners & Mid Hudson. Passionate about building businesses—and the people inside them." />
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3"><span className="mt-1 text-indigo-600">•</span> Built training calendars that mirror market needs and lift per‑agent productivity in down cycles.</li>
            <li className="flex items-start gap-3"><span className="mt-1 text-indigo-600">•</span> Integrates mortgage, insurance, title, and property management with compliance‑first frameworks.</li>
            <li className="flex items-start gap-3"><span className="mt-1 text-indigo-600">•</span> Board member, Dare Greatly Foundation; NYC Marathon runner for Susan G. Komen.</li>
          </ul>
        </motion.div>
        <motion.div {...fadeUp} className="relative">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-amber-600 p-[1px] shadow-lg">
            <div className="rounded-3xl bg-white p-6">
              <img src="/77.jpeg" alt="Marc Caldarone Headshot" className="rounded-2xl object-cover w-full h-auto" />
              <div className="grid grid-cols-2 gap-4 mt-6">
                {[
                  { label: "Leadership", value: "Hands‑on" },
                  { label: "Style", value: "Direct & supportive" },
                  { label: "Focus", value: "People + P&L" },
                  { label: "Edge", value: "Systems that stick" },
                ].map((s, i) => (
                  <div key={i} className="rounded-2xl border border-gray-200 p-4">
                    <div className="text-sm uppercase tracking-widest text-gray-500">{s.label}</div>
                    <div className="text-xl font-extrabold text-gray-900 mt-1">{s.value}</div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-gray-600 text-sm">Based in New York • Serving Northern Westchester, Putnam, Dutchess & Connecticut</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Results() {
  const items = [
    { title: "Recruiting Pipeline", points: ["Built target lists, scripts, and cadence for consistent agent conversations", "Improved show‑up rates with value‑forward outreach"] },
    { title: "Productivity Lift", points: ["Training calendar mapped to local market data", "Accountability rhythms that agents actually adopt"] },
    { title: "New Revenue Channels", points: ["Rolled out compliant mortgage/insurance/title structures", "Designed PM absorption playbooks and P&L models"] },
  ];
  return (
    <section id="results" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Outcomes" title="Practical wins that compound" subtitle="Every engagement ends with simple playbooks your team can keep running." />
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div key={i} {...fadeUp}>
              <Card className="rounded-2xl shadow-sm h-full">
                <CardHeader><CardTitle>{item.title}</CardTitle></CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-gray-700">
                    {item.points.map((p, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-6">Examples are representative; specific results depend on market conditions and execution.</p>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    { quote: "Marc brings clarity fast. He tightened our recruiting message and gave our leaders a cadence we still use.", name: "Team Leader, NY" },
    { quote: "The training calendar matched our market perfectly. Agents showed up—and production followed.", name: "Broker Owner, CT" },
    { quote: "We added mortgage and insurance the right way—compliant, clean, and valuable for clients.", name: "Operating Principal" },
  ];
  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Social Proof" title="What partners say" />
        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <motion.figure key={i} {...fadeUp} className="rounded-2xl bg-white p-6 border border-gray-200 shadow-sm">
              <blockquote className="text-gray-800 leading-relaxed">“{q.quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-gray-600">— {q.name}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const message = form.querySelector('textarea').value.trim();
    const subject = encodeURIComponent(`Website inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:marcc@optonline.net?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Next Step" title="Let’s talk about your goals" subtitle="Tell me a bit about where you are and what you want to build. I’ll reply with a few time options." />
        <div className="grid md:grid-cols-2 gap-8">
          <motion.form {...fadeUp} onSubmit={handleSubmit} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Name</label>
                <input required type="text" className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Email</label>
                <input required type="email" className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Message</label>
                <textarea rows={5} className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="What would make this engagement a big win?" />
              </div>
              <Button type="submit" className="rounded-2xl">{sent ? "Thanks! I’ll be in touch" : "Send Message"}</Button>
              <p className="text-xs text-gray-500">Prefer email? <a className="underline" href="mailto:marcc@optonline.net">marcc@optonline.net</a></p>
            </div>
          </motion.form>
          <motion.div {...fadeUp} className="rounded-2xl border border-gray-200 bg-slate-50 p-6">
            <h3 className="text-lg font-bold text-gray-900">Direct</h3>
            <ul className="mt-4 space-y-3 text-gray-700">
              <li className="flex items-center gap-3"><Phone className="h-4 w-4" /><span>(555) 555‑5555</span></li>
              <li className="flex items-center gap-3"><Mail className="h-4 w-4" /><a className="underline" href="mailto:marcc@optonline.net">marcc@optonline.net</a></li>
              <li className="flex items-center gap-3"><MapPin className="h-4 w-4" /><span>Northern Westchester • Putnam • Dutchess • CT</span></li>
              <li className="flex items-center gap-3"><Calendar className="h-4 w-4" /><span>Advisory • Fractional • Workshops</span></li>
            </ul>
            <div className="mt-6 rounded-2xl bg-white p-4 border border-gray-200">
              <p className="text-sm text-gray-700">Want a faster start? Include your biggest constraint and a recent metric (e.g., monthly recruiting conversations or per-agent production). I’ll tailor suggestions to your realities.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} Marc Caldarone. All rights reserved.</p>
        <div className="text-sm text-gray-600 flex items-center gap-3">
          <span>Keller Williams Realty Partners • Mid Hudson</span>
          <span className="text-gray-300">|</span>
          <a className="underline" href="#contact">Book a call</a>
        </div>
      </div>
    </footer>
  );
}

export default function Website() {
  return (
    <div className="min-h-screen text-gray-900">
      <Nav />
      <Hero />
      <Services />
      <About />
      <Results />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
