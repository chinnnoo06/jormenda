import { useCallback, useEffect, useRef, useState } from 'react';

const SPEEDS = [1, 1.5, 2];

type TUseVideoPanelParams = { onClose: () => void };

type TFullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

// Lógica del panel del video: reproducir, sonido, velocidad, pantalla completa, avance y Esc para cerrar.
export const useVideoPanel = ({ onClose }: TUseVideoPanelParams) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [time, setTime] = useState({ current: 0, total: 0 });
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(0);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }, []);
  const toggleMuted = useCallback(() => setMuted((value) => !value), []);
  const nextSpeed = useCallback(() => {
    setSpeedIndex((index) => {
      const next = (index + 1) % SPEEDS.length;
      if (videoRef.current) videoRef.current.playbackRate = SPEEDS[next];
      return next;
    });
  }, []);
  // iPhone no tiene requestFullscreen en el video: usa el suyo.
  const enterFullscreen = useCallback(() => {
    const video = videoRef.current as TFullscreenVideo | null;
    if (video?.requestFullscreen) video.requestFullscreen().catch(() => {});
    else video?.webkitEnterFullscreen?.();
  }, []);
  const onPlay = useCallback(() => setPlaying(true), []);
  const onPause = useCallback(() => setPlaying(false), []);
  const onTimeUpdate = useCallback((video: HTMLVideoElement) => setTime({ current: video.currentTime, total: video.duration || 0 }), []);

  return {
    videoRef,
    closeRef,
    time,
    progress: time.total ? (time.current / time.total) * 100 : 0,
    playing,
    muted,
    speed: SPEEDS[speedIndex],
    actions: { togglePlay, toggleMuted, nextSpeed, enterFullscreen, onPlay, onPause, onTimeUpdate },
  };
};
