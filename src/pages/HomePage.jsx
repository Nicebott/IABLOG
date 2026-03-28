import { useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { articles, getFeaturedArticles, categories } from '../data/articles';
import ArticleCard from '../components/ArticleCard';
import CategoryFilter from '../components/CategoryFilter';
import { useTheme } from '../context/ThemeContext';

const INITIAL_VISIBLE = 4;

export default function HomePage() {
  const { dark } = useTheme();
  const featured = getFeaturedArticles();
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const latest = articles.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
  const surface = dark ? 'var(--color-dark-surface)' : 'var(--color-surface)';
  const border = dark ? 'var(--color-dark-border)' : 'var(--color-border)';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-28">

      {/* Hero */}
      <section className="mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6 animate-fade-up border"
          style={{ background: 'var(--color-accent)22', color: 'var(--color-accent)', borderColor: 'var(--color-accent)44' }}>
          <Zap size={11} />
          Intelligence. Explained.
        </div>
        <h1 className="animate-fade-up anim-delay-1 text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          style={{ fontFamily: 'var(--font-display)' }}>
          The frontier of AI,<br />
          <span style={{ color: 'var(--color-accent)' }}>written for humans.</span>
        </h1>
        <p className="animate-fade-up anim-delay-2 text-lg max-w-xl mx-auto mb-8" style={{ color: 'var(--color-muted)' }}>
          Deep dives, rigorous analysis, and clear writing about machine learning, NLP, and the future of intelligence.
        </p>
        <div className="animate-fade-up anim-delay-3 flex flex-wrap items-center justify-center gap-3">
          <Link to="/category/all"
            className="px-6 py-2.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: 'var(--color-accent)' }}>
            Browse All Articles
          </Link>
          <Link to="/search"
            className="px-6 py-2.5 rounded-full text-sm font-semibold border transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            style={{ borderColor: border }}>
            Search Topics
          </Link>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>Featured</h2>
          <Link to="/category/all" className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-[var(--color-accent)]"
            style={{ color: 'var(--color-muted)' }}>
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.slice(0, 3).map((article, i) => (
            <ArticleCard key={article.id} article={article} featured delay={i + 1} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>Browse by Topic</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.filter(c => c.id !== 'all').map((cat, i) => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              className={`animate-fade-up anim-delay-${Math.min(i + 1, 6)} p-4 rounded-xl border text-center transition-all hover:scale-105 hover:shadow-lg`}
              style={{ borderColor: border, background: surface }}>
              <div className="w-8 h-8 rounded-lg mx-auto mb-2 flex items-center justify-center"
                style={{ background: cat.color + '22' }}>
                <div className="w-3 h-3 rounded-full" style={{ background: cat.color }} />
              </div>
              <p className="text-xs font-semibold leading-tight">{cat.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Articles */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>Latest Articles</h2>
          <CategoryFilter activeId="all" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {latest.slice(0, visibleCount).map((article, i) => (
            <ArticleCard key={article.id} article={article} delay={Math.min((i % 4) + 1, 4)} />
          ))}
        </div>

        {visibleCount < latest.length && (
          <div className="text-center mt-8">
            <button
              onClick={() => setVisibleCount(v => v + 4)}
              className="px-8 py-3 rounded-full text-sm font-semibold border-2 transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              style={{ borderColor: border }}>
              Load more articles
            </button>
          </div>
        )}
      </section>

      {/* Newsletter CTA */}
      <section className="mb-20 rounded-3xl p-10 text-center border overflow-hidden relative"
        style={{ borderColor: 'var(--color-accent)44', background: dark ? '#1c1200' : '#fff8f4' }}>
        <div className="absolute inset-0 opacity-30"
          style={{ background: 'radial-gradient(ellipse at center, var(--color-accent)33 0%, transparent 70%)' }} />
        <div className="relative">
          <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            Stay ahead of the curve.
          </h2>
          <p className="mb-6 max-w-md mx-auto" style={{ color: 'var(--color-muted)' }}>
            One thoughtful essay per week. No noise, no hype—just signal.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="your@email.com"
              className="flex-1 px-4 py-2.5 rounded-full text-sm border outline-none focus:border-[var(--color-accent)] transition-colors"
              style={{ borderColor: border, background: dark ? 'var(--color-dark-surface)' : 'white' }} />
            <button className="px-6 py-2.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: 'var(--color-accent)' }}>
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
