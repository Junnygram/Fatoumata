"use client";

import { useState } from "react";
import { 
  Network, 
  Activity, 
  Database, 
  Radio, 
  Map, 
  ShieldAlert, 
  Share2, 
  Terminal, 
  CheckCircle2, 
  Sliders, 
  MapPin, 
  Tv
} from "lucide-react";

interface Step {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  tool: string;
  status: string;
  badgeColor: string;
  description: string;
  details: string[];
}

const steps: Step[] = [
  {
    id: 1,
    number: "01",
    title: "Context",
    subtitle: "Mobile telephony evolution",
    tool: "Technology Context",
    status: "STANDARDS ACTIVE",
    badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    description: "Situating the study within the technological shift from legacy 2G/3G networks up to high-capacity, low-latency 5G NR (New Radio) deployments.",
    details: [
      "Assessed existing site capabilities for upgrade viability",
      "Mapped spectral efficiency requirements across bands",
      "Established baseline KPIs for latency and data throughput targets"
    ]
  },
  {
    id: 2,
    number: "02",
    title: "Framework",
    subtitle: "AP20 engineering activity",
    tool: "Process Framework",
    status: "PIPELINE CLEAR",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    description: "Structuring the radio study lifecycle from the initial incoming site prospect acquisition to the engineering team's formal radio validation opinion.",
    details: [
      "Ingested new candidate nodes from acquisition partners",
      "Triaged viability based on structural, electrical, and geographical inputs",
      "Enforced SFR internal AP20 project management compliance gates"
    ]
  },
  {
    id: 3,
    number: "03",
    title: "Site Check",
    subtitle: "Océan SFR database audit",
    tool: "Océan (SFR Internal)",
    status: "AUDITED",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    description: "Auditing SFR's centralized asset database to confirm the physical and electrical configuration of the existing co-located radio equipment.",
    details: [
      "Verified current antenna heights, azimuths, and mechanical tilts",
      "Checked existing feeder cables, combiner losses, and amplifier specs",
      "Cross-referenced database assets with real-world technician reports"
    ]
  },
  {
    id: 4,
    number: "04",
    title: "Simulation",
    subtitle: "Atoll coverage modeling",
    tool: "Atoll (Forsk)",
    status: "SIMULATED",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    description: "Modeling RF propagation in Atoll. Simulating L800 (LTE 800MHz) and 5G coverage with and without the new candidate prospect to predict performance improvements.",
    details: [
      "Configured 3D ray-tracing propagation models using terrain data",
      "Compared prospect-only footprint against existing regional sector coverage",
      "Optimized antenna azimuth and tilt to hit target populations while minimizing overlap"
    ]
  },
  {
    id: 5,
    number: "05",
    title: "Coordinates",
    subtitle: "Géoportail imagery validation",
    tool: "Géoportail (IGN)",
    status: "LOCATION VERIFIED",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    description: "Double-checking geographic coordinates against high-resolution aerial photography to verify that physical pylons match map databases.",
    details: [
      "Validated latitude/longitude accuracy to sub-meter tolerances",
      "Audited surrounding roof heights and obstacle clearances visually",
      "Verified path clearance for prospective microwave backhaul alignments"
    ]
  },
  {
    id: 6,
    number: "06",
    title: "Sensitive Sites",
    subtitle: "Établissements Particuliers compliance",
    tool: "Géoportail EP Layer",
    status: "COMPLIANT",
    badgeColor: "bg-red-500/10 text-red-400 border-red-500/20",
    description: "Locating and auditing nearby sensitive structures (hospitals, schools, care homes) to ensure electromagnetic radiation levels fall well within legal guidelines.",
    details: [
      "Mapped exclusion and warning buffers around educational and healthcare spaces",
      "Calculated maximum potential field strength (V/m) at sensitive receptors",
      "Generated official safety clearance documentation for public safety files"
    ]
  },
  {
    id: 7,
    number: "07",
    title: "Cohabitation",
    subtitle: "Cartoradio spectrum sweep",
    tool: "Cartoradio (ANFR)",
    status: "NO INTERFERENCE",
    badgeColor: "bg-teal-500/10 text-teal-400 border-teal-500/20",
    description: "Analyzing ANFR records to check cohabitation of different operators (SFR, Orange, Bouygues, Free) sharing the same tower or operating adjacent bands.",
    details: [
      "Audited adjacent channel interference risks and guard bands",
      "Negotiated spectral compatibility parameters for shared infrastructures",
      "Prepared transmission declarations for French telecommunications regulator"
    ]
  }
];

