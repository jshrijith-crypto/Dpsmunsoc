import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useVideoPlayer } from '@/lib/video';
import { Scene1 } from './video_scenes/Scene1';
import { Scene2 } from './video_scenes/Scene2';
import { Scene3 } from './video_scenes/Scene3';
import { Scene4 } from './video_scenes/Scene4';
import { Scene5 } from './video_scenes/Scene5';
import bgVideo from '@assets/Not_just_debates._Not_just_resolutions.A_generation_of_voices__1778224666197.mp4';
import logo from '@assets/logo_(3)_1781348283059.png';

export const SCENE_DURATIONS = {
  open: 5000,
  context: 6000,
  events: 8000,
  action: 5000,
  close: 6000,
};

const SCENE_START_SEC: Record<string, number> = (() => {
  const out: Record<string, number> = {};
  let cumulativeMs = 0;
  for (const [key, ms] of Object.entries(SCENE_DURATIONS)) {
    out[key] = cumulativeMs / 1000;
    cumulativeMs += ms;
  }
  return out;
})();

const SCENE_COMPONENTS: Record<string, React.ComponentType> = {
  open: Scene1,
  context: Scene2,
  events: Scene3,
  action: Scene4,
  close: Scene5,
};

const AUDIO_SEEK_EPSILON_SEC = 0.18;

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  muted = false,
  onSceneChange,
}: {
  durations?: Record<string, number>;
  loop?: boolean;
  muted?: boolean;
  onSceneChange?: (sceneKey: string) => void;
} = {}) {
  const { currentScene, currentSceneKey } = useVideoPlayer({ durations, loop });
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    onSceneChange?.(currentSceneKey);
  }, [currentSceneKey, onSceneChange]);

  const baseSceneKey = currentSceneKey.replace(/_r[12]$/, '');
  const sceneIndex = Object.keys(SCENE_DURATIONS).indexOf(baseSceneKey);
  const SceneComponent = SCENE_COMPONENTS[baseSceneKey];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;
    const targetTime = SCENE_START_SEC[baseSceneKey] ?? 0;
    if (Math.abs(audio.currentTime - targetTime) > AUDIO_SEEK_EPSILON_SEC) {
      audio.currentTime = targetTime;
    }
    audio.play().catch(() => {});
  }, [currentSceneKey, baseSceneKey, muted]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0a0a0a] text-white">
      {/* Background Video Loop */}
      <div className="absolute inset-0 z-0">
        <video
          src={bgVideo}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-[#0a0a0a]/90" />
      </div>

      {/* Persistent Visual Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full blur-[100px] opacity-10"
          style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }}
          animate={{
            x: ['-20%', '40%', '-10%'],
            y: ['0%', '30%', '-20%'],
            scale: [1, 1.2, 0.8],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-0 bottom-0 w-[600px] h-[600px] rounded-full blur-[80px] opacity-15"
          style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }}
          animate={{
            x: ['20%', '-30%', '10%'],
            y: ['20%', '-10%', '30%'],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      {/* Persistent Logo Mark */}
      <motion.div
        className="absolute z-20 pointer-events-none mix-blend-screen opacity-20"
        animate={{
          x: ['40vw', '10vw', '70vw', '15vw', '50vw'][sceneIndex] ?? '40vw',
          y: ['30vh', '10vh', '50vh', '70vh', '40vh'][sceneIndex] ?? '30vh',
          scale: [2.5, 0.8, 1.5, 1, 2][sceneIndex] ?? 2.5,
          opacity: [0.1, 0.3, 0.2, 0.4, 0.15][sceneIndex] ?? 0.1,
          rotate: [0, 5, -5, 10, 0][sceneIndex] ?? 0,
        }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src={logo} alt="" className="w-96 h-96 object-contain filter grayscale brightness-200" />
      </motion.div>

      {/* Persistent Structural Line */}
      <motion.div
        className="absolute top-1/2 left-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/50 to-transparent"
        animate={{
          width: sceneIndex === 0 || sceneIndex === 4 ? '100vw' : '0vw',
          opacity: sceneIndex === 0 || sceneIndex === 4 ? 1 : 0,
        }}
        transition={{ duration: 1, ease: 'easeInOut' }}
      />

      {/* Scene Content */}
      <div className="relative z-30 w-full h-full">
        <AnimatePresence mode="popLayout">
          {SceneComponent && <SceneComponent key={currentSceneKey} />}
        </AnimatePresence>
      </div>

      {/* Background Music */}
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/bg_music.mp3`}
        preload="auto"
        autoPlay
        muted={muted}
      />
    </div>
  );
}
