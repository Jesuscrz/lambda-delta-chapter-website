import React, { useState, useEffect } from 'react';
import '../../styles/secrete.css';
import secret_F25 from '../../assets/videos/secret/secret-F25.mov';

const SecretePage = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [msg, setMsg] = useState('');
  const [msgIdx, setMsgIdx] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [showVideos, setShowVideos] = useState(false);

  const msgs = [
    'Welcome, Worthy Brother ...',
    'Always Remember ...',
    'In Hoc Till She Chokes...',
    'Bidding you Godspeed, my brothers, I greet you forever in the sacred bonds of Sigma Chi!',
  ];

  const typingSpeed = 100;

  const videos = [secret_F25];

  const videoTitles = ['Fall 2025', 'Spring 2025'];

  useEffect(() => {
    if (msgIdx < msgs.length) {
      setMsg(msgs[msgIdx]);
      setDisplayedText('');
      setIsTyping(true);
    }
  }, [msgIdx]);

  useEffect(() => {
    if (msg && displayedText.length < msg.length) {
      const timer = setTimeout(() => {
        setDisplayedText(msg.slice(0, displayedText.length + 1));
      }, typingSpeed);
      return () => clearTimeout(timer);
    } else if (msg && displayedText.length === msg.length) {
      setIsTyping(false);
      if (msgIdx < msgs.length - 1) {
        setTimeout(() => {
          setMsgIdx(msgIdx + 1);
        }, 1500);
      } else {
        setTimeout(() => {
          setShowVideos(true);
        }, 3000);
      }
    }
  }, [displayedText, msg]);

  if (showVideos) {
    return (
      <div className="secret-page">
        <div className="video-container">
          {videos.map((videoSrc, index) => (
            <div key={index} className="video-item">
              <h1 className="video-title"> {videoTitles[index]} </h1>
              <video
                key={index}
                className="secret-video"
                controls
                autoPlay={index === 0}
              >
                <source src={videoSrc} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          ))}
        </div>
        <h1 className="video-title">{videoTitles[videoTitles.length - 1]}</h1>
        <div className="coming-soon-card">
          <p className="coming-soon-holder">Coming Soon ...</p>
        </div>
        <div className="inventor-note">
          <p>
            This section of the website was created by Aidan Sgarlato the
            inventor of the IT Chairmen position. I was quickly VOCed from the
            position despite having invented the damn thing. Anyways, This is my
            tribute to the chapter before I leave. From no on upload all of the
            degeneracy that you would like to this section of the website to be
            memorialized and only to be viewed by a true brother.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="secret-page">
      <div className="msg-container">
        <div className="typewriter-text">
          {displayedText}
          {isTyping && <span className="cursor">|</span>}
        </div>
      </div>
    </div>
  );
};

export default SecretePage;
