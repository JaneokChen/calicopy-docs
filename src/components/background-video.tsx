import { useEffect, useRef } from "react";
import calicoVideo from "../../calico.mp4";

/** Events that count as a user gesture if the browser blocks autoplay. */
const INTERACTION_EVENTS = ["pointerdown", "keydown", "touchstart", "mousemove"] as const;

/** Decorative motion should be opt-out for people who ask for less of it. */
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Leave the first frame visible instead of looping animation.
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

    let disposed = false;
    let started = false;
    let pending = false;

    const detachInteractionListeners = () => {
      for (const event of INTERACTION_EVENTS) {
        window.removeEventListener(event, tryStart);
      }
    };

    const tryStart = () => {
      if (disposed || started || pending) return;
      pending = true;

      video
        .play()
        .then(() => {
          pending = false;
          if (disposed) {
            video.pause();
            return;
          }
          started = true;
          // Playback is running, so the gesture fallback is no longer needed.
          detachInteractionListeners();
        })
        .catch(() => {
          // Playback is blocked (or data is not ready yet); retry on the next gesture.
          pending = false;
        });
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        // No point decoding frames for a background that nobody sees.
        video.pause();
      } else if (started) {
        void video.play().catch(() => {
          // If the resume is rejected, the next gesture listener will retry.
        });
      } else {
        tryStart();
      }
    };

    for (const event of INTERACTION_EVENTS) {
      window.addEventListener(event, tryStart, { passive: true });
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);

    tryStart();

    return () => {
      disposed = true;
      detachInteractionListeners();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      video.pause();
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
        muted
        loop
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="pointer-events-none fixed inset-0 z-[1] bg-[#18282d]/[0.52]" aria-hidden="true" />
    </>
  );
}
