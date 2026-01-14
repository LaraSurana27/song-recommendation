import React, { useState } from "react";
import "./MoodSongs.css";


const MoodSongs = ({ songs }) => {
  

  return (
    <div className="mood-songs">
      <ul>
        {songs.map((song, index) => (
          <li key={index} className="song-row">
            <div className="song-meta">
              <span className="song-title">{song.title}</span>
              <span className="song-artist">{song.artist}</span>
            </div>

            <a
              href={song.url}
              target="_blank"
              rel="noopener noreferrer"
              className="play-btn"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};


export default MoodSongs;
