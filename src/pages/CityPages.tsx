import React from 'react';
import { pageFaqs } from '../data/pageFaqs.js';
import CityLandingPage, { CityPageContent } from '../components/CityLandingPage';

const copierLeasingSaskatoon: CityPageContent = {
  city: 'Saskatoon',
  eyebrow: 'Saskatoon · Leasing & Rentals',
  title: 'Copier & Printer Leasing in Saskatoon',
  subtitle:
    'Lease a new Kyocera or HP copier, printer or multifunction device, delivered and set up by our Saskatoon team — with local service when you need it.',
  ctaLabel: 'Get a Saskatoon Lease Quote',
  ctaService: 'equipment-lease',
  points: ['36, 48 or 60 month leases', '36, 48 or 60 month terms', 'Delivery & setup in Saskatoon', 'Same business day for service clients'],
  intro: {
    heading: 'Leasing a copier in Saskatoon, done locally',
    paragraphs: [
      'Our office is at 111 2nd Avenue South in downtown Saskatoon, and our technicians work out of the city. When you lease from Vonex, the people who quote your copier are the same people who deliver it, connect it to your network and come back when it needs service.',
      'We lease new Kyocera ECOSYS printers and TASKalfa copiers, and HP LaserJet devices, sized to how much your office actually prints. You get a written quote with the monthly payment and exactly what is included before you sign.',
    ],
  },
  included: {
    heading: 'Every Saskatoon lease includes',
    items: [
      'Delivery and installation at your office',
      'Network, scan-to-email and driver setup',
      'Staff training on the new device',
      'Local service from Saskatoon technicians',
      'Genuine toner — automatic on managed plans',
      'Upgrade options at the end of the term',
    ],
  },
  cardsHeading: 'Which lease fits your office?',
  cards: [
    { title: 'Compact printer or MFP', text: 'For small offices and home-based businesses. A Kyocera ECOSYS or HP LaserJet that prints, copies and scans, on a low monthly payment.' },
    { title: 'Workgroup copier', text: 'For busy teams of 10–50. A TASKalfa copier with fast scanning, large paper trays, stapling and colour options.' },
    { title: 'Short-term rental', text: 'For audits, elections, events or a temporary site. Rent by the day, week or month with delivery in Saskatoon.' },
  ],
  local: {
    heading: 'Serving Saskatoon and area',
    text: 'We lease and service equipment for offices across Saskatoon and nearby communities. Service clients in Saskatoon get same-business-day response.',
    areas: ['Downtown', 'Stonebridge', 'North Industrial', 'University area', 'Warman', 'Martensville', 'Osler', 'Clavet'],
  },
  faqs: pageFaqs['/copier-leasing-saskatoon'],
  related: [
    { label: 'Printer repair in Saskatoon', to: '/printer-repair-saskatoon' },
    { label: 'Copier service in Saskatoon', to: '/copier-service-saskatoon' },
    { label: 'Kyocera managed print in Saskatoon', to: '/kyocera-managed-print-services-saskatoon' },
  ],
  formSource: 'Copier leasing Saskatoon page',
};

