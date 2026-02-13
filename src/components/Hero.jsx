import { useState } from "react";
import confetti from "canvas-confetti";

function Hero({ openPopup }) {
  const [hideNo, setHideNo] = useState(false);

  const handleYesClick = () => {
    // 🎉 Confetti Burst
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
    });

    // Extra side bursts for dramatic effect 😎
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 80,
        origin: { x: 0 },
      });

      confetti({
        particleCount: 100,
        angle: 120,
        spread: 80,
        origin: { x: 1 },
      });
    }, 300);

    // Open popup after slight delay
    setTimeout(() => {
      openPopup();
    }, 700);
  };

  const handleMobileNo = () => {
    if (window.innerWidth < 768) {
      setHideNo(true);
      setTimeout(() => setHideNo(false), 800);
    }
  };

  return (
    <div className="hero-container">
      <div className="hero-card">
        <h1>Dear Audilia ❤️</h1>
        <p>Will you be my Valentine? 💖</p>

        <div className="buttons">
          <button className="yes-btn" onClick={handleYesClick}>
            YES 💚
          </button>

          {!hideNo && (
            <button
              className="no-btn"
              onMouseEnter={(e) => {
                if (window.innerWidth > 768) {
                  const x = Math.random() * 300 - 150;
                  const y = Math.random() * 200 - 100;
                  e.target.style.transform = `translate(${x}px, ${y}px)`;
                }
              }}
              onClick={handleMobileNo}
            >
              NO 💔
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Hero;
