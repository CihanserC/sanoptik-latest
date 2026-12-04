import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { blogPosts } from '../data/blog';

export const formatPostDate = (iso, isEn) =>
  new Date(iso).toLocaleDateString(isEn ? 'en-GB' : 'tr-TR', { year: 'numeric', month: 'long', day: 'numeric' });

const BlogPreview = ({ limit = 3 }) => {
  const { t, isEn } = useLanguage();
  const posts = blogPosts.slice(0, limit);

  return (
    <div id="blog">
      <h2 className="stamp title text-shell mb-8">{t('section.blog')}</h2>
      <ul className="insert divide-y-[1.5px] divide-dashed divide-shell/20 px-5 sm:px-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`} className="group block py-5">
              <span className="block text-[0.9375rem] text-ink-soft tnum">
                {formatPostDate(post.date, isEn)} · {post.readTime}
              </span>
              <span className="mt-1 block text-[1.125rem] font-bold text-ink group-hover:text-shell group-hover:underline">
                {isEn ? post.titleEn : post.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/blog" className="mt-6 inline-flex items-center gap-2 min-h-[2.75rem] link">
        {t('cta.allPosts')}
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </div>
  );
};

export default BlogPreview;