const copierLeasingRegina: CityPageContent = {
  city: 'Regina',
  eyebrow: 'Regina · Leasing & Rentals',
  title: 'Copier & Printer Leasing in Regina',
  subtitle:
    'Lease a new Kyocera or HP copier, printer or multifunction device for your Regina office, delivered, installed and serviced by Vonex.',
  ctaLabel: 'Get a Regina Lease Quote',
  ctaService: 'equipment-lease',
  points: ['36, 48 or 60 month leases', '36, 48 or 60 month terms', 'Delivery & install in Regina', 'Scheduled & priority service'],
  intro: {
    heading: 'Copier leasing for Regina businesses',
    paragraphs: [
      'Regina offices lease Kyocera ECOSYS printers, TASKalfa copiers and HP LaserJet devices from Vonex. We recommend the right machine for your print volume, deliver it to your Regina office, set it up on your network and train your staff.',
      'Every quote is in writing, with the monthly payment and what is included, so there are no surprises. Add a managed print plan and service, parts and toner go on the same monthly invoice.',
    ],
  },
  included: {
    heading: 'Every Regina lease includes',
    items: [
      'Delivery and installation in Regina',
      'Network, scan-to-email and driver setup',
      'Staff training on the new device',
      'Scheduled and priority service visits',
      'Genuine toner shipped to your office',
      'Upgrade options at the end of the term',
    ],
  },
  cardsHeading: 'Popular leases for Regina offices',
  cards: [
    { title: 'Compact printer or MFP', text: 'A Kyocera ECOSYS or HP LaserJet for smaller offices — print, copy and scan on a low monthly payment.' },
    { title: 'Workgroup copier', text: 'A TASKalfa copier for busy departments, with fast scanning, large paper capacity and finishing options.' },
    { title: 'Managed print plan', text: 'Lease plus service, parts and automatic toner on one invoice, with remote monitoring of your devices.' },
  ],
  local: {
    heading: 'Serving Regina and area',
    text: 'We lease, deliver and service equipment for offices across Regina. When you call, we give you a clear service time for your location.',
    areas: ['Downtown', 'Harbour Landing', 'East Regina', 'North Central', 'Industrial areas'],
  },
  faqs: pageFaqs['/copier-leasing-regina'],
  related: [
    { label: 'Managed print services in Regina', to: '/managed-print-services-regina' },
    { label: 'Copier service in Regina', to: '/copier-service-regina' },
    { label: 'Printer repair in Regina', to: '/printer-repair-regina' },
    { label: 'Toner supplier in Regina', to: '/toner-supplier-regina' },
  ],
  formSource: 'Copier leasing Regina page',
};

const managedPrintRegina: CityPageContent = {
  city: 'Regina',
  eyebrow: 'Regina · Managed Print Services',
  title: 'Managed Print Services in Regina',
  subtitle:
    'One predictable monthly cost for your printers and copiers — equipment, toner, parts and service — for Regina offices, with Kyocera and HP equipment.',
  ctaLabel: 'Book a Free Print Assessment',
  ctaService: 'managed-print',
  points: ['One monthly invoice', 'Automatic toner delivery', 'Remote monitoring', 'Kyocera & HP equipment'],
  intro: {
    heading: 'Managed print for Regina businesses',
    paragraphs: [
      'Most Regina offices we talk to buy toner from one place, pay repair bills to another and replace printers when they die. Managed print replaces all of that with one plan: we supply the right devices, monitor them remotely, ship toner before you run out and fix them when something goes wrong.',
      'It starts with a free print assessment. We look at the devices you have, what you print and what you spend, and give you a written comparison with a managed plan. If your current setup is already good value, we will tell you.',
    ],
  },
  included: {
    heading: 'A Regina managed print plan covers',
    items: [
      'Kyocera or HP devices sized to your volume',
      'Genuine toner shipped automatically',
      'Repairs, parts and labour',
      'Scheduled preventive maintenance',
      'Usage reports by device or department',
      'Secure print release for confidential documents',
    ],
  },
  cardsHeading: 'Who uses managed print in Regina',
  cards: [
    { title: 'Professional offices', text: 'Law, accounting and insurance offices that print constantly and need confidential documents kept out of shared trays.' },
    { title: 'Clinics', text: 'Medical, dental and physio clinics that need reliable printing for requisitions and forms, and secure release for patient documents.' },
    { title: 'Multi-location businesses', text: 'Companies with sites in Regina and Saskatoon that want one vendor, one contract and one invoice for every printer.' },
  ],
  local: {
    heading: 'Managed print across Regina',
    text: 'We support managed print clients throughout Regina and area with remote monitoring, automatic toner and scheduled and priority service visits.',
    areas: ['Downtown', 'Harbour Landing', 'East Regina', 'North Central'],
  },
  faqs: pageFaqs['/managed-print-services-regina'],
  related: [
    { label: 'Copier leasing in Regina', to: '/copier-leasing-regina' },
    { label: 'Copier service in Regina', to: '/copier-service-regina' },
    { label: 'Toner supplier in Regina', to: '/toner-supplier-regina' },
    { label: 'Managed print services overview', to: '/managed-print' },
  ],
  formSource: 'Managed print Regina page',
};

