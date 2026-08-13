"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { Linkedin } from "@/components/icons";

export default function ContactForm() {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSent(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full">
      {/* Contact Details Column */}
      <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-semibold tracking-wider text-indigo-400 uppercase">
              CONTACT
            </span>
            <h3 className="text-3xl font-extrabold text-white tracking-tight">
              Let's connect
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Open to career opportunities, academic research, and engineering collaborations in networks, telecommunications, and cloud computing.
            </p>
          </div>

          <div className="space-y-4">
            {/* Email */}
            <a 
              href="mailto:FatoumataNene.Diallo@georgebrown.ca"
              className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900 hover:border-indigo-500/30 transition-all group"
            >
              <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-zinc-400 group-hover:text-indigo-400 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-mono text-zinc-500 uppercase font-semibold">Email</span>
                <span className="block text-sm text-zinc-300 group-hover:text-white transition-colors truncate">
                  FatoumataNene.Diallo@georgebrown.ca
                </span>
              </div>
            </a>

            {/* Phone */}
            <a 
              href="tel:437-696-0199"
              className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900 hover:border-indigo-500/30 transition-all group"
            >
              <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-zinc-400 group-hover:text-indigo-400 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-mono text-zinc-500 uppercase font-semibold">Phone</span>
                <span className="block text-sm text-zinc-300 group-hover:text-white transition-colors">
                  +1 (437) 696-0199
                </span>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900">
              <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-zinc-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-mono text-zinc-500 uppercase font-semibold">Location</span>
                <span className="block text-sm text-zinc-300">
                  Toronto, ON, Canada
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Connection */}
        <div className="pt-6 border-t border-zinc-900">
          <a
            href="https://linkedin.com/in/fatoumata-nene-diallo"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm text-indigo-400 hover:text-indigo-300 transition-colors font-semibold group w-fit"
          >
            <Linkedin className="w-5 h-5" />
            <span>Connect on LinkedIn</span>
            <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>

      {/* Form Column */}
      <div className="lg:col-span-7 bg-zinc-900/20 border border-zinc-900 rounded-3xl p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="John Doe"
                className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="john@example.com"
                className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              required
              value={formState.subject}
              onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
              placeholder="Collaboration Opportunity"
              className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Write your message here..."
              className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
            />
          </div>

          {isSent ? (
            <div className="flex items-center gap-2.5 text-emerald-400 bg-emerald-950/20 border border-emerald-900/30 rounded-xl p-4 text-sm font-semibold">
              <CheckCircle className="w-5 h-5 shrink-0" />
              <span>Thank you! Your message has been sent successfully.</span>
            </div>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
              <Send className="w-4 h-4" />
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
