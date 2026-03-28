import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getArticlesByCategory, getCategoryMeta, categories } from '../data/articles';
import ArticleCard from '../components/ArticleCard';
import CategoryFilter from '../components/CategoryFilter';
import { useTheme } from '../context/ThemeContext';

export default function CategoryPage() {
  const { id = 'all' } = useParams();
  const { dark } = useTheme();
  const [page, setPage] = useState(1);
  const PER_PAGE = 6;

  const allArticles = getArticlesByCategory(id);
  const catMeta = getCategoryMeta(id);
  const paginated = allArticles.slice(0, page * PER_PAGE);

  const border = dark ? 'var(--color-dark-border)' : 'var(--color-border)';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-28">
      {/* Header */}
      <header className="mb-12 animate-fade-up">
        <div className="flex items-center gap-3 mb-4">
          {catMeta && id !== 'all' && (
            <div className="w-3 h-3 rounded-full" style={{ background: catMeta.color }} />
          )}
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-muted)' }}>
            {id === 'all' ? 'All Articles' : 'Category'}
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
          {catMeta?.label || 'All Articles'}
        </h1>
        <p style={{ color: 'var(--color-muted)' }}>
          {allArticles.length} article{allArticles.length !== 1 ? 's' : ''}
        </p>
      </header>

      {/* Filter */}
      <div className="mb-10 animate-fade-up anim-delay-1">
        <CategoryFilter activeId={id} />
      </div>

      {/* Grid */}
      {allArticles.length === 0 ? (
        <div className="text-center py-20" style={{ color: 'var(--color-muted)' }}>
          <p className="text-lg">No articles in this category yet.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {paginated.map((article, i) => (
              <ArticleCard key={article.id} article={article} featured delay={Math.min((i % 6) + 1, 6)} />
            ))}
          </div>

          {paginated.length < allArticles.length && (
            <div className="text-center mt-10">
              <button
                onClick={() => setPage(p => p + 1)}
                className="px-8 py-3 rounded-full text-sm font-semibold border-2 transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                style={{ borderColor: border }}>
                Load more ({allArticles.length - paginated.length} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
