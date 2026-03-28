import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sun, Moon, Search, Menu, X, Cpu } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`);
      setSearchVal('');
    }
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/category/machine-learning', label: 'ML' },
    { to: '/category/nlp', label: 'NLP' },
    { to: '/category/ethics', label: 'Ethics' },
  ];

  const borderStyle = dark
    ? scrolled ? 'border-b border-[var(--color-dark-border)] bg-[#111110]/90 backdrop-blur-md' : 'bg-transparent'
    : scrolled ? 'border-b border-[var(--color-border)] bg-[var(--color-paper)]/90 backdrop-blur-md' : 'bg-transparent';

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${borderStyle}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--color-accent)' }}>
                <Cpu size={16} color="white" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.1rem' }}>
                Neural<span style={{ color: 'var(--color-accent)' }}>Ink</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm font-medium transition-colors hover:text-[var(--color-accent)]"
                  style={{ color: location.pathname === link.to ? 'var(--color-accent)' : 'var(--color-muted)' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border transition-colors"
                style={{ borderColor: dark ? 'var(--color-dark-border)' : 'var(--color-border)', background: dark ? 'var(--color-dark-surface)' : 'var(--color-surface)' }}>
                <Search size={14} style={{ color: 'var(--color-muted)' }} />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchVal}
                  onChange={e => setSearchVal(e.target.value)}
                  className="bg-transparent outline-none w-36 text-sm"
                  style={{ color: dark ? 'var(--color-dark-ink)' : 'var(--color-ink)' }}
                />
              </form>

              {/* Theme toggle */}
              <button
                onClick={toggle}
                className="w-8 h-8 flex items-center justify-center rounded-full transition-colors hover:bg-[var(--color-surface)]"
                aria-label="Toggle theme"
              >
                {dark ? <Sun size={16} style={{ color: 'var(--color-accent)' }} /> : <Moon size={16} style={{ color: 'var(--color-muted)' }} />}
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(m => !m)}
                className="md:hidden w-8 h-8 flex items-center justify-center"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden px-4 pb-4 pt-2 border-t animate-fade-in"
            style={{ borderColor: dark ? 'var(--color-dark-border)' : 'var(--color-border)', background: dark ? 'var(--color-dark-paper)' : 'var(--color-paper)' }}>
            <form onSubmit={handleSearch} className="flex items-center gap-2 px-3 py-2 rounded-lg mb-3 border"
              style={{ borderColor: dark ? 'var(--color-dark-border)' : 'var(--color-border)', background: dark ? 'var(--color-dark-surface)' : 'var(--color-surface)' }}>
              <Search size={14} style={{ color: 'var(--color-muted)' }} />
              <input
                type="text" placeholder="Search..."
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
                className="bg-transparent outline-none flex-1 text-sm"
              />
            </form>
            {navLinks.map(link => (
              <Link key={link.to} to={link.to}
                className="block py-2.5 text-sm font-medium border-b last:border-0"
                style={{ borderColor: dark ? 'var(--color-dark-border)' : 'var(--color-border)', color: location.pathname === link.to ? 'var(--color-accent)' : 'inherit' }}>
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}
