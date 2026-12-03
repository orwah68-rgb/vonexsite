import React from 'react';
import { SHOP, SHOP_LINKS } from '../constants/shopLinks';
import { pageFaqs } from '../data/pageFaqs.js';
import { Link } from 'react-router-dom';
import {
  ShoppingCart, Truck, ShieldCheck, Tag, RefreshCw, ArrowRight, Search, Package,
  Printer, Droplets, Layers, Wrench, Barcode, Phone, ChevronDown, Check,
} from 'lucide-react';
import CtaBand from './CtaBand';

// Landing page for shop.vonex.ca. Every card in a row is the same size.
const brands = [
  { name: 'Kyocera', line: 'TK toner kits, drums & maintenance kits', href: SHOP_LINKS.kyocera },
  { name: 'HP', line: 'LaserJet toner cartridges', href: SHOP_LINKS.hpToner },
  { name: 'Canon', line: 'imageRUNNER, imageCLASS & PIXMA', href: SHOP_LINKS.canon },
  { name: 'Brother', line: 'TN toner cartridges', href: SHOP_LINKS.brotherToner },
  { name: 'Lexmark', line: 'Toner, imaging units & kits', href: SHOP_LINKS.lexmark },
  { name: 'Xerox', line: 'VersaLink, AltaLink & PrimeLink', href: SHOP_LINKS.xerox },
  { name: 'Konica Minolta', line: 'bizhub toner', href: SHOP_LINKS.konica },
  { name: 'Epson', line: 'Ink cartridges & bottles', href: SHOP_LINKS.epsonInk },
  { name: 'Samsung', line: 'Toner cartridges', href: SHOP_LINKS.samsung },
  { name: 'All brands →', line: "Can't see yours? Browse everything", href: SHOP_LINKS.all },
];

const categories = [
  { icon: Printer, href: SHOP_LINKS.toner, title: 'Toner Cartridges', text: 'Standard and high-yield toner for laser printers and copiers.' },
  { icon: Droplets, href: SHOP_LINKS.ink, title: 'Ink Cartridges', text: 'Black and colour ink for inkjet and business inkjet printers.' },
  { icon: Layers, href: SHOP_LINKS.drums, title: 'Drums & Imaging Units', text: 'Replace when prints show repeating marks or fading.' },
  { icon: Wrench, href: SHOP_LINKS.maintenance, title: 'Maintenance Kits & Fusers', text: 'Rollers, fusers and kits to keep high-volume machines running.' },
  { icon: Barcode, href: SHOP_LINKS.receiptPaper, title: 'Label & Receipt Supplies', text: 'Receipt paper, labels and ribbons for shipping and retail.' },
  { icon: Package, href: SHOP_LINKS.all, title: 'Office Supplies', text: 'Paper and everyday supplies, on the same order as your toner.' },
];

const faqs = pageFaqs['/ink-toner'];

