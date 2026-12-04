import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { blogPosts } from '../data/blog';
import PageHero from '../components/PageHero';
import Breadcrumb from '../components/Breadcrumb';
import { formatPostDate } from '../components/BlogPreview';

const BlogPage = () => {
  const { t, isEn } = useLanguage();
  usePageTitle('Blog', isEn ? 'Eye health tips and eyewear guides from SAN Optik.' : 'SAN Optik\'ten göz sağlığı ipuçları ve gözlük rehberleri.');

  return (
    <>
      <Breadcrumb items={[{ label: t('nav.blog') }]} />
      <PageHero title={t('section.blog')} />
      <section className="bg-lining-soft py-14 lg:py-20">
        <ul className="max-w-4xl mx-auto px-4 sm:px-6 border-t-[1.5px] border-dashed border-shell/25">
          {blogPosts.map((post) => (
            <li key={post.slug} className="border-b-[1.5px] border-dashed border-shell/25">
              <article className="py-9 grid gap-3 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <p className="text-[0.9375rem] text-ink-soft tnum sm:pt-1.5">
                  <time dateTime={post.date}>{formatPostDate(post.date, isEn)}</time>
                  <span className="block">{post.readTime}</span>
                </p>
                <div>
                  <h2 className="text-[1.5rem] lg:text-[1.75rem] leading-tight font-bold text-ink">
                    <Link to={`/blog/${post.slug}`} className="hover:text-shell hover:underline decoration-2">
                      {isEn ? post.titleEn : post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-ink-soft measure">{isEn ? post.excerptEn : post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} className="mt-3 inline-flex items-center gap-2 min-h-[2.75rem] link" aria-hidden="true" tabIndex={-1}>
                    {t('cta.readMore')}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

export default BlogPage;
