import { Link, useParams } from 'react-router-dom';
import { categories } from '../data/articles';
import { useTheme } from '../context/ThemeContext';

export default function CategoryFilter({ activeId = 'all' }) {
  const { dark } = useTheme();

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map(cat => {
        const isActive = cat.id === activeId;
        return (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className="tag-pill border transition-all hover:scale-105"
            style={isActive
              ? { background: cat.color, color: 'white', borderColor: cat.color }
              : {
                background: dark ? 'var(--color-dark-surface)' : 'var(--color-surface)',
                color: dark ? 'var(--color-dark-muted)' : 'var(--color-muted)',
                borderColor: dark ? 'var(--color-dark-border)' : 'var(--color-border)',
              }
            }
          >
            {cat.label}
          </Link>
        );
      })}
    </div>
  );
}
