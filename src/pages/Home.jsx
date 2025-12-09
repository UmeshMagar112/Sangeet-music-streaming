import { useEffect, useState } from "react";
import { searchSongs } from "../api/Deezer";
import SongCard from "../components/SongCard";
import Player from "../components/Player";

export default function Home() {
  const [songs, setSongs] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const results = await searchSongs("top hits");
      setSongs(results);
    };
    fetchData();
  }, []);

  return (
    <div>
      <h2>Top Songs</h2>
      <div className="song-list">
        {songs.map((song) => (
          <SongCard key={song.id} song={song} onPlay={setCurrentTrack} />
        ))}
      </div>
      <Player track={currentTrack} />
    </div>
  );
}
