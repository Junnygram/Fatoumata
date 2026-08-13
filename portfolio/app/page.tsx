import Link from "next/link";
import { 
  Radio, 
  Cloud, 
  MapPin, 
  Mail, 
  Phone, 
  ArrowUpRight, 
  FileText, 
  Cpu, 
  Workflow, 
  Database, 
  BookOpen, 
  Globe 
} from "lucide-react";
import { Linkedin } from "@/components/icons";
import InteractiveValidation from "@/components/InteractiveValidation";
import StatCounter from "@/components/StatCounter";
import ContactForm from "@/components/ContactForm";
import CredentialsSection from "@/components/CredentialsSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500/30">
      {/* Floating grid backgrounds */}
      <div className="absolute inset-0 grid-bg opacity-[0.25] pointer-events-none z-0"></div>
      <div className="absolute inset-0 grid-bg-fine opacity-[0.1] pointer-events-none z-0"></div>

      {/* Ambient background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full filter blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/5 rounded-full filter blur-[150px] pointer-events-none"></div>

      {/* Header Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="#" className="flex items-center gap-2 group">
            <div className="p-1.5 bg-indigo-600 rounded-lg text-white group-hover:bg-indigo-500 transition-colors">
              <Radio className="w-4 h-4 animate-pulse" />
            </div>
            <span className="font-mono text-sm font-bold tracking-tight text-white">
              FND.TELECOM
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wider uppercase text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#stats" className="hover:text-white transition-colors">Impact</a>
            <a href="#project" className="hover:text-white transition-colors">Featured Project</a>
            <a href="#validation" className="hover:text-white transition-colors">Workflow</a>
            <a href="#credentials" className="hover:text-white transition-colors">Documents</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>
          <div>
            <a
              href="#contact"
              className="inline-flex h-9 items-center justify-center rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.25)]"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="about" className="relative mx-auto max-w-6xl px-6 pt-20 pb-16 md:pt-32 md:pb-24 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Info column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Available for Co-op & Internships</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Fatoumata Nene Diallo
              </h1>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent w-fit">
                M.Sc. Networks & Telecommunications — Cloud Computing
              </h2>
            </div>

            <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl">
              Specialized in engineering and optimizing next-generation radio configurations (4G/5G) and cloud network integrations. Combining analytical precision, propagation simulations, and cloud scaling to design robust telecom infrastructure.
            </p>

            <div className="flex flex-wrap gap-4 text-xs font-mono text-zinc-500 pt-2">
              <div className="flex items-center gap-1.5 bg-zinc-900/40 border border-zinc-900 px-3 py-2 rounded-xl">
                <MapPin className="w-4 h-4 text-zinc-400" />
                <span>Toronto, ON, Canada</span>
              </div>
              <a 
                href="mailto:FatoumataNene.Diallo@georgebrown.ca"
                className="flex items-center gap-1.5 bg-zinc-900/40 border border-zinc-900 px-3 py-2 rounded-xl hover:border-indigo-500/30 hover:text-zinc-300 transition-all"
              >
                <Mail className="w-4 h-4 text-zinc-400" />
                <span>FatoumataNene.Diallo@georgebrown.ca</span>
              </a>
              <a 
                href="https://linkedin.com/in/fatoumata-nene-diallo"
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-zinc-900/40 border border-zinc-900 px-3 py-2 rounded-xl hover:border-indigo-500/30 hover:text-zinc-300 transition-all"
              >
                <Linkedin className="w-4 h-4 text-zinc-400" />
                <span>linkedin.com/in/fatoumata-nene-diallo</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#project"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-zinc-100 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                Explore Projects
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/50 px-6 text-sm font-semibold text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
              >
                Let's Talk
              </a>
            </div>
          </div>

          {/* Quick Technical Profile Info Card */}
          <div className="lg:col-span-4 bg-zinc-900/30 border border-zinc-900 rounded-3xl p-6 space-y-6 glass-panel relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full filter blur-2xl pointer-events-none"></div>
            
            <h3 className="font-mono text-xs font-bold text-indigo-400 uppercase tracking-widest border-b border-zinc-800/80 pb-3">
              Technical Profile
            </h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Cpu className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-zinc-200">Core Expertise</span>
                  <span className="block text-xs text-zinc-500 mt-0.5">RF Engineering, Cloud Architectures, Site Validations</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Workflow className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-zinc-200">Simulations & Tools</span>
                  <span className="block text-xs text-zinc-500 mt-0.5">Atoll (Forsk), Océan, Cartoradio, Excel</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-zinc-200">Education</span>
                  <span className="block text-xs text-zinc-500 mt-0.5">M.Sc. Networks & Telecoms, George Brown College</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-zinc-200">Bilingual Capacity</span>
                  <span className="block text-xs text-zinc-500 mt-0.5">English (Bilingual), French (Fluent)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section id="stats" className="border-y border-zinc-900 bg-zinc-950/60 scroll-reveal">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="space-y-12">
            <div className="text-center md:text-left space-y-2">
              <span className="text-[10px] font-mono font-semibold tracking-wider text-indigo-400 uppercase">
                PERFORMANCE INDEX
              </span>
              <h3 className="text-2xl font-extrabold text-white tracking-tight">
                Project delivery at a glance
              </h3>
            </div>
            <StatCounter />
          </div>
        </div>
      </section>

      {/* Featured Project Section */}
      <section id="project" className="mx-auto max-w-6xl px-6 py-20 md:py-28 space-y-16 scroll-reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Project Left Side: Introduction */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] font-mono font-semibold tracking-wider text-indigo-400 uppercase">
              FEATURED CASE STUDY
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              New Radio Site Validation
            </h3>
            
            <div className="space-y-2 text-xs font-mono text-zinc-500">
              <div className="flex justify-between border-b border-zinc-900 py-1.5">
                <span>Client / Network</span>
                <span className="text-zinc-300 font-semibold">Rhôn'Télécom (SFR network)</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900 py-1.5">
                <span>Location</span>
                <span className="text-zinc-300 font-semibold">Saint-Priest, France</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900 py-1.5">
                <span>Assignment Type</span>
                <span className="text-zinc-300 font-semibold">Radio & Transmission Alternance</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900 py-1.5">
                <span>Duration</span>
                <span className="text-zinc-300 font-semibold">10 Months, 2021–2022</span>
              </div>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Successfully validated and engineered new 4G and 5G radio sites across SFR's national mobile operator network in France. Controlled the end-to-end design spectrum from initial location prospect analysis, propagation and coverage simulation, to international border frequency coordination and backhaul transmission planning.
            </p>

            <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-4 text-[11px] text-zinc-500 italic leading-relaxed">
              *Client data, coordinates, and internal figures stay out of this portfolio — the project is confidential to Rhôn'Télécom / SFR. What's shown here represents methodology, framework compliance, and results.*
            </div>
          </div>

          {/* Project Right Side: Methodology Steps */}
          <div className="lg:col-span-7 space-y-6">
            <h4 className="text-lg font-bold text-zinc-200">
              Methodology Breakdown
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Analyze */}
              <div className="bg-zinc-900/10 border border-zinc-900 rounded-2xl p-5 hover:border-zinc-800 transition-colors space-y-2">
                <span className="text-[10px] font-mono font-semibold tracking-wider text-indigo-400">01 / ANALYZE</span>
                <h5 className="font-semibold text-zinc-200 text-sm">Site Qualification</h5>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Qualified incoming site prospects based on structure support type, precise coordinates, and antenna height specifications before committing to detailed modeling.
                </p>
              </div>

              {/* Simulate */}
              <div className="bg-zinc-900/10 border border-zinc-900 rounded-2xl p-5 hover:border-zinc-800 transition-colors space-y-2">
                <span className="text-[10px] font-mono font-semibold tracking-wider text-cyan-400">02 / SIMULATE</span>
                <h5 className="font-semibold text-zinc-200 text-sm">Coverage Modeling</h5>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Modeled signal coverage in Atoll, analyzing and comparing prospect-only configurations against existing and combined sector layouts to hit coverage/capacity targets.
                </p>
              </div>

              {/* Coordinate */}
              <div className="bg-zinc-900/10 border border-zinc-900 rounded-2xl p-5 hover:border-zinc-800 transition-colors space-y-2">
                <span className="text-[10px] font-mono font-semibold tracking-wider text-purple-400">03 / COORDINATE</span>
                <h5 className="font-semibold text-zinc-200 text-sm">Boundary Alignment</h5>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Conducted cross-border frequency coordination studies (2G/3G) near international boundaries, fine-tuning antenna mechanical tilts and power thresholds.
                </p>
              </div>

              {/* Deliver */}
              <div className="bg-zinc-900/10 border border-zinc-900 rounded-2xl p-5 hover:border-zinc-800 transition-colors space-y-2">
                <span className="text-[10px] font-mono font-semibold tracking-wider text-emerald-400">04 / DELIVER</span>
                <h5 className="font-semibold text-zinc-200 text-sm">Radio Recommendations</h5>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Produced authoritative radio matrices and backhaul transmission layouts (fibre optic links vs. microwave paths) calculated against CAPEX thresholds.
                </p>
              </div>
            </div>

            {/* Tools list */}
            <div className="space-y-3 pt-4 border-t border-zinc-900">
              <span className="text-[10px] font-mono font-semibold tracking-wider text-zinc-500 uppercase block">
                TOOLS DEPLOYED ON THIS PROJECT
              </span>
              <div className="flex flex-wrap gap-2">
                {["Atoll", "Océan", "Axis", "Géoportail", "Cartoradio", "Google Earth", "Pharos", "Excel"].map((t) => (
                  <span 
                    key={t}
                    className="px-3 py-1.5 text-xs font-semibold bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inside a Site Validation Walkthrough */}
      <section id="validation" className="border-t border-zinc-900 bg-zinc-950/40 py-20 md:py-28 scroll-reveal">
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          <div className="space-y-3 max-w-xl">
            <span className="text-[10px] font-mono font-semibold tracking-wider text-indigo-400 uppercase">
              INTERACTIVE DEMO
            </span>
            <h3 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
              Inside a Site Validation
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Explore the exact engineering protocol and simulation checks performed when validating a brand-new radio site candidate, from technology parameters to cohabitation constraints.
            </p>
          </div>
          
          <InteractiveValidation />
        </div>
      </section>

      {/* Credentials Section */}
      <div className="border-t border-zinc-900 bg-zinc-950/20 scroll-reveal">
        <CredentialsSection />
      </div>

      {/* Contact Section */}
      <section id="contact" className="border-t border-zinc-900 py-20 md:py-28 scroll-reveal">
        <div className="mx-auto max-w-6xl px-6">
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-8 z-10 relative">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold tracking-tight text-zinc-300">
              FND.TELECOM
            </span>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://linkedin.com/in/fatoumata-nene-diallo" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">LinkedIn</a>
            <a href="mailto:FatoumataNene.Diallo@georgebrown.ca" className="hover:text-zinc-300 transition-colors">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
