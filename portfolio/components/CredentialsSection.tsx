"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  Award, 
  FileText, 
  FileCheck, 
  FileSignature, 
  X, 
  ExternalLink, 
  Download, 
  Eye 
} from "lucide-react";

interface DocumentItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  fileName: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  badgeColor: string;
}

const documents: DocumentItem[] = [
  {
    id: "diploma",
    title: "Master 2 Degree Diploma",
    issuer: "Université de Lille, France",
    date: "October 2022",
    description: "Official Master of Science (M.Sc.) degree in Sciences, Technologies, Health with a major in Networks & Telecommunications, focusing on advanced mobile pathways.",
    fileName: "/Fatoumata_Diallo_Diplome_M2.pdf",
    icon: Award,
    badge: "Master's Degree",
    badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
  },
  {
    id: "recommendation",
    title: "Letter of Recommendation",
    issuer: "Prof. Davy P. Gaillot, Université de Lille",
    date: "November 2025",
    description: "Formal academic letter from the former Director of Studies, detailing academic excellence and recommending candidate for master's/postgraduate programs.",
    fileName: "/Fatoumata_Nene_DIALLO_MBA_ULAVALCA_2025%20%282%29.pdf",
    icon: FileSignature,
    badge: "Letter of Rec",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
  },
  {
    id: "icas",
    title: "ICAS Canadian Equivalency Assessment",
    issuer: "International Credential Assessment Service of Canada",
    date: "January 2024",
    description: "Official credential assessment report verifying the Canadian equivalency of the French Master's Degree (Master par cours) for academic and professional use.",
    fileName: "/Rapport%20d%27evaluation-Master%202.pdf",
    icon: FileCheck,
    badge: "Equivalency Report",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20"
  },
  {
    id: "apprenticeship",
    title: "M2 Apprenticeship Report",
    issuer: "Rhôn'Télécom / SFR",
    date: "Academic Year 2021–2022",
    description: "Comprehensive technical thesis on the 'Validation of New Radio Sites' (LTE/5G NR) and transmission network infrastructure designs under the SFR banner.",
    fileName: "/avant%20dernier%20rapport%20d%27alternace1-brouillon%202-2%20%281%29.pdf",
    icon: FileText,
    badge: "Technical Thesis",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
  },
  {
    id: "case-project",
    title: "Cloud Infrastructure Case Project",
    issuer: "George Brown College",
    date: "August 2026",
    description: "Enterprise cloud network architecture case project detailing design, implementation strategies, and hybrid cloud telecom integrations.",
    fileName: "/FatoumataNene.Diallo-Case%20Project.pdf",
    icon: FileText,
    badge: "Case Project",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20"
  }
];

export default function CredentialsSection() {
  const [activeDoc, setActiveDoc] = useState<DocumentItem | null>(null);

  const closeModal = useCallback(() => {
    setActiveDoc(null);
  }, []);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };
    if (activeDoc) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden"; // Disable scroll when modal is open
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeDoc, closeModal]);

  return (
    <section id="credentials" className="mx-auto max-w-6xl px-6 py-20 md:py-28 space-y-16">
      <div className="space-y-3 max-w-xl">
        <span className="text-[10px] font-mono font-semibold tracking-wider text-indigo-400 uppercase">
          VERIFIED PAPERS
        </span>
        <h3 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
          Academic & Professional Credentials
        </h3>
        <p className="text-zinc-400 text-sm leading-relaxed">
          Verify academic qualifications, official Canadian credentials assessments, recommendation letters, and comprehensive engineering project reports.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {documents.map((doc) => {
          const Icon = doc.icon;
          return (
            <div 
              key={doc.id}
              className={`group bg-zinc-900/30 border border-zinc-900 rounded-3xl p-6 flex flex-col justify-between hover:border-zinc-800 transition-all duration-300 relative overflow-hidden ${
                doc.id === "case-project" ? "md:col-span-2 max-w-3xl w-full" : ""
              }`}
            >
              {/* Dynamic Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-zinc-950/80 rounded-2xl border border-zinc-800 text-zinc-300 group-hover:text-indigo-400 group-hover:border-indigo-500/20 transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${doc.badgeColor}`}>
                    {doc.badge}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-zinc-100 group-hover:text-white transition-colors">
                    {doc.title}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-zinc-500 font-mono">
                    <span>{doc.issuer}</span>
                    <span>{doc.date}</span>
                  </div>
                  <p className="text-zinc-400 text-xs leading-relaxed pt-2">
                    {doc.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-6 relative z-10">
                <button
                  onClick={() => setActiveDoc(doc)}
                  className="flex-1 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-zinc-800 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 hover:text-white transition-all duration-200 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>Interactive Preview</span>
                </button>
                <a
                  href={doc.fileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 transition-all duration-200"
                  title="Open PDF in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Glassmorphic PDF Preview Modal */}
      {activeDoc && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in"
          onClick={closeModal}
        >
          <div 
            className="w-full max-w-5xl h-[85vh] bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col relative"
            onClick={(e) => e.stopPropagation()} // Stop propagation to avoid closing
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-zinc-950/80 border-b border-zinc-800/80">
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                  DOCUMENT VIEWER
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white truncate max-w-[250px] sm:max-w-md">
                  {activeDoc.title}
                </h4>
              </div>
              
              <div className="flex items-center gap-2">
                <a
                  href={activeDoc.fileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950/50 px-3 text-xs font-semibold text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">New Tab</span>
                </a>
                <a
                  href={activeDoc.fileName}
                  download
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950/50 px-3 text-xs font-semibold text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <div className="w-[1px] h-6 bg-zinc-800 mx-1" />
                <button
                  onClick={closeModal}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body: PDF Iframe */}
            <div className="flex-1 bg-zinc-950 relative overflow-hidden flex items-center justify-center">
              <iframe 
                src={`${activeDoc.fileName}#toolbar=0&navpanes=0`}
                className="w-full h-full border-none bg-zinc-950"
                title={`Preview of ${activeDoc.title}`}
              >
                <div className="p-6 text-center text-zinc-400 space-y-4">
                  <p>Your browser doesn't support inline PDFs.</p>
                  <a 
                    href={activeDoc.fileName} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors"
                  >
                    Open Document in New Tab
                  </a>
                </div>
              </iframe>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-zinc-950/80 border-t border-zinc-800/80 text-[10px] text-zinc-500 font-mono flex flex-col sm:flex-row justify-between items-center gap-2">
              <span>Issuer: {activeDoc.issuer}</span>
              <span>Click outside or press ESC to close</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
