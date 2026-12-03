import React from 'react';
import PageHero from './PageHero';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, CheckCircle, Wrench, ShoppingCart, Star } from 'lucide-react';

const brands = [
  {
    name: "Kyocera",
    logo: "/Kyocera-logo.png",
    fallback: "KYOCERA",
    tag: "Authorized Dealer",
    tagColor: "bg-blue-100 text-blue-700",
    internalLink: "/kyocera-authorized-dealer-saskatoon",
    mpsLink: "/kyocera-managed-print-services-saskatoon",
    specialties: ["ECOSYS Series", "TASKalfa Series", "Nova Series", "Managed Print"],
  },
  {
    name: "Lexmark",
    logo: "/Lexmark-Logo.wine.png",
    fallback: "LEXMARK",
    tag: "Sales & Service",
    tagColor: "bg-primary-100 text-primary-700",
    internalLink: "/lexmark-printer-service-saskatoon",
    mpsLink: null,
    specialties: ["MS/MX Mono", "CS/CX Colour", "Genuine Supplies"],
  },
  {
    name: "HP",
    logo: "/640px-HP_logo_2012.svg.png",
    fallback: "hp",
    tag: "Authorized Dealer",
    tagColor: "bg-blue-100 text-blue-700",
    internalLink: "/hp-printer-service-saskatoon",
    mpsLink: null,
    specialties: ["LaserJet Series", "Color LaserJet", "PageWide"],
  },
  {
    name: "Brother",
    logo: "/Brother-logo.png",
    fallback: "brother",
    tag: "Preferred Partner",
    tagColor: "bg-green-100 text-green-700",
    internalLink: "/brother-printers-saskatoon",
    mpsLink: null,
    specialties: ["Small Business Lasers", "Label Printers", "Toner & Drums"],
  },
  {
    name: "Xerox",
    logo: "/Xerox-logo.jpg",
    fallback: "XEROX",
    tag: "Authorized Dealer",
    tagColor: "bg-primary-100 text-primary-700",
    internalLink: "/office-equipment",
    mpsLink: null,
    specialties: ["WorkCentre", "VersaLink", "AltaLink"],
  },
  {
    name: "Lenovo",
    logo: "/Lenovo-Logo.png",
    fallback: "lenovo",
    tag: "IT Services",
    tagColor: "bg-primary-100 text-primary-700",
    internalLink: "/it-managed-services",
    mpsLink: null,
    specialties: ["ThinkPad Laptops", "Desktops", "IT Support"],
  },
  {
    name: "Zebra",
    logo: "/Zebra-logo-2015-logotype.webp",
    fallback: "ZEBRA",
    tag: "Authorized Dealer",
    tagColor: "bg-gray-100 text-gray-700",
    internalLink: "/ink-toner",
    mpsLink: null,
    specialties: ["Labels", "Ribbons", "Printheads"],
  },
];

const trustPoints = [
  "We repair every major brand",
  "Genuine OEM parts and supplies",
  "Warranty-compliant service",
  "Same-business-day response for service clients",
];

