import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

export default function ParkScene() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={paused ? 'scene paused' : 'scene'}>
      <img src="/park.png" alt="" fetchPriority="high" />
      <div className="sunlight" />
      {Array.from({ length: 10 }, (_, i) => (
        <i key={i} style={{ left: (i * 9 + 4) + '%', animationDelay: -i * 3.7 + 's', animationDuration: (9 + i % 5) + 's' }} />
      ))}
      <button type="button" aria-label={paused ? 'Play animation' : 'Pause animation'} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={17} /> : <Pause size={17} />}
      </button>
    </div>
  );
}
