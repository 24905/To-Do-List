import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import Home from './assets/Components/Home';
import About from './assets/Components/About';
import './App.css';

function App() {
  const [item, setItem] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  return (
    <BrowserRouter>
      <nav>
        <center>
        <div id="menubar">
          <div id="menuinside">
            <Link to="/Home">Home</Link>
            <Link to="/About">About</Link>
          </div>
        </div>
        </center>
      </nav>
      <Routes>
        <Route path="/Home" element={<Home item={item} setItem={setItem} editingIndex={editingIndex} setEditingIndex={setEditingIndex} />} />
        <Route path="/About" element={<About item={item} setItem={setItem} setEditingIndex={setEditingIndex} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;