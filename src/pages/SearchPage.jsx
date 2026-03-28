import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchArticles, articles } from '../data/articles';
import ArticleCard from '../components/ArticleCard';
import SearchBar from '../components/SearchBar';
import { useTheme } from '../context/ThemeContext';
import { Search } from 'lucide-react';

export default function SearchPage() {
  const { dark } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState(initialQuery ? searchArticles(initialQuery) : []);
  const [hasSearched, setHasSearched] = useState(!!initialQuery);

  useEffect(() => {
    const q = searchParams.get('q') || '';
    setQuery(q);
    if (q) {
      setResults(searchArticles(q));
      setHasSearched(true);
    }
  }, [searchParams]);

  const handleSearch = (q) => {
    setSearchParams({ q });
  };

  // Popular tags
  const allTags = [...new Set(articles.flatMap(a => a.tags))].slice(0, 12);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-28">
      <header className="mb-10 animate-fade-up text-center">
        <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>
          Search Articles
        </h1>
        <p style={{ color: 'var(--color-muted)' }}>Find articles by title, topic, or tag.</p>
      </header>

      <div className="mb-8 animate-fade-up anim-delay-1">
        <SearchBar initialValue={query} onSearch={handleSearch} />
      </div>

      {/* Popular tags */}
      {!hasSearched && (
        <div className="animate-fade-up anim-delay-2">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-muted)' }}>
            Popular Tags
          </p>
          <div className="flex flex-wrap gap-2">
            {allTags.map(tag => (
              <button key={tag} onClick={() => handleSearch(tag)}
                className="tag-pill border transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                style={{
                  borderColor: dark ? 'var(--color-dark-border)' : 'var(--color-border)',
                  color: 'var(--color-muted)',
                  background: dark ? 'var(--color-dark-surface)' : 'var(--color-surface)',
                }}>
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {hasSearched && (
        <div className="mt-6">
          <p className="text-sm mb-6 animate-fade-in" style={{ color: 'var(--color-muted)' }}>
            {results.length > 0
              ? `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`
              : `No results for "${query}"`}
          </p>

          {results.length === 0 ? (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: dark ? 'var(--color-dark-surface)' : 'var(--color-surface)' }}>
                <Search size={24} style={{ color: 'var(--color-muted)' }} />
              </div>
              <p className="font-medium mb-2">Nothing found</p>
              <p className="text-sm" style={{ color: 'var(--color-muted)' }}>
                Try different keywords or browse by category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {results.map((article, i) => (
                <ArticleCard key={article.id} article={article} delay={Math.min(i + 1, 4)} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
