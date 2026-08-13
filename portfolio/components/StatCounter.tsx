"use client";

import { useEffect, useState, useRef } from "react";
import { FileSpreadsheet, PlusCircle, Calendar, Wrench } from "lucide-react";

interface StatItem {
  id: number;
  value: number;
  suffix: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  glow: string;
}

export default function StatCounter() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const containerRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef<boolean>(false);

  const stats: StatItem[] = [
    {
      id: 0,
      value: 151,
      suffix: "",
      label: "Radio engineering files",
      description: "Processed and verified with 100% data integrity",
      icon: <FileSpreadsheet className="w-5 h-5 text-indigo-400" />,
      color: "border-indigo-500/20 text-indigo-400 hover:border-indigo-500/40",
      glow: "group-hover:bg-indigo-500/10",
    },
    {
      id: 1,
      value: 52,
      suffix: "",
      label: "Extra files processed",
      description: "On-demand 2-week backup for high-priority Paris sector",
      icon: <PlusCircle className="w-5 h-5 text-cyan-400" />,
      color: "border-cyan-500/20 text-cyan-400 hover:border-cyan-500/40",
      glow: "group-hover:bg-cyan-500/10",
    },
    {
      id: 2,
      value: 10,
      suffix: " Mo",
      label: "On Crozon / ZTD zones",
      description: "Active engineering on shared rural deployment zones",
      icon: <Calendar className="w-5 h-5 text-purple-400" />,
      color: "border-purple-500/20 text-purple-400 hover:border-purple-500/40",
      glow: "group-hover:bg-purple-500/10",
    },
    {
      id: 3,
      value: 7,
      suffix: "",
      label: "Production tools",
      description: "Mastered and applied across daily validation pipeline",
      icon: <Wrench className="w-5 h-5 text-emerald-400" />,
      color: "border-emerald-500/20 text-emerald-400 hover:border-emerald-500/40",
      glow: "group-hover:bg-emerald-500/10",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          
          const duration = 1500; // ms
          const steps = 50;
          const stepTime = duration / steps;
          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep++;
            setCounts(
              stats.map((stat) => {
                const progress = currentStep / steps;
                return Math.min(Math.round(stat.value * progress), stat.value);
              })
            );

            if (currentStep >= steps) {
              clearInterval(timer);
            }
          }, stepTime);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={containerRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
    >
      {stats.map((stat, idx) => (
        <div
          key={stat.id}
          className={`group relative flex flex-col justify-between p-6 bg-zinc-950/80 border ${stat.color} rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl overflow-hidden`}
        >
          {/* Subtle light leak backdrop */}
          <div className={`absolute top-0 right-0 w-24 h-24 rounded-full filter blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${stat.glow}`} />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="p-2.5 bg-zinc-900 rounded-xl border border-zinc-800">
                {stat.icon}
              </div>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">
                METRIC #{idx + 1}
              </span>
            </div>
            
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-zinc-300 group-hover:text-zinc-100 transition-colors">
                {stat.label}
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                {stat.description}
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-baseline gap-1">
            <span className="text-4xl font-extrabold tracking-tight text-white font-mono">
              {counts[idx]}
            </span>
            <span className="text-sm font-semibold text-zinc-400">
              {stat.suffix}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
