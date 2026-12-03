import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { routeMeta, notFoundMeta } from '../constants/routeMeta';
import { shareImage } from '../constants/shareImage';

const BASE_URL = 'https://vonex.ca';

type Meta = { title: string; description: string; noindex?: boolean };

// Page metadata comes from src/constants/routeMeta.js — the same file the
// prerender script uses — so the tab title, Google snippet and link previews
// always match. Unknown URLs are marked noindex.
const MetaTags: React.FC = () => {
  const { pathname } = useLocation();
  const path = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const known = (routeMeta as Record<string, Meta>)[path];
  const meta: Meta = known || notFoundMeta;
  const canonical = path === '/' ? `${BASE_URL}/` : `${BASE_URL}${path}`;

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {known && !known.noindex ? (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      ) : (
        <meta name="robots" content="noindex, follow" />
      )}
      {known && !known.noindex && <link rel="canonical" href={canonical} />}
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={shareImage(path)} />
      <meta property="og:type" content={path.startsWith('/blog/') ? 'article' : 'website'} />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={shareImage(path)} />
    </Helmet>
  );
};

export default MetaTags;
