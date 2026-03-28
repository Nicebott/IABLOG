import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function SearchBar({ initialValue = '', onSearch }) {
  const [val, setVal] = useState(initialValue);
  const navigate = useNavigate();
  const { dark } = useTheme();

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = val.trim();
    if (!q) return;
    if (onSearch) {
      onSearch(q);
    } else {
      navigate(`/search?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <form onSubmit={handleSubmit}
      className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border-2 transition-colors focus-within:border-[var(--color-accent)]"
      style={{
        borderColor: dark ? 'var(--color-dark-border)' : 'var(--color-border)',
        background: dark ? 'var(--color-dark-surface)' : 'white',
      }}>
      <Search size={18} style={{ color: 'var(--color-muted)' }} />
      <input
        type="text"
        value={val}
        onChange={e => setVal(e.target.value)}
        placeholder="Search articles, topics, tags..."
        className="flex-1 bg-transparent outline-none text-base"
        style={{ color: dark ? 'var(--color-dark-ink)' : 'var(--color-ink)' }}
      />
      {val && (
        <button type="submit"
          className="px-4 py-1.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ background: 'var(--color-accent)' }}>
          Search
        </button>
      )}
    </form>
  );
}
