import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, Printer, Copy, Building2, Factory, CheckCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import QuickAnswer from '../components/QuickAnswer';
import FaqSection from '../components/FaqSection';
import { pageFaqs } from '../data/pageFaqs.js';

// Current Kyocera line-up, grouped the way an office would shop for it.
// Series names and paper sizes from Kyocera's product configurator
// (kyoceraconfigurator.com), checked 30 Sept 2026.
const CONFIG = 'https://kyoceraconfigurator.com/configure?model=';

type Series = { name: string; paper: string; model: string; img?: string; shop?: string; note?: string };

// Photos: Kyocera dealer images (in /public) and product photos from shop.vonex.ca.
const CDN = 'https://cdn.shopify.com/s/files/1/0824/2144/9009/files/';
const shopImg = (file: string) => `${CDN}${file}&width=600`;
const shopProduct = (handle: string) => `https://shop.vonex.ca/products/${handle}`;
type Group = { id: string; title: string; icon: React.ElementType; intro: string; bestFor: string; series: Series[] };

const groups: Group[] = [
  {
    id: 'colour-copiers',
    title: 'Colour Multifunction Copiers',
    icon: Copy,
    intro: 'Print, copy, scan and fax in colour. TASKalfa models handle larger paper and finishing; ECOSYS models are compact desktop units.',
    bestFor: 'Offices that print proposals, marketing material or anything in colour.',
    series: [
      { name: 'ECOSYS MA2101cwfx / MA2600cwx / MA2600cwfx', paper: 'Up to 8.5" × 14"', model: 'ECOSYS_MA2101cwfx_MA2600cwx_MA2600cwfx', img: shopImg('KYOCERA-27-PPM-Multifunction-Printer-Wireless-Vonex-47494255149361.jpg?v=1778385597'), shop: shopProduct('kyocera-27ppm-color-mfp-ma2600cwfx') },
      { name: 'TASKalfa MA4500ci · ECOSYS MA4000cifx / MA4000cix / MA3500cifx', paper: 'Up to 8.5" × 14"', model: 'TASKalfa_MA4500ci_ECOSYS_MA4000cifx_MA4000cix_MA3500cifx', img: '/kyocera-ma4500ci.webp' },
      { name: 'TASKalfa 308ci / 358ci / 408ci / 508ci', paper: 'Up to 8.5" × 14"', model: 'TASKalfa_308ci_358ci_408ci_508ci', img: '/kyocera-308ci.webp' },
      { name: 'ECOSYS M8124cidn / M8130cidn', paper: 'Up to 11" × 17"', model: 'ECOSYS_M8124cidn_M8130cidn', img: '/kyocera-m8124cidn.webp' },
      { name: 'TASKalfa MZ2501ci / MZ3501ci', paper: 'Up to 12" × 18"', model: 'TASKalfa_MZ2501ci_MZ3501ci', img: '/kyocera-mz2501ci.webp' },
      { name: 'TASKalfa MZ4001ci / MZ5001ci / MZ6001ci / MZ7001ci', paper: 'Up to 12" × 18"', model: 'TASKalfa_MZ4001ci_MZ5001ci_MZ6001ci_MZ7001ci', img: '/kyocera-mz4001ci.webp' },
      { name: 'TASKalfa MZ7500ci / MZ8500ci / MZ9500ci', paper: 'Up to 13" × 19.2"', model: 'TASKalfa_MZ7500ci_MZ8500ci_MZ9500ci', img: '/kyocera-mz9500ci.webp', note: 'New Nova Series: up to 80 ppm colour, AI-enabled scanning up to 300 images per minute.' },
    ],
  },
  {
    id: 'bw-copiers',
    title: 'Black & White Multifunction Copiers',
    icon: Building2,
    intro: 'Fast, low-cost black-and-white printing, copying and scanning, from desktop units for small teams to high-volume department copiers.',
    bestFor: 'Offices that mostly print and scan documents and want to keep cost per page down.',
    series: [
      { name: 'MA2000w', paper: 'Up to 8.5" × 14"', model: 'MA2000w', img: '/kyocera-ma2000w.webp' },
      { name: 'ECOSYS MA3500wfx / MA4000x / MA4000wfx / MA4000wifx', paper: 'Up to 8.5" × 14"', model: 'ECOSYS_MA3500wfx_MA4000x_MA4000wfx_MA4000wifx', img: '/kyocera-ma4000wifx.webp', shop: shopProduct('kyocera-42ppm-mono-mfp-ma4000wfx') },
      { name: 'ECOSYS MA4500ix / MA4500ifx / MA5500ifx / MA6000ifx', paper: 'Up to 8.5" × 14"', model: 'ECOSYS_MA4500ix_MA4500ifx_MA5500ifx_MA6000ifx', img: '/kyocera-ma4500ifx.webp' },
      { name: 'ECOSYS M3860idnf', paper: 'Up to 8.5" × 14"', model: 'ECOSYS_M3860idnf', img: '/kyocera-m3860idnf.webp' },
      { name: 'ECOSYS MZ3201ix', paper: 'Up to 11" × 17"', model: 'ECOSYS_MZ3201ix', img: '/kyocera-mz3201ix.webp' },
      { name: 'TASKalfa MZ3200i / MZ4000i', paper: 'Up to 11" × 17"', model: 'TASKalfa_MZ3200i_MZ4000i', img: '/kyocera-mz3200i.webp' },
      { name: 'TASKalfa MZ4001i / MZ5001i / MZ6001i / MZ7001i', paper: 'Up to 12" × 18"', model: 'TASKalfa_MZ4001i_MZ5001i_MZ6001i_MZ7001i', img: '/kyocera-mz4001i.webp' },
      { name: 'TASKalfa MZ7500i / MZ8500i / MZ9500i / MZ10500i', paper: 'Up to 13" × 19.2"', model: 'TASKalfa_MZ7500i_MZ8500i_MZ9500i_MZ10500i', img: '/kyocera-mz9500i.webp', note: 'New Nova Series: up to 105 ppm, AI-enabled scanning up to 300 images per minute.' },
    ],
  },
  {
    id: 'printers',
    title: 'Printers (Print Only)',
    icon: Printer,
    intro: 'Print-only ECOSYS printers built around long-life components, so the toner cartridge is often the only regular consumable.',
    bestFor: 'Individual desks, reception, warehouses and teams that only need to print.',
    series: [
      { name: 'Colour · ECOSYS PA2101cwx / PA2600cwx', paper: 'Up to 8.5" × 14"', model: 'ECOSYS_PA2101cwx_PA2600cwx', img: shopImg('KYOCERA-PA2101CWX-Color-Printer-22-PPM-A4-Vonex-47494255444273.jpg?v=1778385597'), shop: shopProduct('kyocera-22ppm-color-printer-pa2101cwfx') },
      { name: 'Colour · TASKalfa PA4500ci · ECOSYS PA3500cx / PA4000cx', paper: 'Up to 8.5" × 14"', model: 'TASKalfa_PA4500ci_ECOSYS_PA3500cx_PA4000cx', img: shopImg('Kyocera-37-PPM-Color-Printer-Legal-Letter-Size-Ethernet-USB-Vonex-47494254821681.jpg?v=1778385611'), shop: shopProduct('kyocera-37ppm-color-printer-pa3500cx') },
      { name: 'Colour · ECOSYS P8060cdn', paper: 'Up to 12" × 18"', model: 'ECOSYS_P8060cdn', img: '/kyocera-p8060cdn.webp' },
      { name: 'B&W · ECOSYS PA3500wx / PA4000wx', paper: 'Up to 8.5" × 14"', model: 'ECOSYS_PA3500wx_PA4000wx', img: '/kyocera-pa4000wx.webp' },
      { name: 'B&W · ECOSYS PA4500x / PA5000x / PA5500x / PA6000x', paper: 'Up to 8.5" × 14"', model: 'ECOSYS_PA4500x_PA5000x_PA5500x_PA6000x', img: '/kyocera-pa6000x.webp', shop: shopProduct('kyocera-printer-pa5500x') },
      { name: 'B&W · ECOSYS P4060dn', paper: 'Up to 12" × 18"', model: 'ECOSYS_P4060dn', img: '/kyocera-p4060dn.webp' },
      { name: 'B&W · ECOSYS PZ7000ix', paper: 'Up to 12" × 18"', model: 'ECOSYS_PZ7000ix' },
    ],
  },
  {
    id: 'production',
    title: 'Production Printers',
    icon: Factory,
    intro: 'High-speed inkjet production systems for print rooms, schools and businesses that print large volumes in-house.',
    bestFor: 'In-house print shops and very high monthly volumes.',
    series: [
      { name: 'TASKalfa Pro 15000c (colour)', paper: 'Up to 13" × 19"', model: 'TASKalfa_Pro_15000c', img: '/kyocera-pro15000c.webp' },
      { name: 'TASKalfa Pro 15000b (black & white)', paper: 'Up to 13" × 19"', model: 'TASKalfa_Pro_15000b', img: '/kyocera-pro15000b.webp' },
    ],
  },
];

