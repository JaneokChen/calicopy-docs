import { useEffect, useRef } from "react";
import calicoVideo from "../../calico.mp4";

const SCRUB_SENSITIVITY = 0.8;

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isDraggingRef = useRef(false);
  const previousXRef = useRef(0);
  const targetTimeRef = useRef(0);
  const seekingRef = useRef(false);
  const metadataReadyRef = useRef(false);
  const frameRequestRef = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;

    const onLoadedData = () => {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Metadata may not be ready yet; loadedmetadata retries below.
      }
    };

    const onLoadedMetadata = () => {
      metadataReadyRef.current = true;
      targetTimeRef.current = video.currentTime;
    };

    const onSeeking = () => {
      seekingRef.current = true;
    };

    const onSeeked = () => {
      seekingRef.current = false;
      if (!metadataReadyRef.current || frameRequestRef.current !== null) return;
      if (Math.abs(video.currentTime - targetTimeRef.current) > 0.015) {
        applyPendingSeek();
      }
    };

    const applyPendingSeek = () => {
      if (!metadataReadyRef.current || seekingRef.current || !Number.isFinite(video.duration)) return;
      const target = Math.min(video.duration, Math.max(0, targetTimeRef.current));
      if (Math.abs(video.currentTime - target) < 0.015) return;
      try {
        video.currentTime = target;
      } catch {
        // A transient media state change will be retried on the next drag frame.
      }
    };

    const onMouseDown = (event: MouseEvent) => {
      if (event.button !== 0 || !metadataReadyRef.current) return;
      const target = event.target;
      if (target instanceof Element && target.closest("a, button")) return;
      isDraggingRef.current = true;
      previousXRef.current = event.clientX;
      document.body.classList.add("select-none");
    };

    const onMouseMove = (event: MouseEvent) => {
      if (!isDraggingRef.current || !metadataReadyRef.current || video.duration <= 0) return;
      const delta = event.clientX - previousXRef.current;
      previousXRef.current = event.clientX;
      targetTimeRef.current = Math.min(
        video.duration,
        Math.max(0, targetTimeRef.current + (delta / window.innerWidth) * SCRUB_SENSITIVITY * video.duration),
      );
      if (frameRequestRef.current === null) {
        frameRequestRef.current = window.requestAnimationFrame(() => {
          frameRequestRef.current = null;
          applyPendingSeek();
        });
      }
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
      document.body.classList.remove("select-none");
    };

    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("seeking", onSeeking);
    video.addEventListener("seeked", onSeeked);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("seeking", onSeeking);
      video.removeEventListener("seeked", onSeeked);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      document.body.classList.remove("select-none");
      if (frameRequestRef.current !== null) window.cancelAnimationFrame(frameRequestRef.current);
    };
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover"
        style={{ objectPosition: "70% center" }}
        src={calicoVideo}
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={(event) => event.currentTarget.pause()}
      />
      <div className="pointer-events-none fixed inset-0 z-[1] bg-[#18282d]/[0.52]" aria-hidden="true" />
    </>
  );
}