const managedPrintSaskatoon: CityPageContent = {
  city: 'Saskatoon',
  eyebrow: 'Saskatoon · Kyocera & HP Managed Print',
  title: 'Managed Print Services in Saskatoon',
  subtitle:
    'Your printers, toner, repairs and parts on one predictable monthly invoice, looked after by our Saskatoon team with same-business-day service.',
  ctaLabel: 'Book a Free Print Assessment',
  ctaService: 'managed-print',
  points: ['One monthly invoice', 'Toner shipped automatically', 'Same-business-day service', 'Kyocera & HP equipment'],
  intro: {
    heading: 'Stop managing your printers yourself',
    paragraphs: [
      'In a lot of Saskatoon offices, someone ends up being the unofficial printer person: ordering toner, calling for repairs and chasing invoices. Managed print hands that job to us. We monitor your devices remotely, ship toner before it runs out and send a technician from across town when something breaks.',
      'We start with a free print assessment of the devices you have, what you print and what you spend. You get a written comparison with a managed plan, and if your current setup is already good value, we will say so.',
    ],
  },
  included: {
    heading: 'A Saskatoon managed print plan covers',
    items: [
      'Kyocera or HP devices sized to your volume',
      'Genuine toner shipped automatically',
      'Repairs, parts and labour',
      'Same-business-day service response',
      'Usage reports by device or department',
      'Secure print release for confidential documents',
    ],
  },
  cardsHeading: 'Who uses managed print in Saskatoon',
  cards: [
    { title: 'Offices of 5 to 50 people', text: 'Teams that print every day and are tired of toner runs, surprise repair bills and too many desktop printers.' },
    { title: 'Clinics and professional offices', text: 'Medical, dental, legal and accounting offices that need reliable printing and secure release for confidential documents.' },
    { title: 'Growing businesses', text: 'Companies adding staff or locations that want one vendor and one invoice for every printer, in Saskatoon and Regina.' },
  ],
  local: {
    heading: 'Managed print across Saskatoon',
    text: 'Our office and technicians are in downtown Saskatoon, so managed print clients across the city get same-business-day response.',
    areas: ['Downtown', 'Stonebridge', 'North Industrial', 'University area', 'Warman', 'Martensville'],
  },
  faqs: pageFaqs['/managed-print-services-saskatoon'],
  related: [
    { label: 'Copier leasing in Saskatoon', to: '/copier-leasing-saskatoon' },
    { label: 'Kyocera managed print in Saskatoon', to: '/kyocera-managed-print-services-saskatoon' },
    { label: 'Toner supplier in Saskatoon', to: '/toner-supplier-saskatoon' },
    { label: 'Managed print services overview', to: '/managed-print' },
  ],
  formSource: 'Managed print Saskatoon page',
};

