import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Eye, Share2, ExternalLink, Link2, Bookmark, ChevronRight } from 'lucide-react';
import { getArticleBySlug, getRelatedArticles, getCategoryMeta } from '../data/articles';
import ArticleCard from '../components/ArticleCard';
import { useTheme } from '../context/ThemeContext';

export default function ArticlePage() {
  const { slug } = useParams();
  const { dark } = useTheme();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const article = getArticleBySlug(slug);
  const related = article ? getRelatedArticles(article) : [];
  const catMeta = article ? getCategoryMeta(article.category) : null;
  const border = dark ? 'var(--color-dark-border)' : 'var(--color-border)';
  const surface = dark ? 'var(--color-dark-surface)' : 'var(--color-surface)';

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrollTop = el.scrollTop || document.body.scrollTop;
      const height = el.scrollHeight - el.clientHeight;
      setProgress(height > 0 ? (scrollTop / height) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto px-4 pt-32 text-center">
        <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Article not found</h1>
        <button onClick={() => navigate('/')} className="text-[var(--color-accent)] underline">Go home</button>
      </div>
    );
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <>
      {/* Reading progress */}
      <div id="reading-progress" style={{ width: `${progress}%` }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-24">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs mb-8 animate-fade-up" style={{ color: 'var(--color-muted)' }}>
          <Link to="/" className="hover:text-[var(--color-accent)] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to={`/category/${article.category}`} className="hover:text-[var(--color-accent)] transition-colors capitalize">
            {catMeta?.label}
          </Link>
          <ChevronRight size={12} />
          <span className="truncate max-w-xs">{article.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12">
          {/* Main content */}
          <article>
            {/* Header */}
            <header className="mb-10 animate-fade-up">
              <div className="flex items-center gap-3 mb-4">
                <span className="tag-pill" style={{ background: catMeta?.color + '22', color: catMeta?.color }}>
                  {catMeta?.label}
                </span>
                <span className="text-xs" style={{ color: 'var(--color-muted)' }}>·</span>
                <span className="text-xs" style={{ color: 'var(--color-muted)' }}>{formattedDate}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-5"
                style={{ fontFamily: 'var(--font-display)' }}>
                {article.title}
              </h1>

              <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--color-muted)' }}>
                {article.excerpt}
              </p>

              {/* Author + meta */}
              <div className="flex items-center justify-between flex-wrap gap-4 py-5 border-t border-b"
                style={{ borderColor: border }}>
                <div className="flex items-center gap-3">
                  <img src={article.author.avatar} alt={article.author.name}
                    className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold">{article.author.name}</p>
                    <p className="text-xs" style={{ color: 'var(--color-muted)' }}>{article.author.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--color-muted)' }}>
                  <span className="flex items-center gap-1.5"><Clock size={13} /> {article.readTime} min read</span>
                  <span className="flex items-center gap-1.5"><Eye size={13} /> {article.views.toLocaleString()} views</span>
                </div>
              </div>
            </header>

            {/* Cover image */}
            <div className="rounded-2xl overflow-hidden mb-10 animate-fade-up anim-delay-2">
              <img src={article.cover} alt={article.title} className="w-full h-64 sm:h-96 object-cover" />
            </div>

            {/* Content */}
            <div className="prose-content animate-fade-up anim-delay-3"
              dangerouslySetInnerHTML={{ __html: article.content }} />

            {/* Tags */}
            <div className="mt-10 pt-8 border-t" style={{ borderColor: border }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--color-muted)' }}>Tags</p>
              <div className="flex flex-wrap gap-2">
                {article.tags.map(tag => (
                  <Link key={tag} to={`/search?q=${tag}`}
                    className="tag-pill border hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                    style={{ borderColor: border, background: surface }}>
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="mt-8 pt-8 border-t" style={{ borderColor: border }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-muted)' }}>Share this article</p>
              <div className="flex items-center gap-3">
                <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(window.location.href)}`}
                  target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors hover:border-[#1DA1F2] hover:text-[#1DA1F2]"
                  style={{ borderColor: border }}>
                  <ExternalLink size={14} /> Twitter
                </a>
                <button onClick={handleCopyLink}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  style={{ borderColor: border }}>
                  <Link2 size={14} /> {copied ? 'Copied!' : 'Copy Link'}
                </button>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {/* Author card */}
              <div className="rounded-2xl p-5 border" style={{ borderColor: border, background: surface }}>
                <img src={article.author.avatar} alt={article.author.name}
                  className="w-14 h-14 rounded-full mb-3 object-cover" />
                <h3 className="font-semibold text-sm mb-0.5">{article.author.name}</h3>
                <p className="text-xs mb-3" style={{ color: 'var(--color-muted)' }}>{article.author.role}</p>
                <Link to={`/search?q=${article.author.name.split(' ')[0]}`}
                  className="text-xs font-medium transition-colors hover:text-[var(--color-accent)]"
                  style={{ color: 'var(--color-accent)' }}>
                  More by this author →
                </Link>
              </div>

              {/* Bookmark */}
              <button
                onClick={() => setBookmarked(b => !b)}
                className="w-full flex items-center gap-2 justify-center px-4 py-2.5 rounded-xl text-sm font-medium border transition-all hover:border-[var(--color-accent)]"
                style={{
                  borderColor: bookmarked ? 'var(--color-accent)' : border,
                  color: bookmarked ? 'var(--color-accent)' : 'var(--color-muted)',
                  background: bookmarked ? 'var(--color-accent)11' : surface,
                }}>
                <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
                {bookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>

              {/* Table of contents hint */}
              <div className="rounded-2xl p-5 border" style={{ borderColor: border, background: surface }}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--color-muted)' }}>
                  In this article
                </p>
                <div className="space-y-2">
                  {['The Architecture', 'Key Concepts', 'Practical Applications', "What's Next"].map(item => (
                    <p key={item} className="text-xs py-1 border-l-2 pl-3 transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] cursor-pointer"
                      style={{ borderColor: border }}>
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related articles */}
        {related.length > 0 && (
          <section className="mt-20 pt-10 border-t" style={{ borderColor: border }}>
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((a, i) => (
                <ArticleCard key={a.id} article={a} featured delay={i + 1} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
