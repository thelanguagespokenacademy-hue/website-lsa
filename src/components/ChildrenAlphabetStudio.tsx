import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Eraser,
  Hand,
  Moon,
  Paintbrush,
  Printer,
  RotateCcw,
  Save,
  Sparkles,
  Sun,
  Trash2,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ABC_LETTERS,
  INK_COLORS,
  playAbcAudio,
  playUrduAudio,
  URDU_LETTERS,
  type UrduIllustrationType,
  type UrduLetterItem,
} from '../data/alphabetStudioData';
import { trackEvent } from '../lib/analytics';

type ScriptType = 'abc' | 'urdu';
type UrduMode = 'notebook' | 'canvas';
type StageMode = 'fill' | 'tap-play';
type DrawTool = 'brush' | 'eraser';
type AudioMode = 'letter' | 'letter-and-word';
type NotebookMode = 'single-worksheet' | 'multi-page';

interface SavedStrokeEntry {
  dataUrl: string;
  coveragePct: number;
}

const ABC_STORAGE_KEY = 'alphabet-studio-drawings-v1';
const URDU_STORAGE_KEY = 'alphabet-studio-urdu-drawings-v1';
const URDU_NOTEBOOK_STORAGE_KEY = 'urdu-notebook-practice-v1';
const STUDIO_THEME_KEY = 'alphabet-theme';

const HOLLOW_WIDTH = 880;
const HOLLOW_HEIGHT = 540;
const NOTEBOOK_WIDTH = 880;
const NOTEBOOK_HEIGHT = 1040;

