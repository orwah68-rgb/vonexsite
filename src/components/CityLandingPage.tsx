import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ChevronDown, MapPin } from 'lucide-react';
import PageHero from './PageHero';
import CtaBand from './CtaBand';
import QuickQuoteForm from './QuickQuoteForm';
import QuickAnswer from './QuickAnswer';

// Shared layout for the Saskatoon / Regina service pages. Each page passes
// its own copy so no two pages say the same thing.
export interface CityPageContent {
  city: string;
  formTitle?: string;
  relatedHeading?: string;
  quickAnswer?: { q: string; a: string };
  askLeaseEnd?: boolean;
  defaultService?: string;
  ctaUrl?: string; // external link for the main buttons (e.g. the online shop)
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaService: string;
  points: string[];
  intro: { heading: string; paragraphs: string[] };
  image?: { src: string; alt: string; width: number; height: number };
  cards: { title: string; text: string }[];
  cardsHeading: string;
  included: { heading: string; items: string[] };
  local: { heading: string; text: string; areas: string[] };
  faqs: { q: string; a: string }[];
  related: { label: string; to: string }[];
  formSource: string;
}

export default function CityLandingPage({ c }: { c: CityPageContent }) {
  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.title}
        subtitle={c.subtitle}
        ctaLabel={c.ctaLabel}
        ctaHref={c.ctaUrl ?? "#city-quote"}
        points={c.points}
      />

      {c.quickAnswer && <QuickAnswer question={c.quickAnswer.q}>{c.quickAnswer.a}</QuickAnswer>}

      <section className="py-16 bg-white">
        <div className="container-custom grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-5">{c.intro.heading}</h2>
            {c.intro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-lg text-gray-700 leading-relaxed mb-4">{p}</p>
            ))}
            {c.image && (
              <img src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} loading="lazy" className="w-full h-auto rounded-2xl mt-2" />
            )}
            <div className="mt-8 rounded-2xl bg-gray-50 border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{c.included.heading}</h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {c.included.items.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div id="city-quote" className="lg:sticky lg:top-32">
            <QuickQuoteForm source={c.formSource} askLeaseEnd={c.askLeaseEnd} defaultService={c.defaultService} title={c.formTitle ?? `Get a ${c.city} quote`} />
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">{c.cardsHeading}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {c.cards.map((card) => (
              <div key={card.title} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-custom grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-5 flex items-center gap-3">
              <MapPin className="h-7 w-7 text-primary-600" /> {c.local.heading}
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">{c.local.text}</p>
            <div className="flex flex-wrap gap-2">
              {c.local.areas.map((a) => (
                <span key={a} className="px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-semibold">{a}</span>
              ))}
            </div>
            <div className="mt-8">
              <p className="font-semibold text-gray-900 mb-3">{c.relatedHeading ?? `Related ${c.city} services`}</p>
              <ul className="space-y-2">
                {c.related.map((r) => (
                  <li key={r.to}>
                    <Link to={r.to} className="text-primary-700 font-semibold hover:underline">{r.label} →</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-5">Questions</h2>
            <div className="space-y-3">
              {c.faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-gray-200 bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold text-gray-900">
                    {f.q}
                    <ChevronDown className="h-5 w-5 text-primary-600 transition-transform group-open:rotate-180 flex-shrink-0" />
                  </summary>
                  <p className="px-5 pb-5 text-gray-600 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand ctaLabel={c.ctaLabel} ctaTo={`/contact?service=${c.ctaService}#quote-form`} ctaHref={c.ctaUrl} />
    </>
  );
}
