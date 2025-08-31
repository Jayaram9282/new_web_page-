import React, { useEffect, useRef } from "react";
import Header from './components/Header';
import Message from './components/Message';
import Gallery from './components/Gallery';
import Timeline from './components/Timeline';
import Quotes from './components/Quotes';
import AudioPlayer from './components/AudioPlayer';
import './App.css';

const AnimatedText = ({ text }) => {
  return (
    <h1 className="animated-text">
      {text.split("").map((char, i) => (
        <span key={i} style={{ animationDelay: `${i * 0.1}s` }}>
          {char}
        </span>
      ))}
    </h1>
  );
};

const MovingHeart = () => {
  const heartRef = useRef(null);

  useEffect(() => {
    let pos = 0;
    const animate = () => {
      pos += 2;
      if (heartRef.current) {
        heartRef.current.style.transform = `translateX(${pos % window.innerWidth}px)`;
      }
      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  return (
    <div ref={heartRef} className="moving-heart">
      ❤️
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <Header />
      <Message />
      <Gallery />
      <Timeline />
      <Quotes />
      <AudioPlayer />
      <div className="proposal-container">
        <AnimatedText text="Will You Marry Me?" />
        <MovingHeart />
        {/* Add more AI-based features/components here */}
      </div>
    </div>
  );
}

export default App;