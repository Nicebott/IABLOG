import { Link } from 'react-router-dom';
import { Clock, Eye } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { getCategoryMeta } from '../data/articles';

export default function ArticleCard({ article, featured = false, delay = 0 }) {
  const { dark } = useTheme();
  const catMeta = getCategoryMeta(article.category);
  const surface = dark ? 'var(--color-dark-surface)' : 'white';
  const border = dark ? 'var(--color-dark-border)' : 'var(--color-border)';

  const delayClass = delay ? `anim-delay-${delay}` : '';

  if (featured) {
    return (
      <Link to={`/article/${article.slug}`}
        className={`group block rounded-2xl overflow-hidden card-hover animate-fade-up ${delayClass} border`}
        style={{ background: surface, borderColor: border }}>
        <div className="relative h-64 overflow-hidden">
          <img
            src={article.cover}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4">
            <span className="tag-pill text-white text-xs"
              style={{ background: catMeta?.color + 'cc' }}>
              {catMeta?.label}
            </span>
          </div>
        </div>
        <div className="p-6">
          <h2 className="text-xl font-semibold leading-snug mb-2 group-hover:text-[var(--color-accent)] transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}>
            {article.title}
          </h2>
          <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: 'var(--color-muted)' }}>
            {article.excerpt}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src={article.author.avatar} alt={article.author.name}
                className="w-7 h-7 rounded-full object-cover" />
              <span className="text-xs font-medium">{article.author.name}</span>
            </div>
            <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--color-muted)' }}>
              <span className="flex items-center gap-1"><Clock size={11} />{article.readTime}m</span>
              <span className="flex items-center gap-1"><Eye size={11} />{(article.views / 1000).toFixed(1)}k</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/article/${article.slug}`}
      className={`group flex gap-4 p-4 rounded-xl border card-hover animate-fade-up ${delayClass} transition-colors`}
      style={{ background: surface, borderColor: border }}>
      <div className="flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden">
        <img src={article.cover} alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="tag-pill" style={{ background: catMeta?.color + '22', color: catMeta?.color }}>
            {catMeta?.label}
          </span>
        </div>
        <h3 className="text-sm font-semibold leading-snug mb-1 group-hover:text-[var(--color-accent)] transition-colors line-clamp-2"
          style={{ fontFamily: 'var(--font-display)' }}>
          {article.title}
        </h3>
        <div className="flex items-center gap-3 text-xs mt-auto" style={{ color: 'var(--color-muted)' }}>
          <span>{article.author.name}</span>
          <span>·</span>
          <span className="flex items-center gap-1"><Clock size={10} />{article.readTime}m</span>
        </div>
      </div>
    </Link>
  );
}
