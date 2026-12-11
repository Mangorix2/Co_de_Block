import { useState } from 'react';
import './App.css';
import Header from "./components/Header.jsx";
import Gamepage from "./pages/Gamepage.jsx";

function App() {
  const [currentLevel, setCurrentLevel] = useState(1);

  return (
    <div className="app-shell">
      <Header
        currentLevel={currentLevel}
        onNextLevel={() => setCurrentLevel((level) => level + 1)}
      />
      <main>
        <Gamepage currentLevel={currentLevel} />
      </main>
    </div>
  );
}

export default App;
