export default function SongCard({ song, onPlay }) {
  return (
    <div className="song-card" onClick={() => onPlay(song)}>
      <img src={song.album.cover_medium} alt={song.title} />
      <h3>{song.title}</h3>
      <p>{song.artist.name}</p>
    </div>
  );
}
