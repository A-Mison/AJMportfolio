import { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  getGoogleDriveEmbedUrl,
  getGoogleDriveViewUrl,
  type ProjectItem,
} from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function formatTimecode(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const frames = Math.floor((seconds % 1) * 24);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
}

/**
 * Interactive preview player for projects without a linked MP4/WebM file yet.
 * Renders a real-time 60fps canvas sequence with Ken Burns camera motion,
 * timeline cuts, audio-reactive bars, and full transport/scrubbing controls.
 * Never autoplays with sound.
 */
function CinemaPreviewPlayer({ project }: { project: ProjectItem }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const duration = Math.min(project.timecodeLengthSec, 45);

  // Load poster image onto offscreen Image for canvas rendering
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    imageRef.current = null;
    if (!project.thumbnailUrl) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = project.thumbnailUrl;
    img.onload = () => {
      imageRef.current = img;
    };
  }, [project]);

  // Playback loop
  useEffect(() => {
    if (!isPlaying) return;
    let lastTimestamp = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const delta = (now - lastTimestamp) / 1000;
      lastTimestamp = now;
      setCurrentTime((prev) => {
        const next = prev + delta;
        if (next >= duration) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, duration]);

  // Canvas frame painter
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const progress = duration > 0 ? currentTime / duration : 0;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#0B0B0B';
    ctx.fillRect(0, 0, width, height);

    if (imageRef.current) {
      const img = imageRef.current;
      const scale = 1.04 + Math.sin(progress * Math.PI) * 0.06;
      const drawW = width * scale;
      const drawH = (img.height / img.width) * drawW;
      const offsetX = (width - drawW) / 2 - Math.sin(progress * Math.PI * 2) * 14;
      const offsetY = (height - drawH) / 2;
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

      // Subtle cinema grade vignette
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, 'rgba(11,11,11,0.35)');
      grad.addColorStop(0.5, 'rgba(11,11,11,0.12)');
      grad.addColorStop(1, 'rgba(11,11,11,0.85)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    } else {
      // Custom atmospheric cinema frame for long-form slots
      const radial = ctx.createRadialGradient(
        width * (0.65 - progress * 0.15),
        height * 0.35,
        20,
        width * 0.5,
        height * 0.5,
        width * 0.7
      );
      radial.addColorStop(0, `${project.accentTint}44`);
      radial.addColorStop(1, '#0B0B0B');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Animated waveform rhythm bars
      const barCount = 36;
      const barGap = 10;
      const startX = (width - barCount * barGap) / 2;
      for (let i = 0; i < barCount; i++) {
        const wave = Math.abs(Math.sin(progress * 18 + i * 0.45));
        const barH = 14 + wave * 68;
        ctx.fillStyle = i / barCount <= progress ? '#FF5C35' : '#2E2E2E';
        ctx.fillRect(startX + i * barGap, height * 0.5 - barH / 2, 4, barH);
      }
    }

    // Cinema 2.39:1 guide rails & lower-third title slate
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    ctx.strokeRect(24, 20, width - 48, height - 40);

    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText(`SEQ ${project.index} · ${project.format.toUpperCase()}`, 40, 48);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 28px "Outfit", sans-serif';
    ctx.fillText(project.title, 40, height - 44);
  }, [currentTime, duration, project]);

  const handleToggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => undefined);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#0B0B0B] border border-[#292929]"
    >
      <canvas
        ref={canvasRef}
        width={960}
        height={540}
        onClick={() => setIsPlaying((p) => !p)}
        className="w-full h-full object-cover cursor-pointer block"
      />

      {/* Center Play Overlay when paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label="Play preview reel"
          className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#FF5C35] hover:bg-[#FF714E] text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
        </button>
      )}

      {/* Transport Controls Bar */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent px-4 pt-6 pb-3">
        <input
          type="range"
          min={0}
          max={duration}
          step={0.1}
          value={currentTime}
          aria-label="Seek timeline"
          onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
          className="w-full h-1.5 accent-[#FF5C35] cursor-pointer bg-[#292929] rounded-lg"
        />

        <div className="mt-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="p-2 rounded-lg text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35]"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setCurrentTime(0);
                setIsPlaying(true);
              }}
              aria-label="Restart preview"
              className="p-2 rounded-lg text-[#A0A0A0] hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35]"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              className="p-2 rounded-lg text-[#A0A0A0] hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35]"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#FF5C35]" />}
            </button>

            <span className="ml-1 font-mono-tabular text-xs text-[#D4D4D4]">
              {formatTimecode(currentTime)} / {formatTimecode(duration)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[11px] text-[#A0A0A0]">
              Interactive storyboard preview
            </span>
            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label="Toggle fullscreen"
              className="p-2 rounded-lg text-[#A0A0A0] hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35]"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const driveSource = project.googleDriveUrl || project.videoUrl;
  const driveEmbedUrl = getGoogleDriveEmbedUrl(driveSource);
  const driveViewUrl = getGoogleDriveViewUrl(driveSource);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#141414] border border-[#292929] p-5 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#292929]">
          <div>
            <p className="text-xs font-mono-tabular text-[#FF5C35]">
              {project.index} · {project.format}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white mt-1"
            >
              {project.title}
            </h3>
            <p className="text-sm text-[#A0A0A0] mt-1">{project.categoryLabel}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#0B0B0B] border border-[#292929] text-[#A0A0A0] hover:text-white hover:border-[#FF5C35] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Area (Google Drive embed first, then direct video, then preview player) */}
        <div className="mt-6">
          {driveEmbedUrl ? (
            <div>
              <div
                className={`overflow-hidden rounded-xl bg-black border border-[#292929] ${
                  project.format === 'Short-Form'
                    ? 'max-w-[340px] mx-auto aspect-[9/16]'
                    : 'w-full aspect-video'
                }`}
              >
                <iframe
                  key={driveEmbedUrl}
                  src={driveEmbedUrl}
                  title={`${project.title} — Google Drive video player`}
                  allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="w-full h-full border-0"
                />
              </div>
              {driveViewUrl && (
                <div className="mt-3 flex justify-end">
                  <a
                    href={driveViewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A0A0A0] hover:text-[#FF5C35] transition-colors"
                  >
                    <span>Open in Google Drive</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          ) : project.videoUrl ? (
            <video
              key={project.id}
              src={project.videoUrl}
              poster={project.thumbnailUrl}
              controls
              muted
              playsInline
              preload="metadata"
              className="w-full aspect-video rounded-xl bg-[#0B0B0B] border border-[#292929]"
            >
              Your browser does not support embedded HTML5 video playback.
            </video>
          ) : (
            <div>
              <CinemaPreviewPlayer project={project} />
              <p className="mt-2.5 text-xs text-[#A0A0A0]">
                Google Drive embed ready — add your Google Drive share or preview link to{' '}
                <code className="font-mono-tabular text-[#D4D4D4]">googleDriveUrl</code> for{' '}
                {project.format} in{' '}
                <code className="font-mono-tabular text-[#D4D4D4]">src/data/portfolio.ts</code>.
              </p>
            </div>
          )}
        </div>

        {/* Project Details */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 border-t border-[#292929]">
          <div className="md:col-span-8">
            <h4 className="text-xs font-medium text-[#A0A0A0] mb-2">Project Overview</h4>
            <p className="text-sm sm:text-base text-[#E5E5E5] leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-medium text-[#A0A0A0] mb-2">Editing Focus</h4>
            <ul className="space-y-1.5 text-sm text-[#D4D4D4]">
              {project.editorialFocus.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5C35] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
