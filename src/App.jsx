import { useState } from "react";
import Hero from "./components/Hero";
import Popup from "./components/Popup";
import FloatingHearts from "./components/FloatingHearts";

function App() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="app">
      <FloatingHearts />
      {!showPopup && <Hero openPopup={() => setShowPopup(true)} />}
      {showPopup && <Popup closePopup={() => setShowPopup(false)} />}
    </div>
  );
}

export default App;
