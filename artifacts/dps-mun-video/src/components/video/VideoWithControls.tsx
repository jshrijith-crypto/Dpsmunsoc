import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Repeat, ExternalLink, Circle, Download, Video, Loader2 } from 'lucide-react';
import VideoTemplate, { SCENE_DURATIONS } from './VideoTemplate';
import { useSceneControls } from './useSceneControls';

const PROGRESS_TICK_MS = 60;
const TOTAL_DURATION_MS = Object.values(SCENE_DURATIONS).reduce((a, b) => a + b, 0);

// ─── Progress Segments ────────────────────────────────────────────────────────

function ProgressSegments({
  sceneKeys,
  activeIndex,
  activeDuration,
  tick,
  onJumpTo,
}: {
  sceneKeys: string[];
  activeIndex: number;
  activeDuration: number;
  tick: number;
  onJumpTo: (index: number) => void;
}) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    setElapsed(0);
    const start = performance.now();
    const id = window.setInterval(() => setElapsed(performance.now() - start), PROGRESS_TICK_MS);
    return () => window.clearInterval(id);
  }, [tick]);

  const progress = activeDuration > 0 ? Math.min(1, elapsed / activeDuration) : 0;

  return (
    <div className="flex-1 flex items-center gap-1.5">
      {sceneKeys.map((key, i) => {
        const isActive = i === activeIndex;
        return (
          <button
            key={key}
            onClick={() => onJumpTo(i)}
            className="flex-1 h-3 bg-white/20 rounded-full overflow-hidden cursor-pointer hover:h-4 hover:bg-white/25 transition-all relative min-h-[12px]"
            aria-label={`Jump to scene ${i + 1}`}
            aria-current={isActive ? 'true' : undefined}
          >
            <div
              className="absolute inset-y-0 left-0 bg-white/90 rounded-full transition-[width] duration-100"
              style={{ width: isActive ? `${progress * 100}%` : '0%' }}
            />
          </button>
        );
      })}
    </div>
  );
}

// ─── Control Bar ──────────────────────────────────────────────────────────────

interface ControlBarProps {
  visible: boolean;
  collapsed: boolean;
  locked: boolean;
  sceneKeys: string[];
  activeIndex: number;
  activeDuration: number;
  tick: number;
  onToggleLock: () => void;
  onJumpTo: (index: number) => void;
  onToggleCollapsed: () => void;
  onOpenExport: () => void;
}