export default function InteractiveValidation() {
  const [activeId, setActiveId] = useState<number>(1);
  const activeStep = steps.find(s => s.id === activeId) || steps[0];

  // Render a mini visualizer based on the current step
  const renderVisualizer = () => {
    switch (activeId) {
      case 1: // Context: 2G -> 5G
        return (
          <div className="flex flex-col h-full justify-between p-4">
            <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-zinc-800 pb-2">
              <span className="font-mono">SPECTRUM POWER VS FREQUENCY</span>
              <span className="text-indigo-400 font-semibold animate-pulse">5G ACTIVE</span>
            </div>
            <div className="flex items-end justify-between h-32 px-4 gap-1">
              {[30, 45, 25, 60, 40, 85, 55, 95, 70, 110, 140, 180, 150, 220, 260].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                  <div 
                    style={{ height: `${(h / 260) * 100}%` }}
                    className={`w-full rounded-t transition-all duration-500 ${
                      i > 9 ? "bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" : "bg-zinc-700"
                    }`}
                  />
                  <span className="text-[9px] font-mono text-zinc-600 mt-1">
                    {i === 2 ? "2G" : i === 6 ? "4G" : i === 12 ? "5G" : ""}
                  </span>
                </div>
              ))}
            </div>
            <div className="text-[10px] font-mono text-zinc-500 text-center">
              Dynamic spectrum allocation: 700MHz | 800MHz | 1.8GHz | 2.1GHz | 3.5GHz
            </div>
          </div>
        );

      case 2: // Framework: Ingestion pipeline
        return (
          <div className="flex flex-col h-full justify-between p-4 font-mono text-xs">
            <div className="flex items-center justify-between text-zinc-400 border-b border-zinc-800 pb-2">
              <span>AP20 WORKFLOW ENGINE</span>
              <span className="text-cyan-400">PIPELINE RUNNING</span>
            </div>
            <div className="flex flex-col gap-2 my-auto">
              <div className="flex items-center gap-3">
                <span className="text-zinc-600">STEP 1</span>
                <span className="text-zinc-400">Prospect Ingestion</span>
                <span className="ml-auto text-emerald-500 flex items-center gap-1">✓ OK</span>
              </div>
              <div className="w-[2px] h-3 bg-zinc-800 ml-10"></div>
              <div className="flex items-center gap-3 bg-cyan-950/20 border border-cyan-800/30 rounded px-2 py-1">
                <span className="text-cyan-500 font-bold">STEP 2</span>
                <span className="text-zinc-200 font-semibold">SFR Océan Audit</span>
                <span className="ml-auto text-cyan-400 animate-pulse">RUNNING...</span>
              </div>
              <div className="w-[2px] h-3 bg-zinc-800 ml-10"></div>
              <div className="flex items-center gap-3">
                <span className="text-zinc-600">STEP 3</span>
                <span className="text-zinc-600">Atoll Coverage Model</span>
                <span className="ml-auto text-zinc-600">PENDING</span>
              </div>
              <div className="w-[2px] h-3 bg-zinc-800 ml-10"></div>
              <div className="flex items-center gap-3">
                <span className="text-zinc-600">STEP 4</span>
                <span className="text-zinc-600">Radio Validation Opinion</span>
                <span className="ml-auto text-zinc-600">PENDING</span>
              </div>
            </div>
          </div>
        );

      case 3: // Site Check: Océan
        return (
          <div className="flex flex-col h-full justify-between p-4 font-mono text-xs text-zinc-300">
            <div className="flex items-center justify-between text-zinc-400 border-b border-zinc-800 pb-2">
              <span>DATABASE QUERY: OCÉAN_SFR</span>
              <span className="text-emerald-400">CONNECTED</span>
            </div>
            <div className="bg-black/40 rounded p-2 border border-zinc-800 text-[11px] leading-relaxed my-2">
              <p className="text-zinc-500">&gt; SELECT SITE_ID, ANTENNA_HEIGHT, AZIMUTH FROM SFR_MASTS WHERE DEPT = 69;</p>
              <p className="text-emerald-500">&gt; Query successful: 1 record found</p>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-2 text-zinc-400 border-t border-zinc-900 pt-2">
                <div>Site ID: <span className="text-zinc-100">SFR-LYON-069</span></div>
                <div>Node Type: <span className="text-zinc-100">Macrocell</span></div>
                <div>Antenna Ht: <span className="text-zinc-100">27.5 meters</span></div>
                <div>Feeder Loss: <span className="text-zinc-100">-1.8 dB</span></div>
                <div>Active Tech: <span className="text-zinc-100">GSM/UMTS/LTE</span></div>
                <div>MIMO Array: <span className="text-zinc-100">4T4R Ready</span></div>
              </div>
            </div>
            <div className="text-[10px] text-zinc-500 text-center">
              SFR Technical Information System Hub
            </div>
          </div>
        );

      case 4: // Simulation: Atoll Heatmap
        return (
          <div className="flex flex-col h-full justify-between p-4">
            <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-zinc-800 pb-2">
              <span className="font-mono">ATOLL L800 DBM COVERAGE RADIAL</span>
              <span className="text-purple-400 font-semibold">SOLVED</span>
            </div>
            <div className="relative flex items-center justify-center h-32 my-2 overflow-hidden rounded bg-black/40 border border-zinc-900">
              {/* Radial target lines */}
              <div className="absolute w-28 h-28 border border-zinc-800/60 rounded-full"></div>
              <div className="absolute w-16 h-16 border border-zinc-800/40 rounded-full"></div>
              <div className="absolute w-6 h-6 border border-zinc-800/20 rounded-full"></div>
              <div className="absolute w-[1px] h-32 bg-zinc-800/50"></div>
              <div className="absolute w-32 h-[1px] bg-zinc-800/50"></div>

              {/* Central node */}
              <div className="absolute w-2.5 h-2.5 bg-purple-500 rounded-full animate-ping"></div>
              <div className="absolute w-2 h-2 bg-purple-400 rounded-full z-10"></div>

              {/* Coverage polygons simulated with gradients */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-16 bg-gradient-to-tr from-purple-600/30 via-emerald-600/40 to-transparent rounded-full filter blur-md rotate-45"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-24 bg-gradient-to-br from-indigo-500/20 via-purple-500/30 to-transparent rounded-full filter blur-lg -rotate-12"></div>
              
              {/* Legend overlay */}
              <div className="absolute bottom-1 right-2 flex gap-2 text-[8px] font-mono">
                <span className="text-emerald-400">Excellent (&gt;-75dBm)</span>
                <span className="text-purple-400">Good (&gt;-95dBm)</span>
              </div>
            </div>
            <div className="text-[10px] font-mono text-zinc-500 text-center">
              Propagation model: Standard Propagation Model (SPM) at 800MHz
            </div>
          </div>
        );

      case 5: // Coordinates: Map Pin
        return (
          <div className="flex flex-col h-full justify-between p-4 font-mono text-xs">
            <div className="flex items-center justify-between text-zinc-400 border-b border-zinc-800 pb-2">
              <span>IGN GEOPORTAIL GPS SYNC</span>
              <span className="text-amber-400">LOCKED</span>
            </div>
            <div className="flex flex-col gap-2 my-2 justify-center flex-1">
              <div className="flex items-center justify-between border-b border-zinc-900 py-1">
                <span className="text-zinc-500">Target Lat</span>
                <span className="text-zinc-100 font-bold">45° 43' 21.14\" N</span>
              </div>
              <div className="flex items-center justify-between border-b border-zinc-900 py-1">
                <span className="text-zinc-500">Target Long</span>
                <span className="text-zinc-100 font-bold">4° 56' 34.82\" E</span>
              </div>
              <div className="flex items-center justify-between border-b border-zinc-900 py-1">
                <span className="text-zinc-500">Altitude (AMSL)</span>
                <span className="text-emerald-400 font-bold">203.4 meters</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-emerald-500 bg-emerald-950/20 border border-emerald-900/30 rounded px-2 py-1">
                <MapPin className="w-3.5 h-3.5 animate-bounce" />
                <span>Co-location verified against IGN orthophoto imagery.</span>
              </div>
            </div>
          </div>
        );

      case 6: // Sensitive Sites: Safe Buffers
        return (
          <div className="flex flex-col h-full justify-between p-4 font-mono text-xs">
            <div className="flex items-center justify-between text-zinc-400 border-b border-zinc-800 pb-2">
              <span>SENSITIVE AREA BUFFER CHECK</span>
              <span className="text-red-400 font-bold">COMPLIANT (100% SECURE)</span>
            </div>
            <div className="relative flex items-center justify-center h-28 my-2 overflow-hidden bg-red-950/10 border border-red-950/30 rounded">
              {/* Radar sweep lines */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.1)_0%,transparent_70%)] animate-pulse"></div>
              <div className="absolute w-20 h-20 border border-red-500/20 rounded-full animate-ping duration-3000"></div>

              <div className="flex flex-col items-center gap-1 z-10">
                <ShieldAlert className="w-8 h-8 text-red-500 animate-bounce" />
                <span className="text-[10px] text-red-400 font-semibold uppercase">Security zone checklist</span>
              </div>
              <div className="absolute top-1 left-2 text-[9px] text-zinc-500">
                School: &gt;100m buffer verified
              </div>
              <div className="absolute bottom-1 right-2 text-[9px] text-zinc-500">
                Clinic: &gt;150m buffer verified
              </div>
            </div>
            <div className="text-[10px] text-zinc-500 text-center">
              EIRP density calculation complies with ANFR directive.
            </div>
          </div>
        );

      case 7: // Cohabitation: Cartoradio
        return (
          <div className="flex flex-col h-full justify-between p-4">
            <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-zinc-800 pb-2">
              <span className="font-mono">CO-LOCATED TX COMPATIBILITY</span>
              <span className="text-teal-400 font-semibold">NO COLLISION</span>
            </div>
            <div className="relative flex items-center justify-center h-30 my-2">
              {/* Overlapping wave visual */}
              <svg className="w-full h-16 text-zinc-800" viewBox="0 0 100 30" preserveAspectRatio="none">
                {/* Operator 1 */}
                <path d="M0,15 Q10,2 20,15 T40,15 T60,15 T80,15 T100,15" fill="none" stroke="currentColor" strokeWidth="1" />
                {/* Operator 2 (Adjacent) */}
                <path d="M0,15 Q5,25 15,15 T35,15 T55,15 T75,15 T100,15" fill="none" stroke="rgba(20,184,166,0.3)" strokeWidth="1.5" className="animate-pulse" />
                {/* Guard Band Line */}
                <line x1="50" y1="0" x2="50" y2="30" stroke="rgba(239,68,68,0.5)" strokeDasharray="2,2" />
              </svg>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[9px] font-mono bg-zinc-950 px-2 py-0.5 border border-zinc-800 rounded">
                Guard band: 10MHz
              </div>
            </div>
            <div className="text-[10px] font-mono text-zinc-500 text-center">
              Active spectrum: SFR 5G (3.5GHz) vs Orange 5G (3.6GHz)
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden shadow-2xl">
      {/* Console Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-zinc-900/60 border-b border-zinc-900/80">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
          </div>
          <div className="h-4 w-[1px] bg-zinc-800 mx-1"></div>
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
            <Terminal className="w-3.5 h-3.5 text-zinc-500" />
            <span>radio_validation_protocol.sh</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span className="text-[10px] font-mono text-emerald-400 font-semibold tracking-wide">SYSTEM OK</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
        {/* Step Selector List */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-zinc-900 bg-zinc-950/50 max-h-[300px] lg:max-h-none overflow-y-auto">
          {steps.map((step) => {
            const isActive = step.id === activeId;
            return (
              <button
                key={step.id}
                onClick={() => setActiveId(step.id)}
                type="button"
                className={`w-full text-left px-6 py-4 border-b border-zinc-900/50 flex items-start gap-4 transition-all duration-300 ${
                  isActive 
                    ? "bg-zinc-900/40 border-l-2 border-l-indigo-500" 
                    : "hover:bg-zinc-900/20 border-l-2 border-l-transparent"
                }`}
              >
                <span className={`font-mono text-sm font-bold ${
                  isActive ? "text-indigo-400" : "text-zinc-600"
                }`}>
                  {step.number}
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm font-semibold truncate ${
                    isActive ? "text-zinc-100" : "text-zinc-400 hover:text-zinc-200"
                  }`}>
                    {step.title}
                  </h4>
                  <p className="text-xs text-zinc-500 truncate mt-0.5">
                    {step.subtitle}
                  </p>
                </div>
                <div className={`w-1.5 h-1.5 rounded-full mt-2 transition-all ${
                  isActive ? "bg-indigo-500 scale-125" : "bg-zinc-800"
                }`} />
              </button>
            );
          })}
        </div>

        {/* Dashboard/Console Detail Panel */}
        <div className="lg:col-span-7 flex flex-col p-6 lg:p-8 bg-zinc-950 justify-between gap-6">
          {/* Top Panel: Step Title & Description */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-semibold tracking-wider text-zinc-500 uppercase">
                  ACTIVE PHASE
                </span>
                <h3 className="text-xl font-bold text-zinc-100">
                  {activeStep.title} — {activeStep.subtitle}
                </h3>
              </div>
              <span className={`px-2.5 py-1 rounded text-xs font-mono font-semibold border ${activeStep.badgeColor}`}>
                {activeStep.status}
              </span>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed">
              {activeStep.description}
            </p>

            <div className="h-[1px] bg-zinc-900"></div>

            {/* Methodology Checkpoints */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono font-semibold tracking-wider text-zinc-500 uppercase">
                ENGINEERING CHECKS
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {activeStep.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-zinc-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Panel: Interactive Signal console */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-zinc-900/30 rounded-xl p-4 border border-zinc-900">
            {/* Visualizer output */}
            <div className="md:col-span-8 bg-black/60 rounded-lg border border-zinc-900 h-[190px] overflow-hidden">
              {renderVisualizer()}
            </div>
            
            {/* Phase Metadata */}
            <div className="md:col-span-4 flex flex-col justify-between font-mono text-[10px] text-zinc-500 gap-4">
              <div className="space-y-2">
                <span className="block text-zinc-600 font-bold uppercase">Hardware/Tool</span>
                <span className="block text-zinc-200 text-xs font-semibold">{activeStep.tool}</span>
              </div>
              
              <div className="space-y-2">
                <span className="block text-zinc-600 font-bold uppercase">Location Scope</span>
                <span className="block text-zinc-300">France (Nationwide)</span>
              </div>

              <div className="space-y-2">
                <span className="block text-zinc-600 font-bold uppercase">Confidence Index</span>
                <div className="flex items-center gap-1.5">
                  <div className="flex-1 bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[96%]"></div>
                  </div>
                  <span className="text-emerald-400 font-bold">96%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