export default function KyoceraProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="ECOSYS & TASKalfa"
        title="Kyocera Printers & Copiers"
        subtitle="The full current Kyocera line-up, from desktop ECOSYS printers to TASKalfa department copiers. Buy, lease or rent through Vonex, with delivery, setup and local service in Saskatoon and Regina."
        ctaLabel="Get a Kyocera Quote"
        ctaTo="/contact?service=printer-sales#quote-form"
        points={['Buy, lease or rent', '36, 48 or 60 month leases', 'Installed & set up', 'Serviced locally']}
      />

      <QuickAnswer question="Which Kyocera printer or copier is right for my office?">
        For a few people who print letter and legal size, an ECOSYS desktop printer or multifunction is usually enough.
        For a busy team that copies, scans and needs 11" × 17" paper, choose a TASKalfa copier. Colour models cost a
        little more to run than black-and-white. Tell us your team size and monthly volume and we will recommend a model.
      </QuickAnswer>

      {/* Jump links */}
      <section className="bg-white border-b border-gray-100">
        <div className="container-custom py-6 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-800 hover:border-primary-400 hover:text-primary-700">
              {g.title}
            </a>
          ))}
        </div>
      </section>

      {groups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`py-14 ${gi % 2 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="container-custom">
            <div className="flex items-start gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                <g.icon className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{g.title}</h2>
                <p className="text-lg text-gray-600 max-w-3xl">{g.intro}</p>
                <p className="mt-2 text-sm font-semibold text-primary-700">Best for: {g.bestFor}</p>
              </div>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {g.series.map((s) => (
                <li key={s.model} className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
                  <div className="aspect-[4/3] bg-white border-b border-gray-100 flex items-center justify-center">
                    {s.img ? (
                      <img
                        src={s.img}
                        alt={`Kyocera ${s.name.replace(/^(Colour|B&W) · /, '')}`}
                        width={600}
                        height={450}
                        loading="lazy"
                        className="h-full w-full object-contain p-3"
                      />
                    ) : (
                      <g.icon className="h-14 w-14 text-gray-200" aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-bold text-gray-900 leading-snug">{s.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">Paper size: {s.paper}</p>
                    {s.note && <p className="text-sm text-primary-700 font-medium mt-2">{s.note}</p>}
                    <div className="mt-auto pt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
                      <Link to={`/contact?service=printer-sales&model=${encodeURIComponent(s.name.replace(/^(Colour|B&W) · /, ''))}#quote-form`} className="inline-flex items-center gap-1 text-primary-700 hover:underline">
                        Get a quote <ArrowRight className="h-4 w-4" />
                      </Link>
                      {s.shop && (
                        <a href={s.shop} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary-700 hover:underline">
                          Buy online <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a href={`${CONFIG}${s.model}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gray-600 hover:text-primary-700">
                        Options & specs <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* What's included */}
      <section className="py-14 bg-white">
        <div className="container-custom max-w-5xl">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Every Kyocera from Vonex Includes</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {[
              'Delivery and installation at your office',
              'Network, scan-to-email and driver setup',
              'Staff training on the new device',
              'Full Kyocera manufacturer warranty',
              'Local service',
              'Genuine Kyocera toner, automatic on managed plans',
            ].map((t) => (
              <li key={t} className="flex items-start gap-2 text-gray-700">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" /> {t}
              </li>
            ))}
          </ul>
          <p className="text-center text-sm text-gray-500 mt-8">
            “Options & specs” opens Kyocera’s official product configurator, where you can see the finishers, paper trays
            and other options for each model.
          </p>
        </div>
      </section>

      <FaqSection faqs={pageFaqs['/kyocera-products']} title="Kyocera Questions" bg="bg-gray-50" />

      <CtaBand
        title="Not Sure Which Model?"
        text="Tell us how many people print, roughly how much, and whether you need colour or 11 × 17. We’ll recommend a Kyocera and send a written quote to buy, lease or rent."
        ctaLabel="Get a Kyocera Quote"
        ctaTo="/contact?service=printer-sales#quote-form"
      />
    </>
  );
}
