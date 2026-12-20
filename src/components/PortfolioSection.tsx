import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Maximize2, Play } from 'lucide-react';
import {
  getGoogleDriveEmbedUrl,
  PORTFOLIO_FILTERS,
  PROJECTS,
  type PortfolioFilter,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectVisualFrame } from './ProjectVisualFrame';

interface PortfolioSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  idx,
  onSelectProject,
}: {
  project: ProjectItem;
  idx: number;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const driveEmbedUrl = getGoogleDriveEmbedUrl(project.googleDriveUrl || project.videoUrl);
  const isShortForm = project.format === 'Short-Form';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.3,
        delay: Math.min(idx * 0.03, 0.18),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group rounded-2xl bg-[#0B0B0B] border border-[#292929] hover:border-[#FF5C35]/60 transition-colors duration-200 overflow-hidden flex flex-col"
    >
      {driveEmbedUrl ? (
        <div
          className={`relative w-full overflow-hidden bg-black border-b border-[#292929] ${
            isShortForm ? 'aspect-[9/16]' : 'aspect-video'
          }`}
        >
          <iframe
            src={driveEmbedUrl}
            title={`${project.title} — ${project.format} video`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="w-full h-full border-0"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          aria-label={`Open ${project.title} project details and video player`}
          className={`relative w-full overflow-hidden bg-[#0B0B0B] border-b border-[#292929] block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5C35] ${
            isShortForm ? 'aspect-[9/16]' : 'aspect-video'
          }`}
        >
          <ProjectVisualFrame
            project={project}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0B0B0B]/80 border border-white/20 text-white group-hover:bg-[#FF5C35] group-hover:border-[#FF5C35] transition-all duration-200 group-hover:scale-105">
              <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
            </span>
          </div>
        </button>
      )}

      {/* Minimal Card Footer */}
      <div className="px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-mono-tabular text-[#A0A0A0] truncate">
            {project.index} · {project.format}
          </p>
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="mt-0.5 text-left block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35] rounded-sm"
          >
            <h4 className="font-display text-base sm:text-lg font-semibold text-white group-hover:text-[#FF5C35] transition-colors truncate">
              {project.title}
            </h4>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelectProject(project)}
          aria-label={`Expand ${project.title} in theater modal`}
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#A0A0A0] hover:text-[#FF5C35] hover:bg-[#141414] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35]"
        >
          {driveEmbedUrl ? (
            <Maximize2 className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </motion.article>
  );
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('All Projects');

  const shortFormProjects = useMemo(
    () => PROJECTS.filter((project) => project.format === 'Short-Form'),
    []
  );
  const longFormProjects = useMemo(
    () => PROJECTS.filter((project) => project.format === 'Long-Form'),
    []
  );

  const showShortForm = activeFilter === 'All Projects' || activeFilter === 'Short-Form';
  const showLongForm = activeFilter === 'All Projects' || activeFilter === 'Long-Form';

  return (
    <section
      id="portfolio"
      className="scroll-mt-24 py-20 lg:py-28 border-t border-[#292929] bg-[#141414]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#FF5C35] mb-3">Featured Works</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-white text-balance">
              Selected Works.
            </h2>
            <p className="mt-4 text-base text-[#A0A0A0] leading-relaxed">
              Short-form vertical reels and long-form edits organized by format. Click the expand
              button on any video to view it in theater mode.
            </p>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#0B0B0B] border border-[#292929] self-start lg:self-end"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35] ${
                    isSelected
                      ? 'bg-[#FF5C35] text-white'
                      : 'text-[#A0A0A0] hover:text-white hover:bg-[#1E1E1E]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Short-Form Category Group */}
        {showShortForm && (
          <div className="mt-12">
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#292929]">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Short-Form
              </h3>
              <span className="font-mono-tabular text-xs text-[#A0A0A0]">
                {shortFormProjects.length} videos
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {shortFormProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  idx={idx}
                  onSelectProject={onSelectProject}
                />
              ))}
            </div>
          </div>
        )}

        {/* Long-Form Category Group */}
        {showLongForm && (
          <div className={showShortForm ? 'mt-16' : 'mt-12'}>
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#292929]">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Long-Form
              </h3>
              <span className="font-mono-tabular text-xs text-[#A0A0A0]">
                {longFormProjects.length} videos
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {longFormProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  idx={idx}
                  onSelectProject={onSelectProject}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
