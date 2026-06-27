import { useEffect, useState } from 'react';
import MinisterCard from './components/MinisterCard';
import PetitionModal from './components/PetitionModal';
import './App.css';

export default function App() {
  const [ministers, setMinisters] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedMinister, setSelectedMinister] = useState(null);

  useEffect(() => {
    async function loadCategories() {
      const res = await fetch('/api/categories');
      if (!res.ok) throw new Error('Failed to load categories');
      const data = await res.json();
      setCategories(data);
    }
    loadCategories().catch(() => setError('Could not load categories. Is the server running?'));
  }, []);

  useEffect(() => {
    async function loadMinisters() {
      setLoading(true);
      setError('');
      try {
        const url =
          selectedCategory === 'All'
            ? '/api/ministers'
            : `/api/ministers?category=${encodeURIComponent(selectedCategory)}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to load ministers');
        const data = await res.json();
        setMinisters(data);
      } catch {
        setError('Could not load ministers. Make sure the API server is running on port 3001.');
      } finally {
        setLoading(false);
      }
    }
    loadMinisters();
  }, [selectedCategory]);

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="badge">
            <span className="badge-dot" />
            Cockroach Janta Party — India
          </div>
          <h1>Minister Petition Portal</h1>
          <p>
            Raise your voice directly to India's ministers. Choose a department,
            pick a minister, and submit your petition for Education, Health,
            Defence, and more.
          </p>
        </div>
      </header>

      <main className="main">
        <div className="toolbar">
          <div>
            <label htmlFor="category">Filter by department</label>
            <select
              id="category"
              className="category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Departments</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          {!loading && !error && (
            <span className="minister-count">
              {ministers.length} minister{ministers.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        {loading && <p className="loading">Loading ministers…</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && ministers.length === 0 && (
          <p className="empty">No ministers found for this department.</p>
        )}
        {!loading && !error && ministers.length > 0 && (
          <div className="ministers-grid">
            {ministers.map((minister) => (
              <MinisterCard
                key={minister.id}
                minister={minister}
                onPetition={() => setSelectedMinister(minister)}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        Cockroach Janta Party Petition Portal &mdash; Empowering citizens to petition their ministers
      </footer>

      {selectedMinister && (
        <PetitionModal
          minister={selectedMinister}
          onClose={() => setSelectedMinister(null)}
        />
      )}
    </div>
  );
}
