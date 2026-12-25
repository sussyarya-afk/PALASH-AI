import { useEffect, useRef, useState, type RefObject } from 'react';

export function useVideoScrubbing(
  videoRef: RefObject<HTMLVideoElement | null>,
  scrollProgress: number,
  disabled = false
) {
  const [ready, setReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const targetTimeRef = useRef(0);
  const seekingRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onLoadedMetadata = () => {
      setReady(true);
      video.pause();
    };
    const onError = () => setHasError(true);

    if (video.readyState >= 1) {
      setReady(true);
      video.pause();
    }

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('error', onError);

    return () => {
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('error', onError);
    };
  }, [videoRef]);

  useEffect(() => {
    if (disabled || !ready || hasError) return;
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;

    targetTimeRef.current = Math.max(0, Math.min(1, scrollProgress)) * video.duration;

    const sync = () => {
      rafRef.current = null;
      if (!video || seekingRef.current) return;
      const diff = Math.abs(video.currentTime - targetTimeRef.current);
      if (diff > 0.016) {
        seekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };

    const onSeeked = () => {
      seekingRef.current = false;
      const diff = Math.abs(video.currentTime - targetTimeRef.current);
      if (diff > 0.03 && rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(sync);
      }
    };

    video.addEventListener('seeked', onSeeked);
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(sync);
    }

    return () => {
      video.removeEventListener('seeked', onSeeked);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [videoRef, scrollProgress, ready, hasError, disabled]);

  return { ready, hasError };
}