function drawUrduIllustration(
  ctx: CanvasRenderingContext2D,
  kind: UrduIllustrationType,
  cx: number,
  cy: number,
  strokeColor: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (kind) {
    case 'cap':
      ctx.beginPath();
      ctx.arc(0, -56, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-78, 12);
      ctx.bezierCurveTo(-78, -50, -34, -56, 0, -52);
      ctx.bezierCurveTo(42, -52, 68, -22, 68, 12);
      ctx.quadraticCurveTo(0, 26, -78, 12);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -48);
      ctx.quadraticCurveTo(-24, -18, -24, 18);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-24, 16);
      ctx.quadraticCurveTo(56, -8, 102, 24);
      ctx.quadraticCurveTo(40, 44, -36, 30);
      ctx.quadraticCurveTo(-30, 22, -24, 16);
      ctx.stroke();
      break;
    case 'pomegranate':
    case 'fruit':
      ctx.beginPath();
      ctx.moveTo(-14, -48);
      ctx.lineTo(-6, -64);
      ctx.lineTo(0, -52);
      ctx.lineTo(8, -64);
      ctx.lineTo(14, -48);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 4, 52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(-18, -8, 10, 14, -0.3, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'mango':
      ctx.beginPath();
      ctx.moveTo(8, -58);
      ctx.quadraticCurveTo(18, -38, 38, -24);
      ctx.bezierCurveTo(64, 4, 44, 58, -4, 54);
      ctx.bezierCurveTo(-48, 50, -54, -4, -18, -34);
      ctx.quadraticCurveTo(-4, -44, 8, -58);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(12, -52);
      ctx.quadraticCurveTo(46, -66, 54, -42);
      ctx.quadraticCurveTo(32, -32, 12, -52);
      ctx.stroke();
      break;
    case 'duck':
      ctx.beginPath();
      ctx.ellipse(-8, 16, 54, 34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(34, -26, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(54, -28);
      ctx.lineTo(80, -22);
      ctx.lineTo(54, -14);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(40, -30, 3, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'kite':
      ctx.beginPath();
      ctx.moveTo(0, -64);
      ctx.lineTo(48, -10);
      ctx.lineTo(0, 52);
      ctx.lineTo(-48, -10);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -64);
      ctx.lineTo(0, 52);
      ctx.moveTo(-48, -10);
      ctx.lineTo(48, -10);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 52);
      ctx.quadraticCurveTo(18, 68, -6, 80);
      ctx.stroke();
      break;
    case 'butterfly':
      ctx.beginPath();
      ctx.ellipse(0, 4, 8, 40, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(-34, -16, 30, 22, -0.3, 0, Math.PI * 2);
      ctx.ellipse(34, -16, 30, 22, 0.3, 0, Math.PI * 2);
      ctx.ellipse(-28, 22, 22, 18, 0.3, 0, Math.PI * 2);
      ctx.ellipse(28, 22, 22, 18, -0.3, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'jug':
      ctx.beginPath();
      ctx.moveTo(-24, -50);
      ctx.lineTo(24, -50);
      ctx.lineTo(34, 44);
      ctx.quadraticCurveTo(0, 56, -34, 44);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(36, -6, 18, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      break;
    case 'moon':
      ctx.beginPath();
      ctx.arc(8, 0, 50, 0.55, Math.PI * 2 - 0.55);
      ctx.quadraticCurveTo(-8, 0, 28, -26);
      ctx.stroke();
      break;
    case 'house':
      ctx.beginPath();
      ctx.moveTo(-58, -8);
      ctx.lineTo(0, -56);
      ctx.lineTo(58, -8);
      ctx.closePath();
      ctx.stroke();
      ctx.strokeRect(-44, -8, 88, 60);
      ctx.strokeRect(-14, 16, 28, 36);
      break;
    case 'tree':
      ctx.strokeRect(-12, 14, 24, 44);
      ctx.beginPath();
      ctx.arc(0, -14, 44, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'fish':
      ctx.beginPath();
      ctx.ellipse(-8, 0, 48, 28, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(40, 0);
      ctx.lineTo(68, -24);
      ctx.lineTo(68, 24);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-34, -6, 4, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'star':
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const radius = i % 2 === 0 ? 52 : 22;
        const angle = (i * Math.PI) / 5 - Math.PI / 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
      break;
    case 'leaf':
      ctx.beginPath();
      ctx.moveTo(0, -54);
      ctx.quadraticCurveTo(50, -10, 0, 50);
      ctx.quadraticCurveTo(-50, -10, 0, -54);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -40);
      ctx.lineTo(0, 62);
      ctx.stroke();
      break;
    case 'lamp':
      ctx.beginPath();
      ctx.moveTo(-28, -46);
      ctx.lineTo(28, -46);
      ctx.lineTo(44, 2);
      ctx.lineTo(-44, 2);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.lineTo(0, 44);
      ctx.moveTo(-24, 44);
      ctx.lineTo(24, 44);
      ctx.stroke();
      break;
    default:
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * 40, Math.sin(angle) * 40);
        ctx.lineTo(Math.cos(angle) * 56, Math.sin(angle) * 56);
        ctx.stroke();
      }
  }

  ctx.restore();
}

interface HollowLetterCanvasProps {
  letter: string;
  titleLabel: string;
  subtitleHint: string;
  isUrdu: boolean;
  isDark: boolean;
  stageMode: StageMode;
  onStageModeChange: (mode: StageMode) => void;
  drawTool: DrawTool;
  brushColor: string;
  brushSize: number;
  keepInsideOutline: boolean;
  isAnimating: boolean;
  savedStrokeDataUrl?: string;
  onSaveStrokeLayer: (letter: string, dataUrl: string | null, coveragePct: number) => void;
  onTriggerAnimateAndSound: () => void;
  onPrevLetter: () => void;
  onNextLetter: () => void;
}

function HollowLetterCanvas({
  letter,
  titleLabel,
  subtitleHint,
  isUrdu,
  isDark,
  stageMode,
  onStageModeChange,
  drawTool,
  brushColor,
  brushSize,
  keepInsideOutline,
  isAnimating,
  savedStrokeDataUrl,
  onSaveStrokeLayer,
  onTriggerAnimateAndSound,
  onPrevLetter,
  onNextLetter,
}: HollowLetterCanvasProps) {
  const displayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const undoStackRef = useRef<ImageData[]>([]);
  const [canUndo, setCanUndo] = useState(false);
  const [coveragePct, setCoveragePct] = useState(0);

  const fontSpec = isUrdu
    ? '700 320px "Noto Naskh Arabic", "Noto Nastaliq Urdu", serif'
    : '800 385px "Bricolage Grotesque", sans-serif';
  const centerY = isUrdu ? HOLLOW_HEIGHT / 2 - 12 : HOLLOW_HEIGHT / 2 + 18;

  const ensureOffscreenCanvases = useCallback(() => {
    if (!strokesCanvasRef.current) {
      const c = document.createElement('canvas');
      c.width = HOLLOW_WIDTH;
      c.height = HOLLOW_HEIGHT;
      strokesCanvasRef.current = c;
    }
    if (!maskCanvasRef.current) {
      const c = document.createElement('canvas');
      c.width = HOLLOW_WIDTH;
      c.height = HOLLOW_HEIGHT;
      maskCanvasRef.current = c;
    }
  }, []);

  const renderMask = useCallback(
    (char: string) => {
      ensureOffscreenCanvases();
      const maskCanvas = maskCanvasRef.current;
      if (!maskCanvas) return;
      const ctx = maskCanvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      ctx.clearRect(0, 0, HOLLOW_WIDTH, HOLLOW_HEIGHT);
      ctx.font = fontSpec;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#000000';
      ctx.fillText(char, HOLLOW_WIDTH / 2, centerY);
    },
    [centerY, ensureOffscreenCanvases, fontSpec]
  );

  const computeCoverage = useCallback(() => {
    const maskCanvas = maskCanvasRef.current;
    const strokesCanvas = strokesCanvasRef.current;
    if (!maskCanvas || !strokesCanvas) return 0;
    const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true });
    const strokesCtx = strokesCanvas.getContext('2d', { willReadFrequently: true });
    if (!maskCtx || !strokesCtx) return 0;

    const maskData = maskCtx.getImageData(0, 0, HOLLOW_WIDTH, HOLLOW_HEIGHT).data;
    const strokeData = strokesCtx.getImageData(0, 0, HOLLOW_WIDTH, HOLLOW_HEIGHT).data;
    let totalInside = 0;
    let filledInside = 0;
    for (let i = 3; i < maskData.length; i += 16) {
      if (maskData[i] > 128) {
        totalInside++;
        if (strokeData[i] > 32) {
          filledInside++;
        }
      }
    }
    if (totalInside === 0) return 0;
    return Math.min(100, Math.round((filledInside / totalInside) * 100));
  }, []);

  const compositeDisplay = useCallback(() => {
    ensureOffscreenCanvases();
    const display = displayCanvasRef.current;
    const strokes = strokesCanvasRef.current;
    const mask = maskCanvasRef.current;
    if (!display || !strokes || !mask) return;
    const ctx = display.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, HOLLOW_WIDTH, HOLLOW_HEIGHT);

    // Base faint fill inside letter
    ctx.save();
    ctx.font = fontSpec;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.45)' : 'rgba(241, 245, 249, 0.9)';
    ctx.fillText(letter, HOLLOW_WIDTH / 2, centerY);
    ctx.restore();

    if (keepInsideOutline) {
      const temp = document.createElement('canvas');
      temp.width = HOLLOW_WIDTH;
      temp.height = HOLLOW_HEIGHT;
      const tctx = temp.getContext('2d');
      if (tctx) {
        tctx.drawImage(strokes, 0, 0);
        tctx.globalCompositeOperation = 'destination-in';
        tctx.drawImage(mask, 0, 0);
        ctx.drawImage(temp, 0, 0);
      }
    } else {
      ctx.drawImage(strokes, 0, 0);
    }

    // Hollow outer outline + inner dashed guideline
    ctx.save();
    ctx.font = fontSpec;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = isUrdu ? 4 : 4.5;
    ctx.strokeStyle = isDark ? '#94A3B8' : '#475569';
    ctx.strokeText(letter, HOLLOW_WIDTH / 2, centerY);

    ctx.setLineDash([7, 8]);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.35)';
    ctx.strokeText(letter, HOLLOW_WIDTH / 2, centerY);
    ctx.restore();
  }, [centerY, ensureOffscreenCanvases, fontSpec, isDark, isUrdu, keepInsideOutline, letter]);

  useEffect(() => {
    ensureOffscreenCanvases();
    renderMask(letter);
    undoStackRef.current = [];
    setCanUndo(false);
    const strokesCtx = strokesCanvasRef.current?.getContext('2d');
    if (!strokesCtx) return;
    strokesCtx.clearRect(0, 0, HOLLOW_WIDTH, HOLLOW_HEIGHT);
    if (savedStrokeDataUrl) {
      const img = new Image();
      img.onload = () => {
        strokesCtx.clearRect(0, 0, HOLLOW_WIDTH, HOLLOW_HEIGHT);
        strokesCtx.drawImage(img, 0, 0);
        setCoveragePct(computeCoverage());
        compositeDisplay();
      };
      img.src = savedStrokeDataUrl;
    } else {
      setCoveragePct(0);
      compositeDisplay();
    }
  }, [letter, savedStrokeDataUrl, ensureOffscreenCanvases, renderMask, computeCoverage, compositeDisplay]);

  useEffect(() => {
    compositeDisplay();
  }, [compositeDisplay]);

  const pushUndoSnapshot = () => {
    const strokes = strokesCanvasRef.current;
    if (!strokes) return;
    const ctx = strokes.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const snapshot = ctx.getImageData(0, 0, HOLLOW_WIDTH, HOLLOW_HEIGHT);
    undoStackRef.current = [...undoStackRef.current.slice(-19), snapshot];
    setCanUndo(true);
  };

  const persistLayer = useCallback(() => {
    const strokes = strokesCanvasRef.current;
    if (!strokes) return;
    const pct = computeCoverage();
    setCoveragePct(pct);
    onSaveStrokeLayer(letter, strokes.toDataURL('image/png'), pct);
  }, [computeCoverage, letter, onSaveStrokeLayer]);

  const toCanvasCoords = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = displayCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * HOLLOW_WIDTH,
      y: ((e.clientY - rect.top) / rect.height) * HOLLOW_HEIGHT,
    };
  };

  const drawSegment = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const strokes = strokesCanvasRef.current;
    if (!strokes) return;
    const ctx = strokes.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;
    if (drawTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = brushColor;
    }
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.restore();
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (stageMode === 'tap-play') {
      onTriggerAnimateAndSound();
      return;
    }
    const canvas = displayCanvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    pushUndoSnapshot();
    isDrawingRef.current = true;
    const pt = toCanvasCoords(e);
    lastPointRef.current = pt;
    drawSegment(pt, { x: pt.x + 0.01, y: pt.y + 0.01 });
    compositeDisplay();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (stageMode !== 'fill' || !isDrawingRef.current || !lastPointRef.current) return;
    const pt = toCanvasCoords(e);
    drawSegment(lastPointRef.current, pt);
    lastPointRef.current = pt;
    compositeDisplay();
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    persistLayer();
  };

  const handleUndo = () => {
    const strokes = strokesCanvasRef.current;
    if (!strokes || undoStackRef.current.length === 0) return;
    const ctx = strokes.getContext('2d');
    if (!ctx) return;
    const prev = undoStackRef.current[undoStackRef.current.length - 1];
    undoStackRef.current = undoStackRef.current.slice(0, -1);
    setCanUndo(undoStackRef.current.length > 0);
    ctx.putImageData(prev, 0, 0);
    compositeDisplay();
    persistLayer();
  };

  const handleClear = () => {
    const strokes = strokesCanvasRef.current;
    if (!strokes) return;
    const ctx = strokes.getContext('2d');
    if (!ctx) return;
    pushUndoSnapshot();
    ctx.clearRect(0, 0, HOLLOW_WIDTH, HOLLOW_HEIGHT);
    setCoveragePct(0);
    onSaveStrokeLayer(letter, null, 0);
    compositeDisplay();
  };

  const handleSavePng = () => {
    const display = displayCanvasRef.current;
    if (!display) return;
    const out = document.createElement('canvas');
    out.width = HOLLOW_WIDTH;
    out.height = HOLLOW_HEIGHT;
    const octx = out.getContext('2d');
    if (!octx) return;
    octx.fillStyle = isDark ? '#020617' : '#FFFFFF';
    octx.fillRect(0, 0, HOLLOW_WIDTH, HOLLOW_HEIGHT);
    octx.drawImage(display, 0, 0);
    const link = document.createElement('a');
    link.download = `alphabet-studio-${letter}.png`;
    link.href = out.toDataURL('image/png');
    link.click();
  };

  const cardBg = isDark
    ? 'border-slate-800 bg-slate-900 text-slate-100'
    : 'border-slate-200 bg-white text-slate-900';
  const borderSub = isDark ? 'border-slate-800' : 'border-slate-200';
  const iconBtnClass = isDark
    ? 'border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100';

  return (
    <div className={`flex flex-col rounded-2xl border ${cardBg}`}>
      <div className={`flex flex-wrap items-center justify-between gap-3 border-b ${borderSub} px-5 py-4`}>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onPrevLetter}
            aria-label="Previous letter"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer ${iconBtnClass}`}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <div className={`flex items-center gap-2 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              <span>{titleLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{coveragePct}% filled</span>
            </div>
            <p className={`text-sm font-medium ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {subtitleHint}
            </p>
          </div>
          <button
            type="button"
            onClick={onNextLetter}
            aria-label="Next letter"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer ${iconBtnClass}`}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Canvas interaction mode"
          className={`flex items-center gap-1 rounded-lg border p-1 ${
            isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-100'
          }`}
        >
          <button
            type="button"
            role="tab"
            aria-selected={stageMode === 'fill'}
            onClick={() => onStageModeChange('fill')}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              stageMode === 'fill'
                ? isDark
                  ? 'bg-slate-800 text-slate-50 shadow-sm'
                  : 'bg-white text-slate-950 shadow-sm'
                : isDark
                  ? 'text-slate-400 hover:text-slate-100'
                  : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            <Paintbrush className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fill by Hand</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={stageMode === 'tap-play'}
            onClick={() => onStageModeChange('tap-play')}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              stageMode === 'tap-play'
                ? isDark
                  ? 'bg-slate-800 text-slate-50 shadow-sm'
                  : 'bg-white text-slate-950 shadow-sm'
                : isDark
                  ? 'text-slate-400 hover:text-slate-100'
                  : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            <Hand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tap to Animate</span>
          </button>
        </div>
      </div>

      <div
        className={`relative overflow-hidden p-4 sm:p-6 ${
          isDark
            ? 'bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px]'
            : 'bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]'
        }`}
      >
        <div
          className={`relative mx-auto aspect-[880/540] w-full overflow-hidden rounded-xl border shadow-sm ${
            isDark ? 'border-slate-800 bg-slate-950/90' : 'border-slate-200 bg-white/95'
          } ${isAnimating ? 'animate-character-pop' : ''}`}
        >
          <canvas
            ref={displayCanvasRef}
            width={HOLLOW_WIDTH}
            height={HOLLOW_HEIGHT}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label={`Interactive canvas for hollow letter ${letter}`}
            className={`h-full w-full touch-none ${
              stageMode === 'tap-play'
                ? 'cursor-pointer'
                : drawTool === 'eraser'
                  ? 'cursor-cell'
                  : 'cursor-crosshair'
            }`}
          />
          <div
            className={`pointer-events-none absolute right-4 bottom-3 text-xs ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {stageMode === 'tap-play'
              ? `Click character ${letter} to animate and play sound`
              : keepInsideOutline
                ? 'Drawing stays cleanly inside the letter outline'
                : 'Freehand drawing mode active'}
          </div>
        </div>
      </div>

      <div className={`flex flex-wrap items-center justify-between gap-3 border-t ${borderSub} px-5 py-4`}>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onTriggerAnimateAndSound}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-sky-500 text-slate-950 hover:bg-sky-400'
                : 'bg-sky-600 text-white hover:bg-sky-700'
            }`}
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Animate &amp; Play Sound</span>
          </button>

          <button
            type="button"
            onClick={handleUndo}
            disabled={!canUndo}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Undo</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleSavePng}
          className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer whitespace-nowrap shrink-0 ${
            isDark
              ? 'border-slate-800 bg-slate-950 text-slate-200 hover:bg-slate-800'
              : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
          }`}
        >
          <Save className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Save PNG</span>
        </button>
      </div>
    </div>
  );
}

interface UrduNotebookCanvasProps {
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  isDark: boolean;
  drawTool: DrawTool;
  brushColor: string;
  brushSize: number;
  onPlaySound: (item: UrduLetterItem) => void;
}

function UrduNotebookCanvas({
  selectedIndex,
  onSelectIndex,
  isDark,
  drawTool,
  brushColor,
  brushSize,
  onPlaySound,
}: UrduNotebookCanvasProps) {
  const [notebookMode, setNotebookMode] = useState<NotebookMode>('single-worksheet');
  const totalMultiPages = Math.ceil(URDU_LETTERS.length / 6);
  const currentMultiPage = Math.floor(selectedIndex / 6);

  const pageLetters = useMemo(() => {
    const start = currentMultiPage * 6;
    return URDU_LETTERS.slice(start, start + 6);
  }, [currentMultiPage]);

  const activeItem = URDU_LETTERS[selectedIndex] ?? URDU_LETTERS[0];
  const sheetKey =
    notebookMode === 'single-worksheet'
      ? `single-${activeItem.letter}`
      : `multi-page-${currentMultiPage}`;

  const displayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const undoStackRef = useRef<ImageData[]>([]);
  const [canUndo, setCanUndo] = useState(false);

  const [savedSheets, setSavedSheets] = useState<Record<string, string>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = localStorage.getItem(URDU_NOTEBOOK_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(URDU_NOTEBOOK_STORAGE_KEY, JSON.stringify(savedSheets));
    } catch {
      // ignore storage errors
    }
  }, [savedSheets]);

  const ensureStrokeLayer = useCallback(() => {
    if (!strokesCanvasRef.current) {
      const c = document.createElement('canvas');
      c.width = NOTEBOOK_WIDTH;
      c.height = NOTEBOOK_HEIGHT;
      strokesCanvasRef.current = c;
    }
  }, []);

  const renderWorksheet = useCallback(() => {
    ensureStrokeLayer();
    const display = displayCanvasRef.current;
    const strokes = strokesCanvasRef.current;
    if (!display || !strokes) return;
    const ctx = display.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, NOTEBOOK_WIDTH, NOTEBOOK_HEIGHT);

    const paperBg = isDark ? '#0B1220' : '#FFFFFF';
    const gridStroke = isDark ? '#334155' : '#CBD5E1';
    const baselineStroke = isDark ? 'rgba(34, 197, 94, 0.35)' : 'rgba(22, 163, 74, 0.45)';
    const inkColor = isDark ? '#E2E8F0' : '#0F172A';
    const dashedTraceColor = isDark ? 'rgba(148, 163, 184, 0.55)' : 'rgba(71, 85, 105, 0.55)';

    ctx.fillStyle = paperBg;
    ctx.fillRect(0, 0, NOTEBOOK_WIDTH, NOTEBOOK_HEIGHT);

    if (notebookMode === 'single-worksheet') {
      ctx.strokeStyle = gridStroke;
      ctx.lineWidth = 2;
      ctx.strokeRect(48, 36, 784, 270);

      drawUrduIllustration(ctx, activeItem.illustration, 243, 171, inkColor);

      ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = isDark ? '#94A3B8' : '#64748B';
      ctx.textAlign = 'center';
      ctx.fillText(`${activeItem.wordUrdu} · ${activeItem.wordEnglish}`, 243, 286);

      ctx.beginPath();
      ctx.setLineDash([6, 6]);
      ctx.moveTo(458, 60);
      ctx.lineTo(458, 282);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.save();
      ctx.font = '700 185px "Noto Naskh Arabic", "Noto Nastaliq Urdu", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = inkColor;
      ctx.strokeText(activeItem.letter, 643, 164);
      ctx.restore();

      ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = isDark ? '#38BDF8' : '#0284C7';
      ctx.textAlign = 'center';
      ctx.fillText(
        `${activeItem.urduName} — ${activeItem.romanName} (${activeItem.phoneticCue})`,
        643,
        286
      );

      for (let row = 0; row < 5; row++) {
        const y = 338 + row * 128;
        ctx.save();
        ctx.strokeStyle = baselineStroke;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(48, y + 92.16);
        ctx.lineTo(832, y + 92.16);
        ctx.stroke();
        ctx.restore();

        for (let col = 0; col < 4; col++) {
          const x = 48 + col * 196;
          ctx.strokeStyle = gridStroke;
          ctx.lineWidth = 1.25;
          ctx.strokeRect(x, y, 196, 128);

          if (row < 4) {
            ctx.save();
            ctx.font = '700 72px "Noto Naskh Arabic", serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.setLineDash([3, 4]);
            ctx.lineWidth = 2;
            ctx.strokeStyle = dashedTraceColor;
            ctx.strokeText(activeItem.letter, x + 98, y + 64);
            ctx.restore();
          }
        }
      }
    } else {
      const colWidth = 800 / 6;
      pageLetters.forEach((item, rIdx) => {
        const y = 36 + rIdx * 156;
        ctx.save();
        ctx.strokeStyle = baselineStroke;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(40, y + 112.32);
        ctx.lineTo(40 + colWidth * 5, y + 112.32);
        ctx.stroke();
        ctx.restore();

        for (let col = 0; col < 6; col++) {
          const x = 40 + col * colWidth;
          ctx.strokeStyle = gridStroke;
          ctx.lineWidth = 1.25;
          ctx.strokeRect(x, y, colWidth, 156);

          if (col === 5) {
            ctx.save();
            ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.55)' : 'rgba(241, 245, 249, 0.85)';
            ctx.fillRect(x + 1, y + 1, colWidth - 2, 154);
            ctx.font = '700 66px "Noto Naskh Arabic", serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = inkColor;
            ctx.fillText(item.letter, x + colWidth / 2, y + 67.08);
            ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
            ctx.fillStyle = isDark ? '#38BDF8' : '#0284C7';
            ctx.fillText(`${item.urduName} · ${item.romanName}`, x + colWidth / 2, y + 156 - 22);
            ctx.restore();
          } else if (col >= 1) {
            const opacities = [0.18, 0.28, 0.42, 0.62];
            const alpha = opacities[col - 1] ?? 0.4;
            ctx.save();
            ctx.font = '700 66px "Noto Naskh Arabic", serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.setLineDash([3, 4]);
            ctx.lineWidth = 1.8;
            ctx.strokeStyle = isDark
              ? `rgba(148, 163, 184, ${alpha})`
              : `rgba(51, 65, 85, ${alpha})`;
            ctx.strokeText(item.letter, x + colWidth / 2, y + 78);
            ctx.restore();
          }
        }
      });
    }

    ctx.drawImage(strokes, 0, 0);
  }, [activeItem, ensureStrokeLayer, isDark, notebookMode, pageLetters]);

  useEffect(() => {
    ensureStrokeLayer();
    undoStackRef.current = [];
    setCanUndo(false);
    const strokesCtx = strokesCanvasRef.current?.getContext('2d');
    if (!strokesCtx) return;
    strokesCtx.clearRect(0, 0, NOTEBOOK_WIDTH, NOTEBOOK_HEIGHT);

    const saved = savedSheets[sheetKey];
    if (saved) {
      const img = new Image();
      img.onload = () => {
        strokesCtx.clearRect(0, 0, NOTEBOOK_WIDTH, NOTEBOOK_HEIGHT);
        strokesCtx.drawImage(img, 0, 0);
        renderWorksheet();
      };
      img.src = saved;
    } else {
      renderWorksheet();
    }
  }, [sheetKey, savedSheets, ensureStrokeLayer, renderWorksheet]);

  useEffect(() => {
    renderWorksheet();
  }, [renderWorksheet]);

  const pushUndoSnapshot = () => {
    const strokes = strokesCanvasRef.current;
    if (!strokes) return;
    const ctx = strokes.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const snap = ctx.getImageData(0, 0, NOTEBOOK_WIDTH, NOTEBOOK_HEIGHT);
    undoStackRef.current = [...undoStackRef.current.slice(-19), snap];
    setCanUndo(true);
  };

  const persistSheet = () => {
    const strokes = strokesCanvasRef.current;
    if (!strokes) return;
    setSavedSheets((prev) => ({ ...prev, [sheetKey]: strokes.toDataURL('image/png') }));
  };

  const toCanvasCoords = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const display = displayCanvasRef.current;
    if (!display) return { x: 0, y: 0 };
    const rect = display.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * NOTEBOOK_WIDTH,
      y: ((e.clientY - rect.top) / rect.height) * NOTEBOOK_HEIGHT,
    };
  };

  const drawSegment = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const strokes = strokesCanvasRef.current;
    if (!strokes) return;
    const ctx = strokes.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(4, Math.round(brushSize * 0.45));
    if (drawTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = brushColor;
    }
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.restore();
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const display = displayCanvasRef.current;
    if (!display) return;
    display.setPointerCapture(e.pointerId);
    pushUndoSnapshot();
    isDrawingRef.current = true;
    const pt = toCanvasCoords(e);
    lastPointRef.current = pt;
    drawSegment(pt, { x: pt.x + 0.01, y: pt.y + 0.01 });
    renderWorksheet();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const pt = toCanvasCoords(e);
    drawSegment(lastPointRef.current, pt);
    lastPointRef.current = pt;
    renderWorksheet();
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    persistSheet();
  };

  const handleUndo = () => {
    const strokes = strokesCanvasRef.current;
    if (!strokes || undoStackRef.current.length === 0) return;
    const ctx = strokes.getContext('2d');
    if (!ctx) return;
    const prev = undoStackRef.current[undoStackRef.current.length - 1];
    undoStackRef.current = undoStackRef.current.slice(0, -1);
    setCanUndo(undoStackRef.current.length > 0);
    ctx.putImageData(prev, 0, 0);
    renderWorksheet();
    persistSheet();
  };

  const handleClearSheet = () => {
    const strokes = strokesCanvasRef.current;
    if (!strokes) return;
    const ctx = strokes.getContext('2d');
    if (!ctx) return;
    pushUndoSnapshot();
    ctx.clearRect(0, 0, NOTEBOOK_WIDTH, NOTEBOOK_HEIGHT);
    renderWorksheet();
    setSavedSheets((prev) => {
      const next = { ...prev };
      delete next[sheetKey];
      return next;
    });
  };

  const handleSavePng = () => {
    const display = displayCanvasRef.current;
    if (!display) return;
    const link = document.createElement('a');
    link.download = `urdu-notebook-${sheetKey}.png`;
    link.href = display.toDataURL('image/png');
    link.click();
  };

  const cardBg = isDark
    ? 'border-slate-800 bg-slate-900 text-slate-100'
    : 'border-slate-200 bg-white text-slate-900';
  const borderSub = isDark ? 'border-slate-800' : 'border-slate-200';
  const iconBtnClass = isDark
    ? 'border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100';

  return (
    <div className={`flex flex-col rounded-2xl border ${cardBg}`}>
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b ${borderSub} px-5 py-4 print:hidden`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              onSelectIndex(
                notebookMode === 'single-worksheet'
                  ? (selectedIndex - 1 + URDU_LETTERS.length) % URDU_LETTERS.length
                  : ((currentMultiPage - 1 + totalMultiPages) % totalMultiPages) * 6
              )
            }
            aria-label="Previous notebook sheet"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors cursor-pointer ${iconBtnClass}`}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {notebookMode === 'single-worksheet'
                ? `Worksheet · ${activeItem.urduName} (${activeItem.romanName})`
                : `Notebook Page ${currentMultiPage + 1} of ${totalMultiPages}`}
            </p>
            <p className={`text-sm font-medium ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {notebookMode === 'single-worksheet'
                ? `${activeItem.wordUrdu} · ${activeItem.wordEnglish} · Color & Trace`
                : 'Alif Bay Tay Ruled Tracing Practice'}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onSelectIndex(
                notebookMode === 'single-worksheet'
                  ? (selectedIndex + 1) % URDU_LETTERS.length
                  : ((currentMultiPage + 1) % totalMultiPages) * 6
              )
            }
            aria-label="Next notebook sheet"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors cursor-pointer ${iconBtnClass}`}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Notebook view mode"
          className={`flex items-center gap-1 rounded-lg border p-1 ${
            isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-100'
          }`}
        >
          <button
            type="button"
            role="tab"
            aria-selected={notebookMode === 'single-worksheet'}
            onClick={() => setNotebookMode('single-worksheet')}
            className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              notebookMode === 'single-worksheet'
                ? isDark
                  ? 'bg-slate-800 text-slate-50 shadow-sm'
                  : 'bg-white text-slate-950 shadow-sm'
                : isDark
                  ? 'text-slate-400 hover:text-slate-100'
                  : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            Single Worksheet
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={notebookMode === 'multi-page'}
            onClick={() => setNotebookMode('multi-page')}
            className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              notebookMode === 'multi-page'
                ? isDark
                  ? 'bg-slate-800 text-slate-50 shadow-sm'
                  : 'bg-white text-slate-950 shadow-sm'
                : isDark
                  ? 'text-slate-400 hover:text-slate-100'
                  : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            Multi-Letter Sheet
          </button>
        </div>
      </div>

      <div
        className={`relative p-4 sm:p-6 ${
          isDark
            ? 'bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px]'
            : 'bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]'
        }`}
      >
        <div
          className={`mx-auto aspect-[880/1040] w-full max-w-[760px] overflow-hidden rounded-xl border shadow-sm ${
            isDark ? 'border-slate-800 bg-[#0B1220]' : 'border-slate-200 bg-white'
          }`}
        >
          <canvas
            ref={displayCanvasRef}
            width={NOTEBOOK_WIDTH}
            height={NOTEBOOK_HEIGHT}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label={`Urdu notebook tracing worksheet for ${activeItem.romanName}`}
            className={`h-full w-full touch-none ${
              drawTool === 'eraser' ? 'cursor-cell' : 'cursor-crosshair'
            }`}
          />
        </div>
      </div>

      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-t ${borderSub} px-5 py-4 print:hidden`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onPlaySound(activeItem)}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-sky-500 text-slate-950 hover:bg-sky-400'
                : 'bg-sky-600 text-white hover:bg-sky-700'
            }`}
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Play {activeItem.romanName} Sound</span>
          </button>

          <button
            type="button"
            onClick={handleUndo}
            disabled={!canUndo}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Undo</span>
          </button>

          <button
            type="button"
            onClick={handleClearSheet}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear Sheet</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'border-slate-800 bg-slate-950 text-slate-200 hover:bg-slate-800'
                : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print Worksheet</span>
          </button>

          <button
            type="button"
            onClick={handleSavePng}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'border-slate-800 bg-slate-950 text-slate-200 hover:bg-slate-800'
                : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Save PNG</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ChildrenAlphabetStudio() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem(STUDIO_THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return false;
    } catch {
      return false;
    }
  });

  const [activeScript, setActiveScript] = useState<ScriptType>('abc');
  const [urduMode, setUrduMode] = useState<UrduMode>('notebook');
  const [abcIndex, setAbcIndex] = useState(0);
  const [urduIndex, setUrduIndex] = useState(0);
  const [stageMode, setStageMode] = useState<StageMode>('fill');
  const [drawTool, setDrawTool] = useState<DrawTool>('brush');
  const [brushColor, setBrushColor] = useState<string>(INK_COLORS[0].hex);
  const [brushSize, setBrushSize] = useState(28);
  const [keepInsideOutline, setKeepInsideOutline] = useState(true);
  const [autoPlayOnSelect, setAutoPlayOnSelect] = useState(true);
  const [audioMode, setAudioMode] = useState<AudioMode>('letter-and-word');
  const [isAnimating, setIsAnimating] = useState(false);
  const [poppingKey, setPoppingKey] = useState<string | null>(null);

  const stageTimerRef = useRef<number | null>(null);
  const cardTimerRef = useRef<number | null>(null);

  const [abcDrawings, setAbcDrawings] = useState<Record<string, SavedStrokeEntry>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = localStorage.getItem(ABC_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, SavedStrokeEntry>) : {};
    } catch {
      return {};
    }
  });

  const [urduDrawings, setUrduDrawings] = useState<Record<string, SavedStrokeEntry>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = localStorage.getItem(URDU_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, SavedStrokeEntry>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STUDIO_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(ABC_STORAGE_KEY, JSON.stringify(abcDrawings));
    } catch {
      // ignore storage errors
    }
  }, [abcDrawings]);

  useEffect(() => {
    try {
      localStorage.setItem(URDU_STORAGE_KEY, JSON.stringify(urduDrawings));
    } catch {
      // ignore storage errors
    }
  }, [urduDrawings]);

  useEffect(() => {
    return () => {
      if (stageTimerRef.current) window.clearTimeout(stageTimerRef.current);
      if (cardTimerRef.current) window.clearTimeout(cardTimerRef.current);
    };
  }, []);

  const currentAbc = ABC_LETTERS[abcIndex] ?? ABC_LETTERS[0];
  const currentUrdu = URDU_LETTERS[urduIndex] ?? URDU_LETTERS[0];

  const triggerAnimateAndSound = useCallback(
    (script: ScriptType = activeScript, explicitIdx?: number) => {
      if (stageTimerRef.current) window.clearTimeout(stageTimerRef.current);
      if (cardTimerRef.current) window.clearTimeout(cardTimerRef.current);
      setIsAnimating(false);
      setPoppingKey(null);

      if (script === 'abc') {
        const item = ABC_LETTERS[explicitIdx ?? abcIndex];
        if (!item) return;
        window.requestAnimationFrame(() => {
          setIsAnimating(true);
          setPoppingKey(`abc-${item.letter}`);
        });
        playAbcAudio(item, audioMode);
      } else {
        const item = URDU_LETTERS[explicitIdx ?? urduIndex];
        if (!item) return;
        window.requestAnimationFrame(() => {
          setIsAnimating(true);
          setPoppingKey(`urdu-${item.letter}`);
        });
        playUrduAudio(item, audioMode);
      }

      stageTimerRef.current = window.setTimeout(() => setIsAnimating(false), 500);
      cardTimerRef.current = window.setTimeout(() => setPoppingKey(null), 500);
    },
    [abcIndex, activeScript, audioMode, urduIndex]
  );

  const selectAbcIndex = (idx: number) => {
    setAbcIndex(idx);
    const item = ABC_LETTERS[idx];
    if (item) {
      trackEvent({
        eventType: 'tab_select',
        eventName: 'children_select_abc_letter',
        label: `ABC Studio: ${item.letter} (${item.word})`,
        interestCategory: 'kids_program',
      });
    }
    if (autoPlayOnSelect) {
      triggerAnimateAndSound('abc', idx);
    }
  };

  const selectUrduIndex = (idx: number) => {
    setUrduIndex(idx);
    const item = URDU_LETTERS[idx];
    if (item) {
      trackEvent({
        eventType: 'tab_select',
        eventName: 'children_select_urdu_letter',
        label: `Alif Bay Tay: ${item.romanName}`,
        interestCategory: 'kids_program',
      });
    }
    if (autoPlayOnSelect) {
      triggerAnimateAndSound('urdu', idx);
    }
  };

  const saveAbcLayer = useCallback(
    (letter: string, dataUrl: string | null, coveragePct: number) => {
      setAbcDrawings((prev) => {
        if (!dataUrl) {
          const next = { ...prev };
          delete next[letter];
          return next;
        }
        return { ...prev, [letter]: { dataUrl, coveragePct } };
      });
    },
    []
  );

  const saveUrduLayer = useCallback(
    (letter: string, dataUrl: string | null, coveragePct: number) => {
      setUrduDrawings((prev) => {
        if (!dataUrl) {
          const next = { ...prev };
          delete next[letter];
          return next;
        }
        return { ...prev, [letter]: { dataUrl, coveragePct } };
      });
    },
    []
  );

  const handleResetProgress = () => {
    if (activeScript === 'abc') {
      setAbcDrawings({});
      try {
        localStorage.removeItem(ABC_STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
    } else {
      setUrduDrawings({});
      try {
        localStorage.removeItem(URDU_STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
    }
  };

  const abcFilledCount = useMemo(
    () => ABC_LETTERS.filter((item) => (abcDrawings[item.letter]?.coveragePct ?? 0) >= 10).length,
    [abcDrawings]
  );

  const urduFilledCount = useMemo(
    () => URDU_LETTERS.filter((item) => (urduDrawings[item.letter]?.coveragePct ?? 0) >= 10).length,
    [urduDrawings]
  );

  const showOutlineMaskOption = activeScript === 'abc' || urduMode === 'canvas';

  const scrollToStudioSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      id="children-alphabet-studio"
      className={`min-h-screen transition-colors duration-200 ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Alphabet Studio Sub-Header matching reference bar */}
      <div
        className={`border-b backdrop-blur-md print:hidden ${
          isDark
            ? 'border-slate-800 bg-slate-950/90'
            : 'border-slate-200 bg-white/95'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5 lg:px-10">
          <div className="flex items-center gap-3">
            <span
              className={`studio-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 ${
                isDark ? 'text-slate-50' : 'text-slate-950'
              }`}
            >
              Alphabet Studio
            </span>
          </div>

          <nav
            aria-label="Alphabet studio navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => {
                setActiveScript('abc');
                scrollToStudioSection('studio');
              }}
              className={`relative py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeScript === 'abc'
                  ? isDark
                    ? 'text-sky-400'
                    : 'text-sky-600'
                  : isDark
                    ? 'text-slate-400 hover:text-slate-100'
                    : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              ABC Studio
            </button>
            <button
              type="button"
              onClick={() => scrollToStudioSection('alphabet-grid')}
              className={`relative py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isDark
                  ? 'text-slate-400 hover:text-slate-100'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Complete Grid
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveScript('urdu');
                scrollToStudioSection('studio');
              }}
              className={`relative py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeScript === 'urdu'
                  ? isDark
                    ? 'text-sky-400'
                    : 'text-sky-600'
                  : isDark
                    ? 'text-slate-400 hover:text-slate-100'
                    : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Alif Bay Tay
            </button>
            <button
              type="button"
              onClick={() => scrollToStudioSection('guide')}
              className={`relative py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isDark
                  ? 'text-slate-400 hover:text-slate-100'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Guide
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'border-slate-800 bg-slate-900 text-slate-200 hover:bg-slate-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-10">
        {/* Top Script Header & Progress Counter */}
        <section
          className={`flex flex-col justify-between gap-6 border-b pb-6 lg:flex-row lg:items-end print:hidden ${
            isDark ? 'border-slate-800' : 'border-slate-200'
          }`}
        >
          <div className="space-y-2">
            <p className={`text-xs font-medium ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
              {activeScript === 'abc'
                ? 'English Alphabet · Complete A–Z Interactive Web Studio'
                : 'Urdu Huroof-e-Tahajji · Alif Bay Tay (ا ب پ) Web Studio'}
            </p>
            <h1
              className={`studio-display text-3xl font-semibold tracking-tight sm:text-4xl ${
                isDark ? 'text-slate-50' : 'text-slate-950'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {activeScript === 'abc'
                ? 'Load any hollow letter, fill it by hand, and play its sound'
                : 'Practice Alif Bay Tay with Notebook Sheets or Hand-Fill Canvas'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Select alphabet script"
              className={`flex items-center gap-1 rounded-lg border p-1 ${
                isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-100'
              }`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeScript === 'abc'}
                onClick={() => setActiveScript('abc')}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeScript === 'abc'
                    ? isDark
                      ? 'bg-slate-800 text-slate-50 shadow-sm'
                      : 'bg-white text-slate-950 shadow-sm'
                    : isDark
                      ? 'text-slate-400 hover:text-slate-100'
                      : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                English ABC (A–Z)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeScript === 'urdu'}
                onClick={() => setActiveScript('urdu')}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeScript === 'urdu'
                    ? isDark
                      ? 'bg-slate-800 text-slate-50 shadow-sm'
                      : 'bg-white text-slate-950 shadow-sm'
                    : isDark
                      ? 'text-slate-400 hover:text-slate-100'
                      : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Alif Bay Tay (ا ب پ)
              </button>
            </div>

            <div
              className={`flex items-center gap-5 border-l pl-5 text-sm ${
                isDark ? 'border-slate-800' : 'border-slate-200'
              }`}
            >
              <div>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Active</p>
                <p
                  className={`studio-display font-mono-tabular text-lg font-semibold ${
                    isDark ? 'text-slate-50' : 'text-slate-950'
                  }`}
                >
                  {activeScript === 'abc'
                    ? `${currentAbc.letter} · ${currentAbc.word}`
                    : `${currentUrdu.letter} · ${currentUrdu.romanName}`}
                </p>
              </div>

              <div>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Filled</p>
                <p
                  className={`studio-display font-mono-tabular text-lg font-semibold ${
                    isDark ? 'text-sky-400' : 'text-sky-600'
                  }`}
                >
                  {activeScript === 'abc'
                    ? `${abcFilledCount} / 26`
                    : `${urduFilledCount} / ${URDU_LETTERS.length}`}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Alif Bay Tay Mode Switcher */}
        {activeScript === 'urdu' && (
          <section
            className={`mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-3.5 print:hidden ${
              isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'
            }`}
          >
            <div className="space-y-0.5">
              <p className={`text-xs font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                Choose Alif Bay Tay Mode
              </p>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Switch between ruled Notebook Practice worksheets or full Canvas Fill &amp; Play
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Alif Bay Tay mode options"
              className={`flex flex-wrap items-center gap-1 rounded-lg border p-1 ${
                isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-100'
              }`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={urduMode === 'notebook'}
                onClick={() => setUrduMode('notebook')}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  urduMode === 'notebook'
                    ? isDark
                      ? 'bg-slate-800 text-slate-50 shadow-sm'
                      : 'bg-white text-slate-950 shadow-sm'
                    : isDark
                      ? 'text-slate-400 hover:text-slate-100'
                      : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>1. Notebook Practice (نوٹ بک مشق)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={urduMode === 'canvas'}
                onClick={() => setUrduMode('canvas')}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  urduMode === 'canvas'
                    ? isDark
                      ? 'bg-slate-800 text-slate-50 shadow-sm'
                      : 'bg-white text-slate-950 shadow-sm'
                    : isDark
                      ? 'text-slate-400 hover:text-slate-100'
                      : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Paintbrush className="h-3.5 w-3.5" aria-hidden="true" />
                <span>2. Canvas Fill &amp; Sound (Same as ABC)</span>
              </button>
            </div>
          </section>
        )}

        {/* Main 2-Zone Sandbox Stage + Control Sidebar */}
        <section id="studio" className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {activeScript === 'abc' ? (
              <HollowLetterCanvas
                letter={currentAbc.letter}
                titleLabel={`Letter ${currentAbc.letter} · ${currentAbc.word}`}
                subtitleHint={currentAbc.strokesHint}
                isUrdu={false}
                isDark={isDark}
                stageMode={stageMode}
                onStageModeChange={setStageMode}
                drawTool={drawTool}
                brushColor={brushColor}
                brushSize={brushSize}
                keepInsideOutline={keepInsideOutline}
                isAnimating={isAnimating}
                savedStrokeDataUrl={abcDrawings[currentAbc.letter]?.dataUrl}
                onSaveStrokeLayer={saveAbcLayer}
                onTriggerAnimateAndSound={() => triggerAnimateAndSound('abc', abcIndex)}
                onPrevLetter={() => selectAbcIndex((abcIndex - 1 + ABC_LETTERS.length) % ABC_LETTERS.length)}
                onNextLetter={() => selectAbcIndex((abcIndex + 1) % ABC_LETTERS.length)}
              />
            ) : urduMode === 'notebook' ? (
              <UrduNotebookCanvas
                selectedIndex={urduIndex}
                onSelectIndex={selectUrduIndex}
                isDark={isDark}
                drawTool={drawTool}
                brushColor={brushColor}
                brushSize={brushSize}
                onPlaySound={(item) => playUrduAudio(item, audioMode)}
              />
            ) : (
              <HollowLetterCanvas
                letter={currentUrdu.letter}
                titleLabel={`${currentUrdu.urduName} · ${currentUrdu.romanName} (${currentUrdu.wordUrdu})`}
                subtitleHint={currentUrdu.strokesHint}
                isUrdu
                isDark={isDark}
                stageMode={stageMode}
                onStageModeChange={setStageMode}
                drawTool={drawTool}
                brushColor={brushColor}
                brushSize={brushSize}
                keepInsideOutline={keepInsideOutline}
                isAnimating={isAnimating}
                savedStrokeDataUrl={urduDrawings[currentUrdu.letter]?.dataUrl}
                onSaveStrokeLayer={saveUrduLayer}
                onTriggerAnimateAndSound={() => triggerAnimateAndSound('urdu', urduIndex)}
                onPrevLetter={() =>
                  selectUrduIndex((urduIndex - 1 + URDU_LETTERS.length) % URDU_LETTERS.length)
                }
                onNextLetter={() => selectUrduIndex((urduIndex + 1) % URDU_LETTERS.length)}
              />
            )}
          </div>

          <aside className="flex flex-col gap-6 lg:col-span-4 print:hidden">
            {/* Hand-Fill & Pen Tools */}
            <div
              className={`rounded-2xl border p-5 ${
                isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'
              }`}
            >
              <div
                className={`flex items-center justify-between border-b pb-3.5 ${
                  isDark ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                <h2
                  className={`studio-display text-base font-semibold ${
                    isDark ? 'text-slate-50' : 'text-slate-950'
                  }`}
                >
                  Hand-Fill &amp; Pen Tools
                </h2>
                <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {drawTool === 'brush' ? 'Ink Brush' : 'Eraser'}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setDrawTool('brush');
                    setStageMode('fill');
                  }}
                  className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    drawTool === 'brush'
                      ? isDark
                        ? 'border-sky-500 bg-sky-500 text-slate-950'
                        : 'border-sky-600 bg-sky-600 text-white'
                      : isDark
                        ? 'border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Paintbrush className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Brush</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawTool('eraser');
                    setStageMode('fill');
                  }}
                  className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    drawTool === 'eraser'
                      ? isDark
                        ? 'border-sky-500 bg-sky-500 text-slate-950'
                        : 'border-sky-600 bg-sky-600 text-white'
                      : isDark
                        ? 'border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Eraser</span>
                </button>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Ink Color
                  </span>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                    {INK_COLORS.find((c) => c.hex === brushColor)?.label ?? 'Custom'}
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-6 gap-2">
                  {INK_COLORS.map((color) => {
                    const selected = brushColor === color.hex && drawTool === 'brush';
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => {
                          setBrushColor(color.hex);
                          setDrawTool('brush');
                          setStageMode('fill');
                        }}
                        aria-label={`Select ${color.label} ink`}
                        aria-pressed={selected}
                        className={`flex h-10 w-full items-center justify-center rounded-lg border transition-transform cursor-pointer ${
                          selected
                            ? isDark
                              ? 'scale-105 border-white ring-2 ring-sky-500 ring-offset-2 ring-offset-slate-900'
                              : 'scale-105 border-slate-950 ring-2 ring-sky-600 ring-offset-2'
                            : isDark
                              ? 'border-slate-700 hover:scale-105'
                              : 'border-slate-200 hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      >
                        {selected && <Check className="h-4 w-4 text-white" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="brush-size-slider"
                    className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}
                  >
                    Brush Size
                  </label>
                  <span
                    className={`font-mono-tabular font-medium ${
                      isDark ? 'text-slate-100' : 'text-slate-900'
                    }`}
                  >
                    {brushSize}px
                  </span>
                </div>
                <input
                  id="brush-size-slider"
                  type="range"
                  min={10}
                  max={56}
                  step={2}
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className={`mt-2 h-2 w-full cursor-pointer ${
                    isDark ? 'accent-sky-400' : 'accent-sky-600'
                  }`}
                />
              </div>

              {showOutlineMaskOption && (
                <div
                  className={`mt-5 flex items-center justify-between gap-4 border-t pt-4 ${
                    isDark ? 'border-slate-800' : 'border-slate-200'
                  }`}
                >
                  <div>
                    <p className={`text-xs font-medium ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                      Keep Inside Outline
                    </p>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Mask strokes cleanly inside the letter
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={keepInsideOutline}
                    onClick={() => setKeepInsideOutline((prev) => !prev)}
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      keepInsideOutline
                        ? isDark
                          ? 'bg-sky-500'
                          : 'bg-sky-600'
                        : isDark
                          ? 'bg-slate-700'
                          : 'bg-slate-300'
                    }`}
                  >
                    <span className="sr-only">Keep strokes inside letter outline</span>
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                        keepInsideOutline ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              )}
            </div>

            {/* Select & Sound Options */}
            <div
              className={`rounded-2xl border p-5 ${
                isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'
              }`}
            >
              <div
                className={`flex items-center justify-between border-b pb-3.5 ${
                  isDark ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                <h2
                  className={`studio-display text-base font-semibold ${
                    isDark ? 'text-slate-50' : 'text-slate-950'
                  }`}
                >
                  Select &amp; Sound Options
                </h2>
                {autoPlayOnSelect ? (
                  <Volume2
                    className={`h-4 w-4 ${isDark ? 'text-sky-400' : 'text-sky-600'}`}
                    aria-hidden="true"
                  />
                ) : (
                  <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <p className={`text-xs font-medium ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                    Animate &amp; Play on Select
                  </p>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Selecting any letter animates it and plays sound
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoPlayOnSelect}
                  onClick={() => setAutoPlayOnSelect((prev) => !prev)}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    autoPlayOnSelect
                      ? isDark
                        ? 'bg-sky-500'
                        : 'bg-sky-600'
                      : isDark
                        ? 'bg-slate-700'
                        : 'bg-slate-300'
                  }`}
                >
                  <span className="sr-only">Animate and play sound when selecting a character</span>
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                      autoPlayOnSelect ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div
                className={`mt-4 border-t pt-4 ${
                  isDark ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                <p className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Audio Feedback Mode
                </p>
                <div
                  className={`mt-2 grid grid-cols-2 gap-1 rounded-lg border p-1 ${
                    isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setAudioMode('letter')}
                    className={`min-h-[36px] rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      audioMode === 'letter'
                        ? isDark
                          ? 'bg-slate-800 text-slate-50 shadow-sm'
                          : 'bg-white text-slate-950 shadow-sm'
                        : isDark
                          ? 'text-slate-400 hover:text-slate-100'
                          : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    Letter Sound
                  </button>
                  <button
                    type="button"
                    onClick={() => setAudioMode('letter-and-word')}
                    className={`min-h-[36px] rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      audioMode === 'letter-and-word'
                        ? isDark
                          ? 'bg-slate-800 text-slate-50 shadow-sm'
                          : 'bg-white text-slate-950 shadow-sm'
                        : isDark
                          ? 'text-slate-400 hover:text-slate-100'
                          : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    Letter + Word
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => triggerAnimateAndSound(activeScript)}
                className={`mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer whitespace-nowrap ${
                  isDark
                    ? 'border-slate-800 bg-slate-950 text-slate-100 hover:border-sky-500 hover:bg-slate-800'
                    : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-sky-600 hover:bg-sky-50'
                }`}
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  {activeScript === 'abc'
                    ? `Play ${currentAbc.letter} Sound & Animate`
                    : `Play ${currentUrdu.romanName} Sound & Animate`}
                </span>
              </button>
            </div>
          </aside>
        </section>

        {/* Complete A–Z / Urdu Grid */}
        <section
          id="alphabet-grid"
          className={`mt-14 border-t pt-12 print:hidden ${
            isDark ? 'border-slate-800' : 'border-slate-200'
          }`}
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className={`text-xs font-medium ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
                {activeScript === 'abc'
                  ? 'Complete A–Z Library (26 Letters)'
                  : `Complete Urdu Huroof-e-Tahajji (${URDU_LETTERS.length} Letters)`}
              </p>
              <h2
                className={`studio-display text-2xl font-semibold tracking-tight sm:text-3xl ${
                  isDark ? 'text-slate-50' : 'text-slate-950'
                }`}
              >
                {activeScript === 'abc'
                  ? 'Select any English letter to load, animate, and fill by hand'
                  : 'Select any Urdu letter (ا ب پ ت ٹ ث ...) to load, practice, and hear its sound'}
              </h2>
            </div>

            {((activeScript === 'abc' && Object.keys(abcDrawings).length > 0) ||
              (activeScript === 'urdu' && Object.keys(urduDrawings).length > 0)) && (
              <button
                type="button"
                onClick={handleResetProgress}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer whitespace-nowrap shrink-0 ${
                  isDark
                    ? 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset {activeScript === 'abc' ? 'A–Z' : 'Urdu'} Fill Progress</span>
              </button>
            )}
          </div>

          {activeScript === 'abc' ? (
            <div className="mt-6 grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-13">
              {ABC_LETTERS.map((item, idx) => {
                const isSelected = idx === abcIndex;
                const saved = abcDrawings[item.letter];
                const isDone = (saved?.coveragePct ?? 0) >= 10;
                const isPopping = poppingKey === `abc-${item.letter}`;
                return (
                  <button
                    key={item.letter}
                    type="button"
                    onClick={() => selectAbcIndex(idx)}
                    aria-pressed={isSelected}
                    aria-label={`Select letter ${item.letter} for ${item.word}`}
                    className={`group relative flex aspect-square flex-col items-center justify-center rounded-xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer ${
                      isSelected
                        ? isDark
                          ? 'border-sky-400 bg-sky-950/40'
                          : 'border-sky-600 bg-sky-50/70'
                        : isDark
                          ? 'border-slate-800 bg-slate-900 hover:border-slate-700 hover:bg-slate-800/80'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    } ${isPopping ? 'animate-character-pop' : ''}`}
                  >
                    <span
                      className={`studio-display text-3xl font-extrabold leading-none transition-transform duration-150 group-hover:scale-105 ${
                        isSelected
                          ? isDark
                            ? 'text-sky-400'
                            : 'text-sky-600'
                          : isDark
                            ? 'text-transparent [-webkit-text-stroke:1.5px_#94a3b8]'
                            : 'text-transparent [-webkit-text-stroke:1.5px_#475569]'
                      }`}
                    >
                      {item.letter}
                    </span>
                    <span className={`mt-1.5 text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {isDone ? `${saved.coveragePct}%` : item.word}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              dir="rtl"
              className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10"
            >
              {URDU_LETTERS.map((item, idx) => {
                const isSelected = idx === urduIndex;
                const saved = urduDrawings[item.letter];
                const isDone = (saved?.coveragePct ?? 0) >= 10;
                const isPopping = poppingKey === `urdu-${item.letter}`;
                return (
                  <button
                    key={item.letter}
                    type="button"
                    onClick={() => selectUrduIndex(idx)}
                    aria-pressed={isSelected}
                    aria-label={`Select Urdu letter ${item.romanName} (${item.urduName})`}
                    className={`group relative flex aspect-square flex-col items-center justify-center rounded-xl border p-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer ${
                      isSelected
                        ? isDark
                          ? 'border-sky-400 bg-sky-950/40'
                          : 'border-sky-600 bg-sky-50/70'
                        : isDark
                          ? 'border-slate-800 bg-slate-900 hover:border-slate-700 hover:bg-slate-800/80'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    } ${isPopping ? 'animate-character-pop' : ''}`}
                  >
                    <span
                      style={{ fontFamily: '"Noto Naskh Arabic", serif' }}
                      className={`text-3xl font-bold leading-tight transition-transform duration-150 group-hover:scale-105 ${
                        isSelected
                          ? isDark
                            ? 'text-sky-400'
                            : 'text-sky-600'
                          : isDark
                            ? 'text-slate-200'
                            : 'text-slate-800'
                      }`}
                    >
                      {item.letter}
                    </span>
                    <span className={`mt-1 text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {isDone ? `${saved.coveragePct}%` : item.romanName}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Guide Section */}
        <section
          id="guide"
          className={`mt-14 border-t pt-12 print:hidden ${
            isDark ? 'border-slate-800' : 'border-slate-200'
          }`}
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className={`space-y-2 border-t pt-4 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <p className={`font-mono-tabular text-xs font-medium ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
                01. ABC &amp; Alif Bay Tay
              </p>
              <h3 className={`studio-display text-lg font-semibold ${isDark ? 'text-slate-50' : 'text-slate-950'}`}>
                Switch Scripts Anytime
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Use the top bar or script tabs to switch between English A–Z and Urdu Alif Bay Tay (ا ب پ ت ٹ ث ... ے).
              </p>
            </div>

            <div className={`space-y-2 border-t pt-4 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <p className={`font-mono-tabular text-xs font-medium ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
                02. Two Alif Bay Tay Modes
              </p>
              <h3 className={`studio-display text-lg font-semibold ${isDark ? 'text-slate-50' : 'text-slate-950'}`}>
                Notebook Practice or Canvas Fill
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Choose Notebook Practice for ruled dotted-tracing worksheets and coloring images, or Canvas Fill for hollow hand-filling just like ABC.
              </p>
            </div>

            <div className={`space-y-2 border-t pt-4 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <p className={`font-mono-tabular text-xs font-medium ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
                03. Animate &amp; Play Sound
              </p>
              <h3 className={`studio-display text-lg font-semibold ${isDark ? 'text-slate-50' : 'text-slate-950'}`}>
                Interactive Character Audio
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Keep Animate &amp; Play on Select active so tapping any character gently animates it and speaks its letter and word aloud.
              </p>
            </div>
          </div>

          <div
            className={`mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs ${
              isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="font-semibold">Alphabet Studio</span>
              <span aria-hidden="true">·</span>
              <span>English ABC &amp; Urdu Alif Bay Tay Web Canvas</span>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`font-medium transition-colors cursor-pointer ${
                isDark ? 'hover:text-slate-200' : 'hover:text-slate-900'
              }`}
            >
              Back to Top
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
