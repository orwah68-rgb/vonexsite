import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Check } from 'lucide-react';

// Shared page header used on every inner page so the whole site matches the
// homepage banner: navy background, cyan tag, white heading, blue button.
interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  ctaLabel?: string;
  ctaTo?: string;
  /** Use an in-page anchor (e.g. "#request-quote") instead of a route */
  ctaHref?: string;
  showPhone?: boolean;
  points?: string[];
  children?: React.ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  ctaLabel = 'Get a Free Quote',
  ctaTo = '/contact#quote-form',
  ctaHref,
  showPhone = true,
  points,
  children,
}: PageHeroProps) {
  const btn =
    'inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-bold text-lg rounded-xl px-7 py-4 transition-colors';
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="relative container-custom py-14 md:py-20">
        <div className="max-w-3xl">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-400/15 border border-cyan-400/40 rounded-full text-cyan-300 text-sm font-bold mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-300" />
              {eyebrow}
            </div>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-5">{title}</h1>
          {subtitle && <p className="text-lg md:text-xl text-slate-200 leading-relaxed mb-8">{subtitle}</p>}
          {points && points.length > 0 && (
            <ul className="flex flex-col gap-3 sm:grid sm:grid-cols-2 mb-8">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3 font-semibold text-slate-100">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-700 flex-shrink-0">
                    <Check className="h-4 w-4" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-col sm:flex-row gap-4">
            {ctaHref ? (
              <a href={ctaHref} className={btn} {...(ctaHref.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {ctaLabel} <ArrowRight className="h-5 w-5" />
              </a>
            ) : (
              <Link to={ctaTo} className={btn}>
                {ctaLabel} <ArrowRight className="h-5 w-5" />
              </Link>
            )}
            {showPhone && (
              <a
                href="tel:306-881-0341"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:bg-white/10 text-white font-bold text-lg rounded-xl px-7 py-4 transition-colors"
              >
                <Phone className="h-5 w-5" /> (306) 881-0341
              </a>
            )}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
