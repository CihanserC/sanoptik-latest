import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { getBlogPostBySlug } from '../data/blog';
import Breadcrumb from '../components/Breadcrumb';
import PageHero from '../components/PageHero';
import ContactStrip from '../components/ContactStrip';
import { formatPostDate } from '../components/BlogPreview';

const renderBlock = (para, i) => {
  if (para.startsWith('**') && para.endsWith('**')) {
    return <h2 key={i}>{para.replace(/\*\*/g, '')}</h2>;
  }
  if (para.startsWith('**')) {
    const [heading, ...rest] = para.split('**\n');
    return (
      <React.Fragment key={i}>
        <h2>{heading.replace(/\*\*/g, '')}</h2>
        {rest.length > 0 && renderBlock(rest.join('**\n'), `${i}-body`)}
      </React.Fragment>
    );
  }
  if (para.startsWith('- ')) {
    return (
      <ul key={i}>
        {para
          .split('\n')
          .filter((l) => l.startsWith('- '))
          .map((item, j) => (
            <li key={j}>{item.replace(/^- /, '')}</li>
          ))}
      </ul>
    );
  }
  return <p key={i}>{para.replace(/\*\*(.*?)\*\*/g, '$1')}</p>;
};

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);
  const { t, isEn } = useLanguage();

  usePageTitle(post ? (isEn ? post.titleEn : post.title) : null, post ? (isEn ? post.excerptEn : post.excerpt) : null);

  if (!post) return <Navigate to="/blog" replace />;

  const title = isEn ? post.titleEn : post.title;
  const paragraphs = (isEn ? post.contentEn : post.content).split('\n\n');

  return (
    <>
      <Breadcrumb items={[{ label: t('nav.blog'), href: '/blog' }, { label: title }]} />
      <PageHero title={title} subtitle={`${formatPostDate(post.date, isEn)} · ${post.readTime}`} />
      <article className="bg-lining-soft py-14 lg:py-20">
        <div className="max-w-[44rem] mx-auto px-4 sm:px-6">
          <p className="text-xl lg:text-[1.375rem] leading-relaxed text-ink mb-10">{isEn ? post.excerptEn : post.excerpt}</p>
          <hr className="seam mb-10" />
          <div className="prose-case">{paragraphs.map(renderBlock)}</div>
          <Link to="/blog" className="mt-14 inline-flex items-center gap-2 min-h-[2.75rem] link">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {t('cta.allPosts')}
          </Link>
        </div>
      </article>
      <ContactStrip />
    </>
  );
};

export default BlogPostPage;