export default function BrandsWeWorkWith() {
  return (
    <>

      {/* ── PAGE CONTENT ─────────────────────────────────────────────────── */}
      <div className="min-h-screen">
        <section className="bg-gray-50">

          <PageHero
            eyebrow="Sales, Service & Supplies"
            title="Printer & Copier Brands We Sell & Service"
            subtitle="Authorized dealer for Kyocera, HP, Xerox and Zebra. We also repair and supply Canon, Konica Minolta, Lexmark, Brother and more."
            ctaLabel="Book a Repair"
            ctaTo="/contact?service=priority-repairs#quote-form"
            points={trustPoints}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

            {/* ── KYOCERA FEATURED CARD ── */}
            <div className="group mb-12 rounded-2xl overflow-hidden border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-xl bg-gradient-to-r from-white to-blue-50">
              <div className="p-6 md:p-8 lg:p-10 flex flex-col lg:flex-row items-center gap-8">
                <div className="flex-shrink-0 w-32 h-24 bg-white rounded-xl flex items-center justify-center p-4 shadow-md group-hover:scale-105 transition-transform duration-300 border border-gray-200">
                  <img loading="lazy"
                    src="/Kyocera-logo.png"
                    alt="Kyocera"
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                      const parent = (e.target as HTMLImageElement).parentElement;
                      if (parent) parent.innerHTML = '<span class="text-red-600 font-black text-xl">KYOCERA</span>';
                    }}
                  />
                </div>
                <div className="flex-1 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
                    <Star className="h-3 w-3" />
                    Featured Partner
                  </div>
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-black text-gray-900 mb-2">
                    Kyocera ECOSYS — Our Featured Brand
                  </h2>
                  <p className="text-gray-600 text-sm md:text-base mb-4 max-w-2xl">
                    Authorized Kyocera dealer with genuine parts, local service, and full
                    ECOSYS & TASKalfa fleet support in Saskatoon and Regina.
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    {["ECOSYS Series", "TASKalfa Series", "Nova Series", "Managed Print"].map((s) => (
                      <span key={s} className="px-3 py-1 rounded-lg bg-gray-100 text-gray-700 text-xs font-medium">{s}</span>
                    ))}
                  </div>
                </div>
                {/* Two CTA buttons for Kyocera */}
                <div className="flex flex-col gap-3 flex-shrink-0">
                  <Link
                    to="/kyocera-authorized-dealer-saskatoon"
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap"
                  >
                    Authorized Dealer <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/kyocera-managed-print-services-saskatoon"
                    className="inline-flex items-center gap-2 bg-white border-2 border-blue-200 hover:border-blue-400 text-blue-600 px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap"
                  >
                    Managed Print <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* ── BRANDS GRID HEADER ── */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Brands We Work With</h2>
              <p className="text-gray-500">Sales, service and supplies by brand</p>
            </div>

            {/* ── BRANDS GRID ── */}
            <div className="grid md:grid-cols-2 gap-5 mb-16">
              {brands.map((brand, index) => (
                <div
                  key={index}
                  className="group relative rounded-xl border border-gray-200 hover:border-blue-400 bg-white transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md"
                >
                  <div className="relative flex items-center gap-5 p-5">
                    <div className="flex-shrink-0 w-16 h-12 bg-gray-100 rounded-lg flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-300">
                      <img loading="lazy"
                        src={brand.logo}
                        alt={brand.name}
                        className="max-w-full max-h-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                          const parent = (e.target as HTMLImageElement).parentElement;
                          if (parent) parent.innerHTML = `<span class="font-bold text-gray-700 text-xs">${brand.fallback}</span>`;
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="text-gray-900 font-bold text-lg">{brand.name}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${brand.tagColor}`}>
                          {brand.tag}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-x-2">
                        {brand.specialties.map((s, i) => (
                          <span key={s} className="text-xs text-gray-500">
                            {s}{i < brand.specialties.length - 1 ? ' ·' : ''}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex-shrink-0 flex gap-2">
                      {/* Kyocera gets a Managed Print button instead of generic Quote */}
                      {brand.mpsLink ? (
                        <Link
                          to={brand.mpsLink}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-semibold transition-colors"
                        >
                          <ShoppingCart className="h-3 w-3" /> MPS
                        </Link>
                      ) : (
                        <Link
                          to={brand.internalLink}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-700 text-xs font-semibold transition-colors"
                        >
                          <ShoppingCart className="h-3 w-3" /> Quote
                        </Link>
                      )}
                      <Link
                        to={brand.name === 'Kyocera' ? '/kyocera-authorized-dealer-saskatoon' : '/repairs'}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-semibold transition-colors"
                      >
                        <Wrench className="h-3 w-3" />
                        {brand.name === 'Kyocera' ? 'Dealer' : 'Repair'}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── WHY VONEX ── */}
            <div className="rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-sm">
              <div className="p-6 md:p-8 lg:p-10">
                <div className="text-center mb-10">
                  <p className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-2">Why Choose Vonex</p>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 mb-4">
                    One Partner for Every Printer in Your Office
                  </h2>
                  <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
                    Instead of juggling multiple vendors, Vonex handles sales, service, supplies,
                    and managed print for every major brand — under one roof, with one phone number.
                  </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10">
                  {[
                    { title: "Every Brand", desc: "One team repairs all major brands" },
                    { title: "Genuine OEM Parts",    desc: "Manufacturer parts and supplies" },
                    { title: "Same Business Day",    desc: "For service clients in Saskatoon" },
                    { title: "Saskatoon-Based", desc: "Local team serving Saskatoon, Regina and area" },
                  ].map((item) => (
                    <div key={item.title} className="text-center p-4 rounded-xl bg-gray-50">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <CheckCircle className="h-5 w-5 text-blue-600" />
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm md:text-base mb-1">{item.title}</h3>
                      <p className="text-gray-500 text-xs md:text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="tel:306-881-0341"
                    className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-sm md:text-base transition-all hover:scale-105 shadow-lg shadow-blue-600/30"
                  >
                    <Phone className="h-4 w-4 md:h-5 md:w-5" /> Call (306) 881-0341
                  </a>
                  <Link
                    to="/kyocera-managed-print-services-saskatoon"
                    className="inline-flex items-center justify-center gap-2 bg-white border-2 border-blue-200 hover:border-blue-400 text-blue-600 hover:text-blue-700 px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-sm md:text-base transition-all"
                  >
                    Kyocera Managed Print Services <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </section>
      </div>
    </>
  );
}