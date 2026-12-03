import { SHOP_LINKS } from '../constants/shopLinks';
import React from 'react';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { Package, Truck, Recycle, Shield, CheckCircle, MapPin, ShoppingCart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
  {
    icon: Package,
    title: "Ink Cartridges",
    description: "High-quality ink cartridges for inkjet printers",
    brands: ["HP", "Canon", "Brother", "Epson"]
  },
  {
    icon: Package,
    title: "Toner Cartridges",
    description: "Premium toner for laser and multifunction printers",
    brands: ["Kyocera", "Lexmark", "HP", "Brother"]
  },
  {
    icon: Shield,
    title: "Drum Units",
    description: "Replacement drums for optimal print quality",
    brands: ["Kyocera", "Brother", "Lexmark", "Canon"]
  },
  {
    icon: Recycle,
    title: "Maintenance Kits",
    description: "Complete maintenance kits for printer longevity",
    brands: ["HP", "Lexmark", "Xerox", "Kyocera"]
  }
];

const brandShop: Record<string, string> = {
  Kyocera: SHOP_LINKS.kyocera, Lexmark: SHOP_LINKS.lexmark, HP: SHOP_LINKS.hpToner,
  Brother: SHOP_LINKS.brotherToner, Canon: SHOP_LINKS.canon, Xerox: SHOP_LINKS.xerox,
};

const brands = [
  {
    name: "Kyocera",
    description: "Genuine ECOSYS and TASKalfa toner"
  },
  {
    name: "Lexmark",
    description: "Genuine Lexmark cartridges"
  },
  {
    name: "HP",
    description: "LaserJet and OfficeJet supplies"
  },
  {
    name: "Brother",
    description: "Genuine Brother cartridges"
  },
  {
    name: "Canon",
    description: "Canon ink and toner products"
  },
  {
    name: "Xerox",
    description: "WorkCentre and production supplies"
  }
];

const services = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Free delivery on orders over $100"
  },
  {
    icon: ShoppingCart,
    title: "Bulk Ordering",
    description: "Order for your whole office"
  },
  {
    icon: Shield,
    title: "Genuine Supplies",
    description: "Authentic manufacturer ink and toner"
  }
];

export default function TonerSupplierReginaPage() {
  return (
    <>
      <PageHero
        eyebrow="Regina"
        title="Toner & Ink Supplies in Regina"
        subtitle="Complete selection of genuine ink cartridges, toner cartridges, and office supplies for all major printer brands. Competitive pricing with fast delivery."
        ctaLabel="Shop Online"
        ctaHref="https://shop.vonex.ca"
      />

    <div className="min-h-screen bg-gray-50">
      <section className="section-padding">
        <div className="container-custom">


          {/* Product Categories */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {products.map((product, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg card-hover text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-6">
                  <product.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{product.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                <p className="text-sm text-primary-600 font-semibold">
                  Brands: {product.brands.join(", ")}
                </p>
              </div>
            ))}
          </div>

          {/* Shop by Brand */}
          <div className="bg-white rounded-3xl p-12 shadow-lg mb-20">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Shop by Brand</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {brands.map((brand, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 text-center card-hover">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{brand.name}</h3>
                  <p className="text-gray-600 mb-6">{brand.description}</p>
                  <a
                    href={brandShop[brand.name] ?? SHOP_LINKS.all}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200 space-x-2"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span>Shop {brand.name}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {services.map((service, index) => (
              <div key={index} className="text-center bg-white rounded-2xl p-8 shadow-lg">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-6">
                  <service.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>

          {/* Why Choose Us */}
          <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-3xl p-12 mb-20">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Why Buy From Us?</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-primary-600 mr-4 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Genuine Products</h3>
                  <p className="text-gray-600">Authentic cartridges from all major brands</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-primary-600 mr-4 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Competitive Pricing</h3>
                  <p className="text-gray-600">Business pricing on request</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-primary-600 mr-4 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Fast Delivery</h3>
                  <p className="text-gray-600">Quick shipping in Saskatoon and Regina</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-primary-600 mr-4 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Expert Support</h3>
                  <p className="text-gray-600">Knowledgeable team to help you find the right products</p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}


          {/* Related Services */}
          <div className="mt-20 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">More Regina Services</h3>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/printer-repair-regina"
                className="bg-white border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-primary-600 hover:text-white transition-colors duration-200"
              >
                Printer Repair
              </Link>
              <Link
                to="/copier-service-regina"
                className="bg-white border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-primary-600 hover:text-white transition-colors duration-200"
              >
                Copier Service
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
      <CtaBand
        title="Ready to Order?"
        text="Shop our complete selection of toner, ink, and office supplies online or call us for personalized recommendations."
        ctaLabel="Shop Online"
        ctaHref="https://shop.vonex.ca"
      />
    </>
  );
}
