import React from "react";
import { PortfolioState, CertItem } from "../hooks/usePortfolioStore";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCert?: (cert: CertItem) => void;
  data: PortfolioState;
}

function getDriveFileId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/\/file\/d\/([^/]+)/i) || url.match(/[?&]id=([^&]+)/i);
  return match ? match[1] : null;
}

export default function ResumeModal({ isOpen, onClose, onSelectCert, data }: ResumeModalProps) {
  if (!isOpen) return null;

  const { personalInfo, experiences, projects, certs, skills } = data;
  const featuredProjects = projects.slice(0, 3);
  const driveId = getDriveFileId(personalInfo.resumeUrl);

  return (
    <div
      className="resume-modal-backdrop fixed inset-0 z-[110] flex items-start justify-center overflow-y-auto bg-black/70 p-4 sm:p-8 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="resume-sheet relative w-full max-w-[840px] rounded-2xl bg-white text-zinc-900 shadow-2xl border border-zinc-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Action Bar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-50 px-6 py-3.5">
          <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Curriculum Vitae · {personalInfo.name}
          </div>
          <div className="flex items-center gap-2">
            {personalInfo.resumeUrl?.startsWith("http") && (
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 transition"
              >
                Open PDF (Drive) ↗
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 transition cursor-pointer"
            >
              Download / Print PDF ↓
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 transition cursor-pointer"
            >
              Close ✕
            </button>
          </div>
        </div>

        {/* Real Google Drive PDF Viewer when Drive link is configured */}
        {driveId ? (
          <div className="bg-zinc-100 p-2 sm:p-4">
            <iframe
              src={`https://drive.google.com/file/d/${driveId}/preview`}
              title={`${personalInfo.name} Resume PDF`}
              className="h-[78vh] w-full rounded-xl border border-zinc-200 bg-white"
              allow="autoplay"
            />
          </div>
        ) : (
        <div className="resume-printable p-7 sm:p-10 text-[13.5px] leading-relaxed text-zinc-800">
          {/* Header */}
          <header className="text-center border-b border-zinc-200 pb-4 mb-5">
            <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-zinc-950">
              {personalInfo.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-zinc-700">
              AI/ML Engineer &amp; Full-Stack Developer — LLM Applications, Web Development
            </p>
            <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-zinc-600">
              <a href={`mailto:${personalInfo.email}`} className="hover:underline text-indigo-700">
                {personalInfo.email}
              </a>
              <span>|</span>
              <span>+91 83318 93625</span>
              <span>|</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-indigo-700"
              >
                github.com/Bvs2006
              </a>
              <span>|</span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-indigo-700"
              >
                linkedin.com/in/venkata-srujith-bellamkonda
              </a>
            </div>
          </header>

          {/* Education */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">
              Education
            </h2>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="font-semibold text-zinc-950">{personalInfo.university}</span>
                <div className="italic text-zinc-700">
                  B.Tech in Artificial Intelligence &amp; Machine Learning (CGPA: {personalInfo.cgpa})
                </div>
              </div>
              <span className="text-xs font-medium text-zinc-600">2024 – 2028</span>
            </div>
            <p className="mt-1 text-xs text-zinc-600">
              <strong className="text-zinc-800">Relevant Coursework:</strong> Machine Learning,
              Artificial Intelligence, Data Structures, Web Technologies, Cloud Computing, Operating
              Systems
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">
              Technical Skills
            </h2>
            <div className="space-y-1 text-xs sm:text-[13px]">
              {Object.entries(skills).map(([group, items]) => (
                <div key={group}>
                  <strong className="text-zinc-900">{group}:</strong>{" "}
                  <span className="text-zinc-700">{items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">
              Experience
            </h2>
            {experiences.map((exp) => (
              <div key={exp.id} className="mb-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-semibold text-zinc-950">
                    {exp.role} — <span className="font-normal text-zinc-700">{exp.company}</span>
                  </div>
                  <span className="text-xs font-medium text-zinc-600">{exp.period}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 italic text-xs text-zinc-600 mb-1">
                  <span>{exp.location}</span>
                  {exp.certificateUrl && (
                    <a
                      href={exp.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="not-italic font-medium text-indigo-700 hover:underline"
                    >
                      Internship certificate ↗
                    </a>
                  )}
                </div>
                <ul className="list-disc pl-5 space-y-0.5 text-xs sm:text-[13px] text-zinc-700">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Projects */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">
              Projects
            </h2>
            <div className="space-y-2.5">
              {featuredProjects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-semibold text-zinc-950">
                      {proj.name}{" "}
                      <span className="font-normal text-zinc-600">— {proj.tag}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-700 hover:underline"
                        >
                          {proj.githubUrl.replace(/^https?:\/\//, "")}
                        </a>
                      )}
                      {proj.demoUrl && (
                        <a
                          href={proj.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-700 hover:underline"
                        >
                          Live demo
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="italic text-xs text-zinc-600 mb-0.5">
                    {proj.stack.join(", ")}
                  </div>
                  <p className="text-xs sm:text-[13px] text-zinc-700">
                    {proj.details || proj.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">
              Certifications
            </h2>
            <ul className="list-disc pl-5 space-y-0.5 text-xs sm:text-[13px] text-zinc-700">
              {certs.map((c) => (
                <li key={c.id}>
                  {c.credentialUrl ? (
                    <a
                      href={c.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-indigo-700 hover:underline"
                    >
                      {c.name} ↗
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectCert?.(c)}
                      className="font-semibold text-indigo-700 hover:underline cursor-pointer text-left"
                    >
                      {c.name}
                    </button>
                  )}{" "}
                  — {c.issuer}
                </li>
              ))}
            </ul>
          </section>

          {/* Achievements & Leadership */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-1 mb-2">
              Achievements &amp; Leadership
            </h2>
            <ul className="list-disc pl-5 space-y-0.5 text-xs sm:text-[13px] text-zinc-700">
              <li>
                Built and deployed <strong>TORUS AI</strong> at Technical Hub Project Space 2026, a
                7-day hackathon with <strong>900+ students across 160+ teams</strong>.
              </li>
              <li>
                Qualified for the <strong>second round</strong> of the India–Japan Hackathon in
                Hyderabad as part of a team.
              </li>
              <li>
                Served as <strong>team leader</strong> for most graded academic group projects at
                Aditya University.
              </li>
              <li>Open-source contributor, GirlScript Summer of Code (GSSoC) 2026.</li>
            </ul>
          </section>
        </div>
        )}
      </div>
    </div>
  );
}
