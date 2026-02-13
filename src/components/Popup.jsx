import { useEffect, useRef } from "react";
import audilia from "../assets/audilia.jpeg";
import music from "../assets/love.mp3";

function Popup({ closePopup }) {
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current.play();
  }, []);

  return (
    <div className="popup-wrapper">
      <audio ref={audioRef} src={music} loop />

      <div
        className="popup-card"
        style={{ backgroundImage: `url(${audilia})` }}
      >
        <h2 className="yay">Yaaay! 💘</h2>

        <div className="message-box">
          Audilia, you just made my heart smile 🥰  
          I can’t wait to make this Valentine’s special with you 💐✨
        </div>

        <button className="close-btn" onClick={closePopup}>
          Close 💕
        </button>
      </div>
    </div>
  );
}

export default Popup;
