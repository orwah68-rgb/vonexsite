import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, ChevronDown, ShoppingCart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

type NavLink = { path: string; label: string; note?: string };
type NavGroup = { label: string; path?: string; links?: NavLink[]; sections?: { heading: string; links: NavLink[] }[] };

// Main navigation. Managed print, Kyocera and HP are featured; every other
// service and brand stays one click away.
// Same simple menu as the original vonex.ca: Home · Services ▾ · Kyocera ·
// Brands · About · Contact. City, brand and other pages are reached through
// in-page links, the Services page and the footer.
const NAV: NavGroup[] = [
  { label: 'Home', path: '/' },
  {
    label: 'Services',
    links: [
      { path: '/services', label: 'All Services' },
      { path: '/ink-toner', label: 'Ink & Toner Supplies' },
      { path: '/lease-rental', label: 'Lease & Rental' },
      { path: '/repairs', label: 'Repairs' },
      { path: '/managed-print', label: 'Managed Print Services' },
      { path: '/office-equipment', label: 'New & Used Equipment' },
      { path: '/it-managed-services', label: 'IT Managed Services' },
    ],
  },
  { label: 'Products', path: '/kyocera-products' },
  { label: 'Kyocera', path: '/kyocera-authorized-dealer-saskatoon' },
  { label: 'Brands', path: '/brands' },
  { label: 'About', path: '/about' },
];

