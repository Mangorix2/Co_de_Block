import { useEffect, useState } from 'react';
import './App.css';
import Gamepage from "./pages/Gamepage.jsx";

const API_BASE = 'http://localhost:3001/api';

function App() {
  return (
    <>
      <Gamepage/>
    </>
  );
}

export default App;
