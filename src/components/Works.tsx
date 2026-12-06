import React, { useState } from 'react';
import {
  ExternalLink,
  CheckCircle2,
  ArrowUpRight,
  Maximize2,
  Terminal,
  ChevronDown,
  ChevronUp,
  FolderOpen,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { RetroWindow } from './ui/RetroWindow';
import { GithubIcon } from './ui/Icons';
import { ImageLightbox } from './ui/ImageLightbox';
import { useInView } from '../hooks/useInView';
import { Project, ProjectTerminalSpec } from '../types';

interface TerminalSpecBoxProps {
  projectId: string;
  spec: ProjectTerminalSpec;
}

const TerminalSpecBox: React.FC<TerminalSpecBoxProps> = ({ projectId, spec }) => (
  <div className="rounded-md border-2 border-olive-900 overflow-hidden shadow-retro-sm bg-[#1A2216]">
    <div className="bg-olive-800 text-[#F4EEDB] px-3 py-1.5 flex items-center justify-between text-[11px] font-mono border-b border-olive-900 select-none gap-2">
      <div className="flex items-center gap-1.5 min-w-0">
        <span className="w-2 h-2 rounded-full bg-peach shrink-0" aria-hidden="true" />
        <Terminal className="w-3 h-3 text-peach shrink-0" aria-hidden="true" />
        <span className="font-bold tracking-wide text-[#F4EEDB] truncate">
          {spec.windowLabel || `spec:\\${projectId}\\bench.sys`}
        </span>
      </div>
      <span className="text-[10px] text-peach font-semibold uppercase shrink-0 hidden sm:inline">
        [BENCHMARK &amp; ARCH SPEC]
      </span>
      <span className="text-[10px] text-peach font-semibold uppercase shrink-0 sm:hidden">
        [BENCH]
      </span>
    </div>

    <div className="p-3 sm:p-3.5 bg-[#1A2216] text-[#E8ECE2] font-mono space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {spec.metrics.map((metric) => (
          <div
            key={metric}
            className="flex items-start gap-2 bg-[#232D1E] border border-olive-700/70 rounded-xs px-2.5 py-2 min-w-0"
          >
            <span
              className="text-peach font-bold text-xs leading-tight shrink-0 select-none"
              aria-hidden="true"
            >
              &gt;
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-[#F4EEDB] leading-snug break-words min-w-0">
              {metric}
            </span>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-olive-700/60 flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-2 text-[11px] leading-relaxed min-w-0">
        <span className="text-peach font-bold uppercase tracking-wider shrink-0">
          PIPELINE &gt;
        </span>
        <span className="text-[#D2DCC7] break-words min-w-0">
          {spec.pipeline}
        </span>
      </div>
    </div>
  </div>
);

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
  onOpenLightbox: (projectId: string, index: number, triggerId: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  compact = false,
  onOpenLightbox,
}) => {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.08 });
  const hasTerminalSpec = Boolean(project.terminalSpec);
  const hasScreenshots = Boolean(project.screenshots && project.screenshots.length > 0);
  const hasDemo = Boolean(project.links?.demo);
  const hasCode = Boolean(project.links?.code);
  const codeIsPrimary = hasCode && !hasDemo;

  return (
    <div
      ref={ref}
      className={`border-2 border-olive-900 rounded-lg shadow-retro-sm transition-all duration-200 hover:shadow-retro fade-rise-item flex flex-col justify-between h-full ${
        compact ? 'bg-olive-50/70 p-4 sm:p-5' : 'bg-white p-5 sm:p-6'
      } ${isInView ? 'is-visible' : ''}`}
    >
      <div className={compact ? 'space-y-3' : 'space-y-4'}>
        {/* Header Tag, Role, Period */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b-2 border-olive-900/15">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 bg-peach text-olive-950 rounded-xs border border-olive-900/20 uppercase tracking-wider">
              {project.tag}
            </span>
            <span className="font-mono text-xs sm:text-sm text-olive-800">
              Role: <strong className="text-olive-950 font-semibold">{project.role}</strong>
            </span>
          </div>
          <span className="font-mono text-xs sm:text-sm text-olive-700">
            // {project.period}
          </span>
        </div>

        {/* Title & Subtitle */}
        <div>
          <h3
            className={`font-serif font-bold text-copper leading-tight tracking-normal ${
              compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            {project.title}
          </h3>
          <p className="font-sans text-xs sm:text-sm text-olive-800 mt-1 leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Retro DOS Terminal Benchmark & Architecture Spec Box (for backend flagship systems) */}
        {hasTerminalSpec && project.terminalSpec && (
          <TerminalSpecBox projectId={project.id} spec={project.terminalSpec} />
        )}

        {/* Screenshot Retro Window Frame (for web/storefront projects) */}
        {hasScreenshots && (
          <div className="rounded-md border-2 border-olive-900 overflow-hidden shadow-retro-sm bg-olive-50">
            <div className="bg-olive-800 text-[#F4EEDB] px-3 py-1 flex items-center justify-between text-[11px] font-mono border-b border-olive-900 select-none gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-peach shrink-0" />
                <span className="font-bold tracking-wide text-[#F4EEDB] truncate">
                  preview:\{project.id}\screens
                </span>
              </div>
              <span className="text-[10px] text-peach font-semibold uppercase shrink-0">
                [{project.screenshots?.length} screens • click to expand]
              </span>
            </div>

            <div className="p-2 grid grid-cols-2 gap-2 bg-olive-100/40">
              {project.screenshots?.map((screenshot, sIdx) => {
                const btnId = `screenshot-btn-${project.id}-${sIdx}`;
                return (
                  <button
                    key={sIdx}
                    id={btnId}
                    type="button"
                    onClick={() => onOpenLightbox(project.id, sIdx, btnId)}
                    aria-label={`Enlarge screenshot: ${screenshot.caption}`}
                    className="group relative text-left rounded border border-olive-900/30 overflow-hidden bg-white hover:border-olive-900 focus-visible:ring-2 focus-visible:ring-olive-900 focus-visible:outline-none transition-all duration-150 shadow-retro-xs hover:shadow-retro-sm cursor-zoom-in"
                  >
                    <div
                      className={`relative aspect-[16/9] overflow-hidden bg-olive-950/5 ${
                        isInView ? 'screenshot-loading-flicker' : ''
                      }`}
                    >
                      <img
                        src={screenshot.src}
                        alt={screenshot.alt}
                        width={screenshot.width}
                        height={screenshot.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 bg-olive-950/75 backdrop-blur-xs text-[#F4EEDB] text-[9px] font-mono rounded-xs border border-olive-700/60 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 flex items-center gap-1 shadow-xs pointer-events-none">
                        <Maximize2 className="w-2.5 h-2.5 text-peach" aria-hidden="true" />
                        <span>Expand</span>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Bullets: Implementation & Core Features */}
        <ul className="space-y-2 pt-1">
          {project.bullets.map((bullet, bIdx) => (
            <li
              key={bIdx}
              className="flex items-start gap-2 text-xs sm:text-sm text-olive-900 font-sans leading-relaxed"
            >
              <div
                className={isInView ? 'check-icon-pop' : 'opacity-0'}
                style={{ animationDelay: `${bIdx * 50}ms` }}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
              </div>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack Pills & Action Links */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-olive-900/10">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech, tIdx) => (
            <span
              key={tech}
              className={`font-mono text-[11px] sm:text-xs px-2 py-0.5 bg-olive-100 text-olive-900 rounded-xs border border-olive-900/20 font-medium transition-all duration-300 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
              }`}
              style={{ transitionDelay: `${tIdx * 40}ms` }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        {(hasDemo || hasCode) && (
          <div className="flex items-center gap-2 shrink-0">
            {hasDemo && (
              <a
                href={project.links?.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="retro-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] bg-olive-900 text-white font-mono text-xs font-bold rounded-sm border-2 border-olive-900 hover:bg-copper shadow-retro-sm focus-visible:ring-2 focus-visible:ring-olive-900 focus-visible:outline-none"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{project.isShopifyStore ? 'Store link' : 'Live Demo'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}

            {hasCode && (
              <a
                href={project.links?.code}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} GitHub repository (opens in new tab)`}
                className={
                  codeIsPrimary
                    ? 'retro-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] bg-olive-900 text-white font-mono text-xs font-bold rounded-sm border-2 border-olive-900 hover:bg-copper shadow-retro-sm focus-visible:ring-2 focus-visible:ring-olive-900 focus-visible:outline-none'
                    : 'retro-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] bg-white text-olive-900 font-mono text-xs font-bold rounded-sm border-2 border-olive-900 hover:bg-peach-light shadow-retro-sm focus-visible:ring-2 focus-visible:ring-olive-900 focus-visible:outline-none'
                }
              >
                <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                <span>GitHub Repo</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const Works: React.FC = () => {
  const { projects } = portfolioData;
  const flagshipProjects = projects.filter((p) => p.isFlagship);
  const additionalProjects = projects.filter((p) => !p.isFlagship);
  const [showAdditionalWork, setShowAdditionalWork] = useState(false);

  const [activeLightbox, setActiveLightbox] = useState<{
    projectId: string;
    index: number;
    triggerId?: string;
  } | null>(null);

  const activeProject = activeLightbox
    ? projects.find((p) => p.id === activeLightbox.projectId)
    : null;

  return (
    <section id="works" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-[1360px] mx-auto">
      <RetroWindow
        id="works-window"
        title="C:\ARYAN\works"
        showAccentBar={true}
        className="shadow-retro-lg"
      >
        <div className="text-center mb-8">
          <h2 className="font-mono text-xl sm:text-2xl font-bold uppercase tracking-widest text-olive-900">
            FEATURED WORKS
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-olive-800 mt-1 leading-relaxed">
            "High-concurrency backend systems, resilient gateways, and containerized infrastructure."
          </p>
        </div>

        {/* Flagship 4 Systems Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {flagshipProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenLightbox={(projectId, index, triggerId) =>
                setActiveLightbox({ projectId, index, triggerId })
              }
            />
          ))}
        </div>

        {/* Secondary Full-Stack & Client Work (Compact Collapsible Subsection) */}
        {additionalProjects.length > 0 && (
          <div className="mt-10 pt-7 border-t-2 border-dashed border-olive-900/20">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <FolderOpen className="w-4 h-4 text-copper shrink-0" aria-hidden="true" />
                <h3 className="font-mono text-sm sm:text-base font-bold uppercase tracking-wider text-olive-900">
                  Additional Full-Stack &amp; Client Work
                </h3>
                <span className="font-mono text-[11px] font-semibold px-2 py-0.5 bg-olive-100 text-olive-800 border border-olive-900/20 rounded-xs">
                  {additionalProjects.length} projects
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowAdditionalWork((prev) => !prev)}
                aria-expanded={showAdditionalWork}
                aria-controls="additional-work-panel"
                className="retro-btn inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] bg-white text-olive-900 font-mono text-xs font-bold rounded-sm border-2 border-olive-900 hover:bg-peach-light shadow-retro-sm focus-visible:ring-2 focus-visible:ring-olive-900 focus-visible:outline-none"
              >
                <span>{showAdditionalWork ? 'Collapse' : 'Expand'}</span>
                {showAdditionalWork ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            <div
              id="additional-work-panel"
              aria-hidden={!showAdditionalWork}
              className={`window-body-grid ${!showAdditionalWork ? 'is-minimized' : ''}`}
            >
              <div className="window-body-inner">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch pb-1">
                  {additionalProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      compact={true}
                      onOpenLightbox={(projectId, index, triggerId) =>
                        setActiveLightbox({ projectId, index, triggerId })
                      }
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </RetroWindow>

      {/* Accessible Lightbox Modal */}
      {activeProject && activeProject.screenshots && (
        <ImageLightbox
          isOpen={Boolean(activeLightbox)}
          onClose={() => {
            const triggerId = activeLightbox?.triggerId;
            setActiveLightbox(null);
            if (triggerId) {
              setTimeout(() => {
                document.getElementById(triggerId)?.focus();
              }, 40);
            }
          }}
          images={activeProject.screenshots}
          currentIndex={activeLightbox?.index ?? 0}
          onNavigate={(newIndex) => {
            if (activeLightbox) {
              setActiveLightbox({ ...activeLightbox, index: newIndex });
            }
          }}
          projectTitle={activeProject.title}
        />
      )}
    </section>
  );
};
