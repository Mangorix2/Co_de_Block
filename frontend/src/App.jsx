import './App.css';
import Header from "./components/Header.jsx";
import Gamepage from "./pages/Gamepage.jsx";

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Gamepage />
      </main>
    </div>
  );
}

export default App;
