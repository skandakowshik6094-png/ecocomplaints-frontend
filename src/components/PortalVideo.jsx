import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export default function PortalVideo() {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const clip = video.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    function updateMotion() {
      if (reduced.matches) clip.pause();
      else clip.play().catch(() => setPlaying(false));
    }
    updateMotion();
    reduced.addEventListener('change', updateMotion);
    return () => reduced.removeEventListener('change', updateMotion);
  }, []);

  function toggle() {
    const clip = video.current;
    if (clip.paused) clip.play().catch(() => setPlaying(false));
    else clip.pause();
  }

  return (
    <div className="portal-film">
      {failed ? <img src="/eco-poster.jpg" alt="" /> : (
        <>
          <video ref={video} muted playsInline loop preload="none" aria-hidden="true"
            src="/eco-tour.mp4" poster="/eco-poster.jpg"
            onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onError={() => setFailed(true)} />
          <button type="button" aria-label={playing ? 'Pause video' : 'Play video'} onClick={toggle}>
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </>
      )}
    </div>
  );
}