const tonerSaskatoon: CityPageContent = {
  city: 'Saskatoon',
  eyebrow: 'Saskatoon · Genuine Ink & Toner',
  title: 'Toner & Ink Supplier in Saskatoon',
  subtitle:
    'Genuine toner and ink for Kyocera, HP, Canon, Brother, Lexmark, Xerox and more, delivered next day for most brands. Order online at shop.vonex.ca or call us.',
  ctaLabel: 'Shop Toner Online',
  ctaService: 'supplies',
  ctaUrl: 'https://shop.vonex.ca',
  points: ['Genuine OEM cartridges', 'Next-day delivery, most brands', 'Order online or by phone', 'One supplier for your office'],
  intro: {
    heading: 'Toner for Saskatoon offices, without the runaround',
    paragraphs: [
      'Running out of toner always seems to happen on a busy day. We keep genuine cartridges for the printers and copiers most Saskatoon offices use, and most brands are available for next-day delivery.',
      'Order online at shop.vonex.ca by printer model or cartridge number, or call us and we will find the right one. Businesses that order regularly can move to a managed print plan so toner ships automatically.',
    ],
  },
  included: {
    heading: 'What you can order',
    items: [
      'Black and colour toner cartridges',
      'Ink cartridges for business inkjets',
      'Drum units and imaging units',
      'Waste toner boxes',
      'Maintenance kits and fusers',
      'Paper and office supplies',
    ],
  },
  cardsHeading: 'Three ways to order',
  cards: [
    { title: 'Online', text: 'Search shop.vonex.ca by printer model or the number on your old cartridge, and check out in a few minutes.' },
    { title: 'By phone', text: 'Call (306) 881-0341 with your printer model and we will confirm the cartridge, price and delivery.' },
    { title: 'Automatically', text: 'On a managed print plan we monitor your printers and ship toner before you run out.' },
  ],
  local: {
    heading: 'Delivered across Saskatoon',
    text: 'We deliver toner and supplies to businesses across Saskatoon and nearby communities.',
    areas: ['Downtown', 'Stonebridge', 'North Industrial', 'University area', 'Warman', 'Martensville'],
  },
  faqs: pageFaqs['/toner-supplier-saskatoon'],
  related: [
    { label: 'Shop ink & toner', to: '/ink-toner' },
    { label: 'Managed print in Saskatoon', to: '/managed-print-services-saskatoon' },
    { label: 'Printer repair in Saskatoon', to: '/printer-repair-saskatoon' },
  ],
  formTitle: 'Need help finding toner?',
  defaultService: 'Managed print / toner',
  formSource: 'Toner Saskatoon page',
};

const officeEquipmentSaskatoon: CityPageContent = {
  city: 'Saskatoon',
  eyebrow: 'Saskatoon · Office Printing',
  title: 'Office Printers & Copiers in Saskatoon',
  subtitle:
    'Repair, lease, rental, new and refurbished equipment, and managed print from one local Saskatoon team.',
  ctaLabel: 'Get a Saskatoon Quote',
  ctaService: 'equipment-lease',
  points: ['Repair for all major brands', 'Lease 36, 48 or 60 months', 'New & refurbished equipment', 'Managed print plans'],
  intro: {
    heading: 'One local team for your office print equipment',
    paragraphs: [
      'Whether a printer has stopped working, your copier lease is ending or printing costs more than it should, we can help you pick the next step. Our office is at Unit 400 – 111 2nd Avenue South in downtown Saskatoon, and the people who quote your equipment are the people who service it.',
      'Tell us what you print, how often and what you have now. We will give you a clear written recommendation, whether that is a repair, a replacement or a managed plan.',
    ],
  },
  included: {
    heading: 'What we do for Saskatoon offices',
    items: [
      'On-site repair for printers, copiers and multifunction devices',
      'New and refurbished equipment sales, with a 90-day warranty on refurbished units',
      'Leases on 36, 48 or 60 month terms',
      'Short-term rentals from 1 day to 12 months',
      'Managed print with toner, parts and service on one invoice',
      'Same-business-day service in Saskatoon for service clients',
    ],
  },
  cardsHeading: 'Where to start',
  cards: [
    { title: 'Something is broken', text: 'Paper jams, error codes, print-quality problems or a scanner that will not work. Request on-site repair for any major brand.' },
    { title: 'Lease or rental', text: 'Choose a new or refurbished copier, MFP or business printer by volume and budget. Lease it, or rent it for a short project.' },
    { title: 'Buy or replace', text: 'Compare new and refurbished Kyocera and HP equipment. We handle delivery, setup and ongoing support.' },
    { title: 'Print costs too high', text: 'Managed print puts devices, toner, parts and service on one predictable monthly invoice. Ask for a free print assessment.' },
  ],
  local: {
    heading: 'Serving Saskatoon and area',
    text: 'We work with professional offices, clinics, schools, manufacturers, retailers and other local businesses in Saskatoon, Warman, Martensville, Rosthern and North Battleford.',
    areas: ['Downtown', 'Stonebridge', 'North Industrial', 'University area', 'Warman', 'Martensville', 'Rosthern', 'North Battleford'],
  },
  faqs: pageFaqs['/saskatoon-office-equipment'],
  related: [
    { label: 'Printer repair in Saskatoon', to: '/printer-repair-saskatoon' },
    { label: 'Copier leasing in Saskatoon', to: '/copier-leasing-saskatoon' },
    { label: 'Managed print in Saskatoon', to: '/managed-print-services-saskatoon' },
    { label: 'New & used equipment', to: '/office-equipment' },
  ],
  formSource: 'Office equipment Saskatoon page',
};

