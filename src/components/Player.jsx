import { useEffect, useRef, useState } from "react";

export default function Player({ track }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (track && audioRef.current) {
      audioRef.current.src = track.preview;
      audioRef.current.play();
      setIsPlaying(true);
    }
  }, [track]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  if (!track) return null;

  return (
    <div className="player">
      <img src={track.album.cover_medium} alt={track.title} />
      <div>
        <h3>{track.title}</h3>
        <p>{track.artist.name}</p>
        <button onClick={togglePlay}>{isPlaying ? "Pause" : "Play"}</button>
      </div>
      <audio ref={audioRef}></audio>
    </div>
  );
}
