import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Query from './pages/Query';
import NotFound from './pages/NotFound';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/query" element={<Query />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