const officeEquipmentRegina: CityPageContent = {
  city: 'Regina',
  eyebrow: 'Regina · Office Printing',
  title: 'Office Printers & Copiers in Regina',
  subtitle:
    'Copier and printer sales, leasing, rental, repair and managed print for Regina businesses, supported by our Saskatoon team.',
  ctaLabel: 'Get a Regina Quote',
  ctaService: 'equipment-lease',
  points: ['Kyocera, HP, Xerox & Zebra dealer', 'Lease 36, 48 or 60 months', 'Repair for all major brands', 'Delivery to Regina'],
  intro: {
    heading: 'Office print equipment for Regina businesses',
    paragraphs: [
      'Vonex is based in Saskatoon and works with offices in Regina too. We can quote a new or refurbished copier or printer, set up a lease or short-term rental, arrange delivery and install it, and look after repairs and toner afterwards.',
      'Send us what you have and what you need. You get a written quote that shows what is included before you sign.',
    ],
  },
  included: {
    heading: 'What we do for Regina offices',
    items: [
      'New and refurbished printers, copiers and multifunction devices',
      'Leases on 36, 48 or 60 month terms',
      'Short-term rentals from 1 day to 12 months',
      'Repair and maintenance for all major brands',
      'Genuine toner, shipped automatically on managed plans',
      'Managed print on one monthly invoice',
    ],
  },
  cardsHeading: 'How we can help',
  cards: [
    { title: 'Buy or replace', text: 'Compare new and refurbished Kyocera and HP equipment sized to how much your office prints.' },
    { title: 'Lease or rent', text: 'Spread the cost over a lease, or rent equipment for an election, event or temporary office.' },
    { title: 'Repair and service', text: 'Printer and copier repair and maintenance for the equipment you already own, any major brand.' },
  ],
  local: {
    heading: 'Serving Regina and area',
    text: 'We support Regina businesses with delivery, installation, service and supplies. Businesses with locations in both Regina and Saskatoon can use one vendor for everything.',
    areas: ['Downtown', 'Harbour Landing', 'East Regina', 'North Central'],
  },
  faqs: pageFaqs['/regina-office-equipment'],
  related: [
    { label: 'Copier leasing in Regina', to: '/copier-leasing-regina' },
    { label: 'Copier service in Regina', to: '/copier-service-regina' },
    { label: 'Printer repair in Regina', to: '/printer-repair-regina' },
    { label: 'Managed print in Regina', to: '/managed-print-services-regina' },
  ],
  formSource: 'Office equipment Regina page',
};

export const CopierLeasingSaskatoonPage = () => <CityLandingPage c={copierLeasingSaskatoon} />;
export const CopierLeasingReginaPage = () => <CityLandingPage c={copierLeasingRegina} />;
export const ManagedPrintReginaPage = () => <CityLandingPage c={managedPrintRegina} />;
export const ManagedPrintSaskatoonPage = () => <CityLandingPage c={managedPrintSaskatoon} />;
export const TonerSaskatoonPage = () => <CityLandingPage c={tonerSaskatoon} />;
export const OfficeEquipmentSaskatoonPage = () => <CityLandingPage c={officeEquipmentSaskatoon} />;
export const OfficeEquipmentReginaPage = () => <CityLandingPage c={officeEquipmentRegina} />;
