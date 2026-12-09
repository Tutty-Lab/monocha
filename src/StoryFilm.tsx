import React, { useEffect, useRef, useState } from 'react';

/** Muted ambient clips load near the viewport and pause offscreen. */
export default function StoryFilm({ name, label }: { name: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = false;
    const syncPlayback = () => {
      if (visible && !document.hidden) {
        if (!video.getAttribute('src')) video.src = `/media/${name}.mp4`;
        video.play().catch(() => { /* Keep the poster if autoplay is blocked. */ });
      } else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.15 });
    observer.observe(video);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [name]);
  return <div className="story-film" data-film={name}>
    <video ref={ref} poster={`/images/${name}.jpg`} autoPlay loop controls={false} playsInline muted preload="none" disablePictureInPicture aria-label={label} onError={() => setError(true)} />
    {error && <p className="film-error">Der Film kann gerade nicht abgespielt werden. Bitte lade die Seite erneut.</p>}
  </div>;
}
