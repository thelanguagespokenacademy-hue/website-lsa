import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Loader2,
  Maximize2,
  MessageCircle,
  Minimize2,
  RotateCw,
} from 'lucide-react';
import { Button } from './ui/Button';
import { useBookingModal } from '../lib/bookingContext';
import { WHATSAPP_DISPLAY } from '../data/siteData';

const CLASSROOM_URL = 'https://lsa-academy.pages.dev/';

export function TakeClassPortal() {
  const { openBookingModal } = useBookingModal();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    const fallbackTimer = window.setTimeout(() => {
      setIsLoading(false);
    }, 8000);
    return () => window.clearTimeout(fallbackTimer);
  }, [isLoading, reloadKey]);

  const handleReload = useCallback(() => {
    setIsLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && stageRef.current?.requestFullscreen) {
        await stageRef.current.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback gracefully if fullscreen is blocked by iframe host policy
    }
  }, []);

  return (
    <section
      className="relative bg-[#09090b] border-b border-white/10"
      aria-label="Take Class — Live Classroom"
    >
      <div className="shell py-4 sm:py-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-white/10">
          <div className="min-w-0">
            <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Take Class
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
              <span>Language Spoken House</span>
              <span aria-hidden="true">·</span>
              <span>Live Classroom Portal</span>
              <span aria-hidden="true">·</span>
              <span>Camera &amp; Microphone Ready</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleReload}
              className="whitespace-nowrap shrink-0"
            >
              <RotateCw className="h-3.5 w-3.5" />
              Reload
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleToggleFullscreen}
              className="whitespace-nowrap shrink-0"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" />
                  Exit Fullscreen
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" />
                  Fullscreen
                </>
              )}
            </Button>
            <Button size="sm" asChild className="whitespace-nowrap shrink-0">
              <a
                href={CLASSROOM_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-track-name="take_class_open_new_tab"
                data-track-interest="trial_booking"
              >
                Open Full Tab
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>

        <div
          ref={stageRef}
          className={`relative mt-4 w-full overflow-hidden border border-white/10 bg-[#0b1410] ${
            isFullscreen
              ? 'h-screen rounded-none border-0 mt-0'
              : 'h-[calc(100svh-180px)] min-h-[600px] sm:min-h-[680px] rounded-2xl'
          }`}
        >
          {isLoading && (
            <div
              className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0b1410]/95 text-center px-6"
              aria-live="polite"
            >
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm font-medium text-foreground">Loading Live Classroom…</p>
              <p className="text-xs text-muted-foreground max-w-sm">
                Allow camera and microphone permissions when prompted to join your live session.
              </p>
            </div>
          )}

          <iframe
            key={reloadKey}
            src={CLASSROOM_URL}
            title="LSA Academy — Live Classroom"
            onLoad={() => setIsLoading(false)}
            allow="camera; microphone; display-capture; fullscreen; autoplay; clipboard-read; clipboard-write; speaker-selection"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="block h-full w-full border-0 bg-[#0b1410]"
          />
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/10 bg-[#110f0f]/80 px-4 py-3">
          <div className="text-xs sm:text-sm text-muted-foreground">
            Need help joining your batch or want to book a 1-day free trial class? Message us on
            WhatsApp (<span className="text-foreground font-medium tabular-nums">{WHATSAPP_DISPLAY}</span>).
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => openBookingModal('Free Trial Consultation / General Inquiry')}
            data-track-name="take_class_whatsapp_help"
            data-track-interest="trial_booking"
            className="whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <MessageCircle className="h-3.5 w-3.5 text-primary" />
            WhatsApp Support
          </Button>
        </div>
      </div>
    </section>
  );
}