function ControlBar({
  visible, collapsed, locked, sceneKeys, activeIndex, activeDuration, tick,
  onToggleLock, onJumpTo, onToggleCollapsed, onOpenExport,
}: ControlBarProps) {
  return (
    <div
      className={`flex items-center gap-3 bg-black/50 backdrop-blur-sm px-5 py-4 transition-all duration-200 ease-out ${
        visible ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <button
        onClick={onToggleLock}
        className={`w-14 h-14 flex items-center justify-center transition-colors rounded-lg shrink-0 ${
          locked ? 'text-white bg-white/15 hover:bg-white/25' : 'text-white/60 hover:text-white hover:bg-white/10'
        }`}
        title={locked ? 'Loop scene: on' : 'Loop scene: off'}
        aria-label={locked ? 'Loop scene: on' : 'Loop scene: off'}
        aria-pressed={locked}
      >
        <Repeat className="w-8 h-8" />
      </button>

      <div className="w-px self-stretch bg-white/15" aria-hidden="true" />

      <ProgressSegments
        sceneKeys={sceneKeys}
        activeIndex={activeIndex}
        activeDuration={activeDuration}
        tick={tick}
        onJumpTo={onJumpTo}
      />

      <div className="text-xl text-white/60 font-mono tabular-nums shrink-0">
        {activeIndex + 1}/{sceneKeys.length}
      </div>

      <div className="w-px self-stretch bg-white/15" aria-hidden="true" />

      <button
        onClick={onOpenExport}
        className="w-14 h-14 flex items-center justify-center text-[#C9A84C]/80 hover:text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors rounded-lg shrink-0"
        title="Export as MP4"
        aria-label="Export as MP4"
      >
        <ExternalLink className="w-7 h-7" />
      </button>

      <button
        onClick={onToggleCollapsed}
        className="w-14 h-14 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors rounded-lg shrink-0"
        title={collapsed ? 'Show controls' : 'Hide controls'}
        aria-label={collapsed ? 'Show controls' : 'Hide controls'}
        aria-expanded={!collapsed}
      >
        {collapsed ? <ChevronUp className="w-10 h-10" /> : <ChevronDown className="w-10 h-10" />}
      </button>
    </div>
  );
}

// ─── Export Overlay ───────────────────────────────────────────────────────────

type ExportState = 'idle' | 'requesting' | 'recording' | 'converting' | 'done' | 'error';

function ExportOverlay({
  exportState,
  recordElapsed,
  convertProgress,
  downloadUrl,
  errorMsg,
  onExport,
  onReset,
}: {
  exportState: ExportState;
  recordElapsed: number;
  convertProgress: number;
  downloadUrl: string | null;
  errorMsg: string;
  onExport: () => void;
  onReset: () => void;
}) {
  const remaining = Math.max(0, Math.ceil((TOTAL_DURATION_MS - recordElapsed) / 1000));
  const recordPct = Math.min(100, (recordElapsed / TOTAL_DURATION_MS) * 100);

  return (
    <div className="absolute inset-x-0 bottom-0 z-50 flex flex-col items-center pb-10 pointer-events-none">

      {exportState === 'idle' && (
        <button
          onClick={onExport}
          className="pointer-events-auto flex items-center gap-3 px-8 py-4 bg-[#C9A84C] hover:bg-[#dbb85c] text-[#0a0a0a] font-sans font-semibold text-lg rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95"
        >
          <Video className="w-5 h-5" />
          Export as MP4
        </button>
      )}

      {exportState === 'requesting' && (
        <div className="pointer-events-auto flex flex-col items-center gap-3 px-8 py-5 bg-black/80 backdrop-blur-sm rounded-2xl border border-white/10 text-center max-w-sm">
          <p className="text-white font-sans text-base">
            In the dialog, select <strong className="text-[#C9A84C]">this tab</strong> to share
          </p>
          <p className="text-white/50 font-sans text-sm">Then click Share to begin recording</p>
        </div>
      )}

      {exportState === 'recording' && (
        <div className="pointer-events-auto flex flex-col items-center gap-4 px-8 py-5 bg-black/80 backdrop-blur-sm rounded-2xl border border-white/10 min-w-[340px]">
          <div className="flex items-center gap-3">
            <Circle className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            <span className="text-white font-sans text-base font-medium">
              Recording — {remaining}s remaining
            </span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-500 rounded-full transition-[width] duration-300"
              style={{ width: `${recordPct}%` }}
            />
          </div>
          <p className="text-white/40 font-sans text-xs">Keep this tab visible — do not switch tabs</p>
        </div>
      )}

      {exportState === 'converting' && (
        <div className="pointer-events-auto flex flex-col items-center gap-4 px-8 py-5 bg-black/80 backdrop-blur-sm rounded-2xl border border-white/10 min-w-[340px]">
          <div className="flex items-center gap-3">
            <Loader2 className="w-5 h-5 text-[#C9A84C] animate-spin" />
            <span className="text-white font-sans text-base font-medium">
              Converting to MP4…{convertProgress > 0 ? ` ${Math.round(convertProgress * 100)}%` : ''}
            </span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C9A84C] rounded-full transition-[width] duration-500"
              style={{ width: convertProgress > 0 ? `${convertProgress * 100}%` : '30%' }}
            />
          </div>
          <p className="text-white/40 font-sans text-xs">This takes about 15–30 seconds…</p>
        </div>
      )}

      {exportState === 'done' && downloadUrl && (
        <div className="pointer-events-auto flex flex-col items-center gap-4 px-8 py-5 bg-black/80 backdrop-blur-sm rounded-2xl border border-[#C9A84C]/30">
          <p className="text-[#C9A84C] font-sans text-base font-semibold">Your MP4 is ready</p>
          <a
            href={downloadUrl}
            download="dps-mun-society.mp4"
            className="flex items-center gap-3 px-8 py-4 bg-[#C9A84C] hover:bg-[#dbb85c] text-[#0a0a0a] font-sans font-semibold text-lg rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95"
          >
            <Download className="w-5 h-5" />
            Download MP4
          </a>
          <button
            onClick={onReset}
            className="text-white/40 hover:text-white/70 font-sans text-sm transition-colors"
          >
            Record again
          </button>
        </div>
      )}

      {exportState === 'error' && (
        <div className="pointer-events-auto flex flex-col items-center gap-3 px-8 py-5 bg-black/80 backdrop-blur-sm rounded-2xl border border-red-500/30 max-w-sm text-center">
          <p className="text-red-400 font-sans text-base">
            {errorMsg || 'Export failed or was cancelled'}
          </p>
          <button
            onClick={onReset}
            className="px-6 py-2 border border-white/20 text-white/70 hover:text-white font-sans text-sm rounded-full transition-colors"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Export Page (opened in a new tab) ───────────────────────────────────────

async function convertWebmToMp4(
  webmBlob: Blob,
  onProgress: (ratio: number) => void,
): Promise<string> {
  // Dynamically import FFmpeg.wasm — only loads when export is triggered
  const { FFmpeg } = await import('@ffmpeg/ffmpeg');
  const { fetchFile, toBlobURL } = await import('@ffmpeg/util');

  const ffmpeg = new FFmpeg();
  ffmpeg.on('progress', ({ progress }) => onProgress(Math.max(0, Math.min(1, progress))));

  // Load single-threaded core from CDN (no COOP/COEP headers required)
  const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm';
  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
  });

  await ffmpeg.writeFile('input.webm', await fetchFile(webmBlob));
  await ffmpeg.exec([
    '-i', 'input.webm',
    '-c:v', 'libx264',
    '-preset', 'ultrafast',
    '-crf', '23',
    '-movflags', '+faststart',
    '-an',
    'output.mp4',
  ]);

  const data = await ffmpeg.readFile('output.mp4') as Uint8Array;
  const mp4Blob = new Blob([data.buffer], { type: 'video/mp4' });
  return URL.createObjectURL(mp4Blob);
}

function ExportPage() {
  const [exportState, setExportState] = useState<ExportState>('idle');
  const [recordElapsed, setRecordElapsed] = useState(0);
  const [convertProgress, setConvertProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [videoKey, setVideoKey] = useState(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const elapsedIntervalRef = useRef<number | null>(null);

  const cleanup = useCallback(() => {
    if (elapsedIntervalRef.current) window.clearInterval(elapsedIntervalRef.current);
    delete window.startRecording;
    delete window.stopRecording;
  }, []);

  const reset = useCallback(() => {
    cleanup();
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setDownloadUrl(null);
    setExportState('idle');
    setRecordElapsed(0);
    setConvertProgress(0);
    setErrorMsg('');
    recorderRef.current = null;
    chunksRef.current = [];
  }, [downloadUrl, cleanup]);

  const handleExport = useCallback(async () => {
    setExportState('requesting');
    chunksRef.current = [];

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: 60 } as MediaTrackConstraints,
        audio: false,
      });
    } catch {
      setExportState('error');
      setErrorMsg('Screen share was cancelled or denied.');
      return;
    }

    // Pick best supported WebM codec
    const mimeType = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm']
      .find(t => MediaRecorder.isTypeSupported(t)) ?? 'video/webm';

    const recorder = new MediaRecorder(stream, { mimeType });
    recorderRef.current = recorder;

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = async () => {
      stream.getTracks().forEach(t => t.stop());
      cleanup();
      setExportState('converting');
      setConvertProgress(0);

      const webmBlob = new Blob(chunksRef.current, { type: mimeType });
      try {
        const mp4Url = await convertWebmToMp4(webmBlob, setConvertProgress);
        setDownloadUrl(mp4Url);
        setExportState('done');
      } catch (err) {
        console.error('FFmpeg conversion error:', err);
        setExportState('error');
        setErrorMsg('MP4 conversion failed. Try again or use a different browser.');
      }
    };

    // Handle user stopping screen share manually
    stream.getVideoTracks()[0].addEventListener('ended', () => {
      if (recorder.state === 'recording') recorder.stop();
    });

    // Wire into video player lifecycle hooks
    window.startRecording = async () => {
      recorder.start(500);
      setExportState('recording');
      setRecordElapsed(0);
      const start = performance.now();
      elapsedIntervalRef.current = window.setInterval(() => {
        setRecordElapsed(performance.now() - start);
      }, 200);
    };

    window.stopRecording = () => {
      if (recorder.state === 'recording') recorder.stop();
    };

    // Remount VideoTemplate so useVideoPlayer fires startRecording from mount
    setVideoKey(k => k + 1);
  }, [cleanup]);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <VideoTemplate key={videoKey} loop={false} />
      <ExportOverlay
        exportState={exportState}
        recordElapsed={recordElapsed}
        convertProgress={convertProgress}
        downloadUrl={downloadUrl}
        errorMsg={errorMsg}
        onExport={handleExport}
        onReset={reset}
      />
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function VideoWithControls() {
  const isIframed = typeof window !== 'undefined' && window.self !== window.top;

  const {
    sceneKeys, activeIndex, locked, mountKey, tick,
    durations, activeDuration, onSceneChange, jumpTo, toggleLock,
  } = useSceneControls(SCENE_DURATIONS);

  const sensorRef = useRef<HTMLDivElement | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [tapPinned, setTapPinned] = useState(false);

  const handlePointerEnter = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') setHovering(true);
  }, []);
  const handlePointerLeave = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') setHovering(false);
  }, []);
  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') return;
    if (collapsed) setTapPinned(true);
  }, [collapsed]);
  const handleToggleCollapsed = useCallback(() => {
    setCollapsed(c => {
      if (!c) { setHovering(false); setTapPinned(false); }
      return !c;
    });
  }, []);

  const handleOpenExport = useCallback(() => {
    const url = window.location.href.split('?')[0] + '?export=1';
    window.open(url, '_blank', 'noopener');
  }, []);

  useEffect(() => {
    if (!(collapsed && tapPinned)) return;
    const onDocPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      const sensor = sensorRef.current;
      if (sensor && !sensor.contains(e.target as Node)) setTapPinned(false);
    };
    document.addEventListener('pointerdown', onDocPointerDown);
    return () => document.removeEventListener('pointerdown', onDocPointerDown);
  }, [collapsed, tapPinned]);

  const barVisible = !collapsed || hovering || tapPinned;

  if (!isIframed) {
    const isExportPage =
      typeof window !== 'undefined' && window.location.search.includes('export=1');
    if (isExportPage) return <ExportPage />;
    return <VideoTemplate />;
  }

  return (
    <div className="relative w-full h-screen">
      <VideoTemplate
        key={mountKey}
        durations={durations}
        loop
        muted
        onSceneChange={onSceneChange}
      />
      <div
        ref={sensorRef}
        className="absolute bottom-0 left-0 right-0 z-50 flex flex-col justify-end"
        style={{ height: '25%' }}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
      >
        <div className="flex-1 w-full" aria-hidden="true" />
        <ControlBar
          visible={barVisible}
          collapsed={collapsed}
          locked={locked}
          sceneKeys={sceneKeys}
          activeIndex={activeIndex}
          activeDuration={activeDuration}
          tick={tick}
          onToggleLock={toggleLock}
          onJumpTo={jumpTo}
          onToggleCollapsed={handleToggleCollapsed}
          onOpenExport={handleOpenExport}
        />
      </div>
    </div>
  );
}
