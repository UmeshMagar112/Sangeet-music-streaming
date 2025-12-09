import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { searchSongs } from "../api/Deezer";
import SongCard from "../components/SongCard";
import Player from "../components/Player";

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  const [songs, setSongs] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);

  useEffect(() => {
    if (!query) return;
    const fetchData = async () => {
      const results = await searchSongs(query);
      setSongs(results);
    };
    fetchData();
  }, [query]);

  return (
    <div>
      <h2>Search Results for "{query}"</h2>
      <div className="song-list">
        {songs.map((song) => (
          <SongCard key={song.id} song={song} onPlay={setCurrentTrack} />
        ))}
      </div>
      <Player track={currentTrack} />
    </div>
  );
}
