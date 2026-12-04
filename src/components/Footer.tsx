import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Clock, ShoppingCart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Footer() {
  // The contact page shows hours in its own block; do not repeat them here.
  const showHours = useLocation().pathname.replace(/\/$/, '') !== '/contact';
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="mb-8">
              <img loading="lazy"
                src="/8-opt.webp"
                alt="Vonex Business Solutions"
                width={2318}
                height={794}
                className="block w-56 max-w-full h-auto"
              />
            </div>
            <p className="text-gray-300 mb-8 leading-relaxed text-lg">
              Vonex Business Solutions sells, leases, rents and repairs office printers and copiers, and supplies ink and toner, for businesses in Saskatoon and Regina.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/VonexBusinessSolutions?_rdc=2&_rdr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-xl hover:bg-primary-600 transition-colors duration-200 shadow-md"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://twitter.com/vonexbusiness" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-xl hover:bg-primary-600 transition-colors duration-200 shadow-md"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="https://www.linkedin.com/company/business-solu/?originalSubdomain=ca" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-xl hover:bg-primary-600 transition-colors duration-200 shadow-md"
                aria-label="Connect with us on LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8">Our Services</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors duration-200 text-lg">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/ink-toner" className="text-gray-300 hover:text-white transition-colors duration-200 text-lg">
                  Ink & Toner Supplies
                </Link>
              </li>
              <li>
                <Link to="/lease-rental" className="text-gray-300 hover:text-white transition-colors duration-200 text-lg">
                  Lease & Rental Programs
                </Link>
              </li>
              <li>
                <Link to="/repairs" className="text-gray-300 hover:text-white transition-colors duration-200 text-lg">
                  Printer Repairs
                </Link>
              </li>
              <li>
                <Link to="/managed-print" className="text-gray-300 hover:text-white transition-colors duration-200 text-lg">
                  Managed Print Services
                </Link>
              </li>
              <li>
                <Link to="/it-managed-services" className="text-gray-300 hover:text-white transition-colors duration-200 text-lg">
                  IT Managed Services
                </Link>
              </li>
              <li>
                <Link to="/office-equipment" className="text-gray-300 hover:text-white transition-colors duration-200 text-lg">
                  New Equipment
                </Link>
              </li>
              <li>
                <Link to="/used-copiers-saskatoon" className="text-gray-300 hover:text-white transition-colors duration-200 text-lg">
                  Used & Refurbished Copiers
                </Link>
              </li>
              <li>
                <Link to="/switch-copier-provider" className="text-gray-300 hover:text-white transition-colors duration-200 text-lg">
                  Switch to Vonex
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-300 hover:text-white transition-colors duration-200 text-lg">
                  Guides & Articles
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8">Office Supplies</h3>
            <ul className="space-y-4">
              <li>
                <a 
                  href="https://shop.vonex.ca/search?q=kyocera%20toner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-lg"
                >
                  Kyocera Toner
                </a>
              </li>
              <li>
                <a 
                  href="https://shop.vonex.ca/collections/hp-toner-canada"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-lg"
                >
                  HP Toner
                </a>
              </li>
              <li>
                <a 
                  href="https://shop.vonex.ca/collections/canon-supplies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-lg"
                >
                  Canon Cartridges
                </a>
              </li>
              <li>
                <a 
                  href="https://shop.vonex.ca/collections/original-lexmark-toner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-lg"
                >
                  Lexmark Supplies
                </a>
              </li>
              <li>
                <a 
                  href="https://shop.vonex.ca/collections/brother-toner-cartridges-canada"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-lg"
                >
                  Brother Toner
                </a>
              </li>
              <li>
                <a 
                  href="https://shop.vonex.ca/collections/konica-minolta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-lg"
                >
                  Konica Minolta Supplies
                </a>
              </li>
              <li>
                <a 
                  href="https://shop.vonex.ca/collections/xerox-toner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-lg"
                >
                  Xerox Supplies
                </a>
              </li>
            </ul>
            
            <div className="mt-8">
              <a 
                href="https://shop.vonex.ca" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Shop Online
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8">Contact Info</h3>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Phone className="h-6 w-6 text-primary-400 flex-shrink-0" />
                <div>
                  <a 
                    href="tel:306-881-0341" 
                    className="text-white font-semibold text-lg hover:text-primary-400 transition-colors duration-200 block"
                  >
                    (306) 881-0341
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 text-primary-400 flex-shrink-0 mt-1" />
                <div>
                  <a 
                    href="mailto:info@vonex.ca" 
                    className="text-white font-semibold hover:text-primary-400 transition-colors duration-200 block"
                  >
                    info@vonex.ca
                  </a>
                  <a 
                    href="mailto:sales@vonex.ca" 
                    className="text-white font-semibold hover:text-primary-400 transition-colors duration-200 block"
                  >
                    sales@vonex.ca
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-primary-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="text-white font-semibold">Vonex Business Solutions</div>
                  <div className="text-gray-400 text-sm">Unit 400 – 111 2nd Avenue South</div>
                  <div className="text-gray-400 text-sm">Saskatoon, SK S7K 1K6</div>
                </div>
              </div>
              
              {showHours && (<>
              <h4 className="font-bold text-white mb-3 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-primary-400" />
                Business Hours
              </h4>
              <div className="text-gray-300 space-y-1">
                <div>Monday – Friday: 8:00 AM – 5:00 PM</div>
                <div>Saturday – Sunday: Closed</div>
              </div>
              </>)}
            </div>
          </div>
        </div>

        {/* Local service links (internal links for Saskatoon & Regina pages) */}
        <div className="border-t border-gray-800 mt-16 pt-8 grid md:grid-cols-2 gap-6 text-sm">
          {[
            { city: 'Saskatoon', links: [
              ['Copier Leasing', '/copier-leasing-saskatoon'], ['Printer Repair', '/printer-repair-saskatoon'],
              ['Copier Service', '/copier-service-saskatoon'], ['Managed Print', '/managed-print-services-saskatoon'],
              ['Toner & Ink', '/toner-supplier-saskatoon'], ['Office Equipment', '/saskatoon-office-equipment'],
            ] },
            { city: 'Regina', links: [
              ['Copier Leasing', '/copier-leasing-regina'], ['Printer Repair', '/printer-repair-regina'],
              ['Copier Service', '/copier-service-regina'], ['Managed Print', '/managed-print-services-regina'],
              ['Toner & Ink', '/toner-supplier-regina'], ['Office Equipment', '/regina-office-equipment'],
            ] },
          ].map((c) => (
            <p key={c.city} className="text-gray-400 leading-relaxed">
              <span className="font-semibold text-gray-200">{c.city}: </span>
              {c.links.map(([label, to], i) => (
                <React.Fragment key={to}>
                  {i > 0 && <span className="text-gray-600"> · </span>}
                  <Link to={to} className="hover:text-white transition-colors">{label}</Link>
                </React.Fragment>
              ))}
            </p>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex justify-center items-center">
            <div className="text-gray-400 text-lg">
              © 2026 Vonex Business Solutions. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}