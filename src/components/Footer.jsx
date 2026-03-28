import { Link } from 'react-router-dom';
import { Cpu, X, GitBranch, Rss } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { categories } from '../data/articles';

export default function Footer() {
  const { dark } = useTheme();
  const borderColor = dark ? 'var(--color-dark-border)' : 'var(--color-border)';
  const mutedColor = 'var(--color-muted)';

  return (
    <footer className="mt-24 border-t" style={{ borderColor }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--color-accent)' }}>
                <Cpu size={16} color="white" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.1rem' }}>
                Neural<span style={{ color: 'var(--color-accent)' }}>Ink</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: mutedColor }}>
              Rigorous, accessible writing about artificial intelligence—from the math to the meaning.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[
                { icon: Twitter, href: '#' },
                { icon: Github, href: '#' },
                { icon: Rss, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a key={i} href={href}
                  className="w-8 h-8 flex items-center justify-center rounded-full border transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  style={{ borderColor, color: mutedColor }}>
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Topics */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: mutedColor }}>Topics</h4>
            <ul className="space-y-2.5">
              {categories.filter(c => c.id !== 'all').map(cat => (
                <li key={cat.id}>
                  <Link to={`/category/${cat.id}`}
                    className="text-sm transition-colors hover:text-[var(--color-accent)]"
                    style={{ color: mutedColor }}>
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: mutedColor }}>Pages</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/search', label: 'Search' },
                { to: '/category/all', label: 'All Articles' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to}
                    className="text-sm transition-colors hover:text-[var(--color-accent)]"
                    style={{ color: mutedColor }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor }}>
          <p className="text-xs" style={{ color: mutedColor }}>
            © 2024 NeuralInk. Built for the curious mind.
          </p>
          <p className="text-xs" style={{ color: mutedColor }}>
            Powered by ideas & caffeine.
          </p>
        </div>
      </div>
    </footer>
  );
}
