import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Query from './pages/Query';
import NotFound from './pages/NotFound';
import './App.css';
import SQLTable from './pages/SQLTable';
import SQLPage from './pages/SQLPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/SQLPage" element={<SQLPage />}>
        <Route path="query" element={<Query />} />
        <Route path="SQLtable" element={<SQLTable />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
