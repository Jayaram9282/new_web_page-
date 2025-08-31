import React, { useRef } from 'react';

const AudioPlayer = () => {
    const audioRef = useRef(null);

    const handlePlayPause = () => {
        if (audioRef.current.paused) {
            audioRef.current.play();
        } else {
            audioRef.current.pause();
        }
    };

    const handleVolumeChange = (event) => {
        audioRef.current.volume = event.target.value;
    };

    return (
        <div className="audio-player">
            <audio ref={audioRef} loop>
                <source src="/audio/love-song.mp3" type="audio/mpeg" />
                Your browser does not support the audio element.
            </audio>
            <button onClick={handlePlayPause}>
                {audioRef.current && audioRef.current.paused ? 'Play' : 'Pause'}
            </button>
            <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                onChange={handleVolumeChange}
                defaultValue="0.5"
            />
        </div>
    );
};

export default AudioPlayer;