const allPaths = (g: NavGroup) =>
  g.path ? [g.path] : [...(g.links || []), ...(g.sections || []).flatMap((s) => s.links)].map((l) => l.path);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Publish the header's height as a CSS variable so page content always
  // starts just below the fixed header, at any screen size.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const setHeight = () => {
      const bar = el.firstElementChild as HTMLElement | null;
      const h = (bar || el).getBoundingClientRect().height;
      document.documentElement.style.setProperty('--header-h', `${Math.round(h)}px`);
    };
    setHeight();
    const ro = new ResizeObserver(setHeight);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenGroup(null);
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen || openGroup) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen, openGroup]);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenGroup(null);
    setMobileGroup(null);
  }, [location]);

  const hover = (label: string | null) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (label) setOpenGroup(label);
    else closeTimer.current = setTimeout(() => setOpenGroup(null), 150);
  };

  const isActive = (g: NavGroup) => allPaths(g).includes(location.pathname);
  const topClass = (active: boolean) =>
    `flex items-center gap-1 whitespace-nowrap font-medium px-2.5 py-2 rounded-lg text-[15px] transition-colors duration-200 ${
      active ? 'text-primary-700 bg-primary-50' : 'text-gray-700 hover:text-primary-700 hover:bg-gray-50'
    }`;

  const dropLink = (l: NavLink) => (
    <Link
      key={l.path + l.label}
      to={l.path}
      className={`block px-3 py-2 rounded-lg transition-colors duration-150 ${
        location.pathname === l.path ? 'bg-primary-50 text-primary-700' : 'text-gray-800 hover:bg-primary-50 hover:text-primary-700'
      }`}
    >
      <span className="font-semibold text-sm">{l.label}</span>
      {l.note && <span className="block text-xs text-gray-500 mt-0.5">{l.note}</span>}
    </Link>
  );

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white shadow-md'
      }`}
    >
      <div className="container-custom">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center" aria-label="Vonex Business Solutions home">
            <img src="/6-copy-copy-opt.webp" alt="Vonex Business Solutions" className="h-12 lg:h-14 w-auto object-contain" loading="eager" />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main">
            {NAV.map((g) =>
              g.path ? (
                <Link key={g.label} to={g.path} className={topClass(isActive(g))}>
                  {g.label}
                </Link>
              ) : (
                <div key={g.label} className="relative" onMouseEnter={() => hover(g.label)} onMouseLeave={() => hover(null)}>
                  <button
                    className={topClass(isActive(g))}
                    aria-expanded={openGroup === g.label}
                    aria-haspopup="true"
                    onClick={() => setOpenGroup(openGroup === g.label ? null : g.label)}
                  >
                    {g.label}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openGroup === g.label ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    className={`absolute top-full left-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 p-3 transition-all duration-200 ${
                      g.sections ? 'w-[440px] grid grid-cols-2 gap-2' : 'w-72'
                    } ${openGroup === g.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2 pointer-events-none'}`}
                  >
                    {g.links && g.links.map(dropLink)}
                    {g.sections &&
                      g.sections.map((sec) => (
                        <div key={sec.heading}>
                          <p className="px-3 pt-1 pb-2 text-xs font-bold uppercase tracking-wider text-primary-700">{sec.heading}</p>
                          {sec.links.map(dropLink)}
                        </div>
                      ))}
                  </div>
                </div>
              )
            )}
            <Link to="/contact" className={topClass(location.pathname === '/contact')}>
              Contact
            </Link>
          </nav>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-1">
            <a
              href="https://shop.vonex.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 whitespace-nowrap text-gray-700 hover:text-primary-700 font-medium px-2 py-2 rounded-lg text-sm"
              aria-label="Shop ink and toner online"
            >
              <ShoppingCart className="h-4 w-4" /> <span>Shop</span>
            </a>
            <a href="tel:306-881-0341" className="flex items-center gap-1 whitespace-nowrap text-gray-800 hover:text-primary-700 font-semibold px-2 py-2 rounded-lg text-sm">
              <Phone className="h-4 w-4" /> (306) 881-0341
            </a>
            <Link to="/contact#quote-form" className="whitespace-nowrap bg-primary-600 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-primary-700 transition-colors">
              Get Quote
            </Link>
          </div>

          {/* Mobile: call + menu */}
          <div className="flex lg:hidden items-center gap-1">
            <a href="tel:306-881-0341" className="p-3 rounded-lg text-primary-700 hover:bg-gray-100" aria-label="Call (306) 881-0341">
              <Phone className="h-5 w-5" />
            </a>
            <button
              className="p-3 rounded-lg hover:bg-gray-100 active:bg-gray-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden w-full bg-white border-t border-gray-200 shadow-xl overflow-y-auto max-h-[80vh]">
          <nav className="px-4 pt-3 pb-20 flex flex-col" aria-label="Mobile">
            {NAV.map((g) =>
              g.path ? (
                <Link key={g.label} to={g.path} className="py-3 px-3 text-lg font-semibold text-gray-800 border-b border-gray-100">
                  {g.label}
                </Link>
              ) : (
                <div key={g.label} className="border-b border-gray-100">
                  <button
                    className="w-full flex items-center justify-between py-3 px-3 text-lg font-semibold text-gray-800"
                    onClick={() => setMobileGroup(mobileGroup === g.label ? null : g.label)}
                    aria-expanded={mobileGroup === g.label}
                  >
                    {g.label}
                    <ChevronDown className={`h-5 w-5 transition-transform ${mobileGroup === g.label ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileGroup === g.label && (
                    <div className="pb-3 pl-3">
                      {g.links && g.links.map((l) => (
                        <Link key={l.path + l.label} to={l.path} className="block py-2 px-3 text-gray-700 hover:text-primary-700">
                          {l.label}
                        </Link>
                      ))}
                      {g.sections && g.sections.map((sec) => (
                        <div key={sec.heading} className="mb-2">
                          <p className="px-3 pt-2 pb-1 text-xs font-bold uppercase tracking-wider text-primary-700">{sec.heading}</p>
                          {sec.links.map((l) => (
                            <Link key={l.path + l.label} to={l.path} className="block py-2 px-3 text-gray-700 hover:text-primary-700">
                              {l.label}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            )}
            <Link to="/contact" className="py-3 px-3 text-lg font-semibold text-gray-800 border-b border-gray-100">Contact</Link>
            <div className="pt-4 space-y-2">
              <a href="https://shop.vonex.ca" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-3 px-3 text-gray-700">
                <ShoppingCart className="h-5 w-5" /> Shop Ink & Toner Online
              </a>
              <a href="tel:306-881-0341" className="flex items-center gap-2 py-3 px-3 text-gray-800 font-semibold">
                <Phone className="h-5 w-5" /> (306) 881-0341
              </a>
              <Link to="/contact#quote-form" className="block text-center bg-primary-600 text-white font-bold rounded-xl py-4">
                Get a Free Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