export default function InkTonerSupplies() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="container-custom py-12 md:py-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-400/15 border border-cyan-400/40 rounded-full text-cyan-300 text-sm font-bold mb-6">
              <Truck className="h-4 w-4" /> Next-day delivery on most brands
            </div>
            <h1 className="text-4xl md:text-6xl font-black leading-tight mb-5">Genuine Ink & Toner, Delivered Next Day</h1>
            <p className="text-lg md:text-xl text-slate-200 leading-relaxed mb-7 max-w-xl">
              Order genuine cartridges for Kyocera, HP, Canon, Brother, Lexmark, Xerox and every other major brand
              at shop.vonex.ca — most arrive the next business day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <a
                href={SHOP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-primary-600 hover:bg-primary-500 text-white font-bold text-lg rounded-xl px-7 py-4 transition-colors"
              >
                <ShoppingCart className="h-5 w-5" /> Shop Now
              </a>
              <a
                href="tel:306-881-0341"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:bg-white/10 text-white font-bold text-lg rounded-xl px-7 py-4 transition-colors"
              >
                <Phone className="h-5 w-5" /> Find My Cartridge
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-slate-100 font-semibold">
              {['Genuine & compatible options', 'Business pricing', 'Order online any time'].map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-300" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden lg:block">
            <img loading="lazy"
              src="/toner-hero.webp"
              alt="Replacing a toner cartridge in an office copier"
              className="w-full rounded-2xl shadow-2xl object-cover aspect-[16/10]"
            />
          </div>
        </div>
      </section>

      {/* BENEFIT STRIP */}
      <section className="bg-white border-b border-gray-100">
        <div className="container-custom grid grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Truck, t: 'Next-day delivery', d: 'On most brands' },
            { icon: ShieldCheck, t: 'Genuine OEM', d: 'Plus compatible options' },
            { icon: Tag, t: 'Business pricing', d: 'Orders for the whole office' },
            { icon: RefreshCw, t: 'Auto-replenish', d: 'For managed print clients' },
          ].map((b) => (
            <div key={b.t} className="flex items-center gap-3 py-6 px-2">
              <div className="w-11 h-11 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                <b.icon className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <p className="font-bold text-gray-900 leading-tight">{b.t}</p>
                <p className="text-sm text-gray-500">{b.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BRANDS — one compact strip, not a catalogue */}
      <section className="py-14 bg-gray-50">
        <div className="container-custom max-w-5xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Every Major Brand, One Shop</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Genuine cartridges for the printers and copiers most offices use, plus lower-cost compatible options
            for many models. Pick your brand, or search the shop by printer model or cartridge number.
          </p>
          <ul className="flex flex-wrap justify-center gap-2">
            {brands.map((b) => (
              <li key={b.name}>
                <a
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={b.line}
                  className="inline-flex items-center rounded-full border border-gray-200 bg-white px-4 py-2 font-semibold text-gray-800 hover:border-primary-400 hover:text-primary-700 transition-colors"
                >
                  {b.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHAT WE STOCK */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">What You Can Order</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((c) => (
              <a key={c.title} href={c.href} target="_blank" rel="noopener noreferrer" className="group flex h-full items-start gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-6 hover:border-primary-400 hover:bg-white hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <c.icon className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{c.title}</h3>
                  <p className="text-gray-600 mt-1">{c.text}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 mt-2">
                    Shop now <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Find the Right Cartridge in 3 Steps</h2>
          <ol className="grid md:grid-cols-3 gap-5">
            {[
              { icon: Search, t: 'Find your model', d: 'Look on the front of the printer, or use the number printed on the old cartridge.' },
              { icon: ShoppingCart, t: 'Search the shop', d: 'Type the model or cartridge number at shop.vonex.ca and add it to your cart.' },
              { icon: Truck, t: 'Get it next day', d: 'Most brands arrive the next business day. Need help? Call and we\'ll order it for you.' },
            ].map((s, i) => (
              <li key={s.t} className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-9 h-9 rounded-full bg-primary-600 text-white font-black flex items-center justify-center">{i + 1}</span>
                  <s.icon className="h-5 w-5 text-primary-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{s.t}</h3>
                <p className="text-gray-600">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* MANAGED PRINT + FAQ */}
      <section className="py-16 bg-white">
        <div className="container-custom grid lg:grid-cols-2 gap-10 items-start">
          <div className="rounded-2xl bg-primary-50 border border-primary-100 p-8">
            <RefreshCw className="h-8 w-8 text-primary-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Rather never order toner again?</h2>
            <p className="text-gray-700 mb-5">
              With managed print, your printers tell us when toner is low and we ship the next cartridge automatically —
              along with service and parts on one monthly invoice.
            </p>
            <Link to="/managed-print" className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl px-6 py-3">
              How managed print works <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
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

      <CtaBand
        title="Running Low? Order Now"
        text="Genuine ink and toner for every major brand, with next-day delivery on most."
        ctaLabel="Shop at shop.vonex.ca"
        ctaHref={SHOP}
      />
    </>
  );
}
