import React from 'react';
import PageHero from './PageHero';
import CtaBand from './CtaBand';
import { ShoppingCart, Wrench, Calendar, Recycle, Headphones, Truck, ArrowRight, Phone, Mail, MapPin, Settings, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
 
export default function Services() {
 
  const services = [
    {
      icon: Wrench,
      title: "Printer & Copier Repair",
      description: "Onsite repair for printers, copiers and multifunction devices from all major brands, with priority scheduling for service clients.",
      benefits: ["Same-business-day response in Saskatoon (service clients)", "Every major brand", "Genuine OEM parts", "Upfront quote before work starts"],
      cta: "Book a Repair",
      link: "/repairs",
      keywords: "priority printer repair Saskatoon"
    },
    {
      icon: ShoppingCart,
      title: "New & Refurbished Equipment",
      description: "New Kyocera and HP printers and copiers, plus fully rebuilt refurbished units that cost well below new.",
      benefits: ["Authorized Kyocera, HP, Xerox & Zebra dealer", "Delivery, setup & network install", "90-day warranty on refurbished units", "Trade-ins considered"],
      cta: "View Equipment",
      link: "/office-equipment",
      keywords: "office equipment sales Saskatchewan, printer sales Saskatoon"
    },
    {
      icon: Calendar,
      title: "Printer & Copier Rentals",
      description: "Flexible short-term and long-term printer rentals for events, projects, or seasonal business needs.",
      benefits: ["Daily, weekly or monthly rates", "Delivery & setup included", "Service included during rental", "Upgrade options available"],
      cta: "Rental Options",
      link: "/lease-rental",
      keywords: "printer rental Saskatoon, equipment leasing Saskatchewan"
    },
    {
      icon: Recycle,
      title: "Ink & Toner Supplies",
      description: "Genuine ink and toner for all major printer brands, available online at shop.vonex.ca or by phone.",
      benefits: ["Genuine OEM cartridges", "Automatic toner delivery for service clients", "Business ordering"],
      cta: "Shop Ink & Toner",
      link: "/ink-toner",
      keywords: "ink toner supplies Saskatoon, genuine cartridges Saskatchewan"
    },
    {
      icon: Headphones,
      title: "Managed Print Services",
      description: "One predictable monthly cost that covers your devices, toner, service and parts, with remote monitoring so problems get caught early.",
      benefits: ["Predictable monthly cost", "Remote monitoring", "Automatic toner delivery", "Priority service"],
      cta: "Managed Print Solutions",
      link: "/managed-print",
      keywords: "managed print services Saskatchewan, print cost reduction"
    },
    {
      icon: Truck,
      title: "Delivery, Setup & Training",
      description: "We deliver, install and network your equipment, then show your staff how to use it.",
      benefits: ["Local delivery in Saskatoon", "Professional installation", "Staff training included", "Network & scan-to-email setup"],
      cta: "Contact Us",
      link: "/contact",
      keywords: "Saskatchewan print services, province-wide printer support"
    }
  ];
 
  // Grouped subpage links — not in main nav but discoverable from Services
  const subpageGroups = [
    {
      heading: "Service by Brand",
      icon: Printer,
      color: "bg-white border-gray-200",
      iconColor: "text-primary-600",
      pages: [
        { label: "Kyocera Authorized Dealer", link: "/kyocera-authorized-dealer-saskatoon" },
        { label: "HP Printers", link: "/hp-printer-service-saskatoon" },
        { label: "Konica Minolta Copier Repair", link: "/konica-minolta-copier-repair" },
        { label: "Canon Printer & Copier Repair", link: "/canon-printer-repair" },
        { label: "Lexmark Printers", link: "/lexmark-printer-service-saskatoon" },
      ],
    },
    {
      heading: "Saskatoon",
      icon: MapPin,
      color: "bg-white border-gray-200",
      iconColor: "text-primary-600",
      pages: [
        { label: "Copier Leasing – Saskatoon", link: "/copier-leasing-saskatoon" },
        { label: "Printer Repair – Saskatoon", link: "/printer-repair-saskatoon" },
        { label: "Copier Service – Saskatoon", link: "/copier-service-saskatoon" },
        { label: "Managed Print – Saskatoon", link: "/managed-print-services-saskatoon" },
        { label: "Toner Supplier – Saskatoon", link: "/toner-supplier-saskatoon" },
      ],
    },
    {
      heading: "Regina",
      icon: MapPin,
      color: "bg-white border-gray-200",
      iconColor: "text-primary-600",
      pages: [
        { label: "Copier Leasing – Regina", link: "/copier-leasing-regina" },
        { label: "Printer Repair – Regina", link: "/printer-repair-regina" },
        { label: "Copier Service – Regina", link: "/copier-service-regina" },
        { label: "Managed Print – Regina", link: "/managed-print-services-regina" },
        { label: "Toner Supplier – Regina", link: "/toner-supplier-regina" },
      ],
    },
    {
      heading: "Plans & Equipment",
      icon: Settings,
      color: "bg-white border-gray-200",
      iconColor: "text-primary-600",
      pages: [
        { label: "Printer Maintenance Contracts", link: "/printer-maintenance-contract-saskatoon" },
        { label: "Kyocera Product Line-up", link: "/kyocera-products" },
        { label: "Used & Refurbished Copiers", link: "/used-copiers-saskatoon" },
        { label: "Switch to Vonex", link: "/switch-copier-provider" },
        { label: "Kyocera Managed Print", link: "/kyocera-managed-print-services-saskatoon" },
      ],
    },
  ];
 
  return (
    <>
      <PageHero
        eyebrow="Serving Saskatoon & Regina"
        title="Printer & Copier Services in Saskatoon & Regina"
        subtitle="Sales, leasing, repairs, supplies and managed print for Saskatoon and Regina businesses, handled by one local team based in Saskatoon."
      />

    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Main service cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white border border-gray-100 rounded-2xl p-8 card-hover shadow-lg group"
            >
              <div className="flex items-center mb-6">
                <div className="p-4 bg-primary-100 rounded-xl group-hover:bg-primary-600 transition-colors duration-300 shadow-md">
                  <service.icon className="h-7 w-7 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 ml-4">{service.title}</h2>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">{service.description}</p>
              
              <ul className="space-y-3 mb-8">
                {service.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                to={service.link}
                className="w-full bg-gray-50 hover:bg-primary-600 text-gray-700 hover:text-white py-3 px-6 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 group"
              >
                <span>{service.cta}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          ))}
        </div>
 
        {/* ── SUBPAGE LINKS SECTION ── */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              More Ways We Can Help
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Find service by brand, by city, or by contract type.
            </p>
          </div>
 
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subpageGroups.map((group, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border p-8 ${group.color}`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <group.icon className={`h-6 w-6 ${group.iconColor}`} />
                  <h3 className="text-xl font-bold text-gray-900">{group.heading}</h3>
                </div>
                <ul className="space-y-3">
                  {group.pages.map((page) => (
                    <li key={page.link}>
                      <Link
                        to={page.link}
                        className="flex items-center justify-between group/link text-gray-700 hover:text-primary-600 font-medium py-2 border-b border-gray-200/60 last:border-0 transition-colors duration-200"
                      >
                        <span>{page.label}</span>
                        <ArrowRight className="h-4 w-4 opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-1 transition-all duration-200 flex-shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
 
      </div>
    </section>
      <CtaBand title="Not Sure What You Need?" text="Call us or send a message and we'll point you to the right option." />
    </>
  );
}