import { useState } from 'react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualFrameProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Renders either the project's generated raster film still (with fallback protection)
 * or a custom editorial SVG/CSS cinema frame composition for secondary long-form slots.
 */
export function ProjectVisualFrame({ project, className = '' }: ProjectVisualFrameProps) {
  const [imgError, setImgError] = useState(false);

  if (project.thumbnailUrl && !imgError) {
    return (
      <img
        src={project.thumbnailUrl}
        alt={`${project.title} — ${project.categoryLabel}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#101010] flex flex-col justify-between p-6 select-none ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 78% 24%, ${project.accentTint}26, transparent 58%), linear-gradient(155deg, #171717 0%, #0B0B0B 100%)`,
      }}
    >
      {/* Bespoke cinema vector artwork tailored per project motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 480 320"
        className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Subtle 2.39:1 letterbox & viewfinder crop guides */}
        <line x1="0" y1="36" x2="480" y2="36" stroke="#292929" strokeWidth="1" />
        <line x1="0" y1="284" x2="480" y2="284" stroke="#292929" strokeWidth="1" />
        <path d="M24 58 V46 H36 M444 46 H456 V58 M24 262 V274 H36 M444 274 H456 V262" fill="none" stroke={project.accentTint} strokeWidth="1.5" strokeOpacity="0.65" />

        {project.motif === 'documentary' && (
          <g>
            {/* Archival film reel & timeline tracks */}
            <circle cx="340" cy="145" r="76" fill="none" stroke="#2E2E2E" strokeWidth="1.2" />
            <circle cx="340" cy="145" r="48" fill="none" stroke={project.accentTint} strokeWidth="1.2" strokeOpacity="0.5" strokeDasharray="6 6" />
            <circle cx="340" cy="145" r="10" fill={project.accentTint} fillOpacity="0.85" />
            <path d="M40 220 Q120 175 190 212 T340 198 T440 214" fill="none" stroke={project.accentTint} strokeWidth="1.8" strokeOpacity="0.7" />
          </g>
        )}

        {project.motif === 'creator' && (
          <g>
            {/* Studio monitor framing grid & timeline bars */}
            <rect x="86" y="76" width="308" height="168" rx="4" fill="none" stroke="#2D2D2D" strokeWidth="1.2" />
            <line x1="240" y1="76" x2="240" y2="244" stroke="#262626" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="86" y1="160" x2="394" y2="160" stroke="#262626" strokeWidth="1" strokeDasharray="4 4" />
            <rect x="116" y="206" width="84" height="8" rx="2" fill={project.accentTint} fillOpacity="0.75" />
            <rect x="210" y="206" width="110" height="8" rx="2" fill="#3A3A3A" />
            <rect x="140" y="220" width="142" height="6" rx="2" fill="#2A2A2A" />
          </g>
        )}

        {project.motif === 'farm' && (
          <g>
            {/* Horizon sunrise contours */}
            <circle cx="330" cy="112" r="34" fill={project.accentTint} fillOpacity="0.22" />
            <path d="M0 195 Q130 148 250 182 T480 164" fill="none" stroke={project.accentTint} strokeWidth="1.6" strokeOpacity="0.65" />
            <path d="M0 224 Q160 182 300 214 T480 196" fill="none" stroke="#3B4234" strokeWidth="1.4" />
            <path d="M0 254 Q180 222 330 248 T480 232" fill="none" stroke="#2A2F26" strokeWidth="1.2" />
          </g>
        )}

        {project.motif === 'event' && (
          <g>
            {/* Stage spotlight beams & live waveform */}
            <polygon points="150,36 225,284 75,284" fill={project.accentTint} fillOpacity="0.09" />
            <polygon points="330,36 420,284 240,284" fill="#FFFFFF" fillOpacity="0.04" />
            <g stroke={project.accentTint} strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.8">
              <line x1="160" y1="170" x2="160" y2="210" />
              <line x1="176" y1="152" x2="176" y2="228" />
              <line x1="192" y1="138" x2="192" y2="242" />
              <line x1="208" y1="160" x2="208" y2="220" />
              <line x1="224" y1="146" x2="224" y2="234" />
              <line x1="240" y1="128" x2="240" y2="252" />
              <line x1="256" y1="156" x2="256" y2="224" />
              <line x1="272" y1="168" x2="272" y2="212" />
              <line x1="288" y1="142" x2="288" y2="238" />
              <line x1="304" y1="164" x2="304" y2="216" />
            </g>
          </g>
        )}
      </svg>

      {/* Clean Corner Frame Metadata */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tabular text-[#A0A0A0]">
        <span>REC · {project.index}</span>
        <span>{project.format.toUpperCase()}</span>
      </div>

      <div className="relative z-10">
        <p className="font-mono-tabular text-xs text-[#A0A0A0]">{project.duration}</p>
        <p className="font-display text-xl font-bold text-white mt-1 leading-tight">
          {project.title}
        </p>
      </div>
    </div>
  );
}
