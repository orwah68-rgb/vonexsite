import React from 'react';
import { pageFaqs } from '../data/pageFaqs.js';
import CityLandingPage, { CityPageContent } from '../components/CityLandingPage';

const nearby = ['Saskatoon', 'Regina', 'Warman', 'Martensville'];

// ── Used & refurbished copiers ─────────────────────────────────────────
const usedCopiers: CityPageContent = {
  city: 'Saskatoon & Regina',
  eyebrow: 'Refurbished · Tested · 90-Day Warranty',
  title: 'Used & Refurbished Copiers for Sale or Lease',
  subtitle:
    'Get a business-grade copier or printer for well below the price of new. Every unit is rebuilt and tested in our Saskatoon shop, then delivered, installed and serviced by our own technicians.',
  ctaLabel: 'Check What’s in Stock',
  ctaService: 'used-equipment',
  points: ['Buy, lease or rent', '90-day Vonex warranty', 'Delivery & setup included', 'Local service after the sale'],
  quickAnswer: {
    q: 'Where can I buy or lease a used copier in Saskatchewan?',
    a: 'Vonex Business Solutions in Saskatoon sells, leases and rents refurbished copiers, printers and multifunction devices to businesses in Saskatoon, Regina and nearby communities. Every unit is rebuilt with genuine parts where needed, tested, installed by our technicians and covered by a 90-day Vonex warranty.',
  },
  intro: {
    heading: 'Why buy a refurbished copier?',
    paragraphs: [
      'Office copiers lose most of their resale value in the first few years, but a well-maintained machine still has a lot of working life left. A refurbished copier gives you the speed, paper capacity and scanning of a real business machine at a much lower price than new.',
      'Ours are not sold as-is. Each unit is taken apart, inspected, has worn parts replaced, gets current firmware and a full test run before it leaves the shop. Then we install it, connect it to your network and show your staff how to use it.',
    ],
  },
  included: {
    heading: 'Every refurbished unit includes',
    items: [
      'Full inspection and page-count check',
      'Worn parts replaced with genuine parts',
      'Fuser, drum, rollers and feeders serviced',
      'Firmware updated and test run completed',
      'Delivery, installation and network setup',
      '90-day Vonex warranty',
    ],
  },
  cardsHeading: 'Buy, lease or rent',
  cards: [
    { title: 'Buy', text: 'The lowest total cost if you plan to keep the machine for several years. Add a maintenance contract for set response times.' },
    { title: 'Lease', text: 'Spread the cost into a monthly payment. Add service and toner on a managed print plan so it is all on one invoice.' },
    { title: 'Rent', text: 'Need a copier for a project, an audit, an election or a temporary site? Rent by the day, week or month.' },
  ],
  local: {
    heading: 'Delivered in Saskatoon, Regina and area',
    text: 'We deliver and install refurbished equipment for businesses in Saskatoon, Regina and nearby communities, and service it locally after the sale.',
    areas: [...nearby],
  },
  faqs: pageFaqs['/used-copiers-saskatoon'],
  related: [
    { label: 'New Kyocera & HP equipment', to: '/office-equipment' },
    { label: 'Printer & copier leasing', to: '/lease-rental' },
    { label: 'Maintenance contracts', to: '/printer-maintenance-contract-saskatoon' },
  ],
  relatedHeading: 'Related pages',
  formTitle: 'Ask what’s in stock',
  defaultService: 'Used or refurbished copier',
  askLeaseEnd: true,
  formSource: 'Used copiers page',
};

// ── Konica Minolta repair ───────────────────────────────────────────────
const konicaRepair: CityPageContent = {
  city: 'Saskatoon & Regina',
  eyebrow: 'Independent Konica Minolta Service',
  title: 'Konica Minolta Copier Repair in Saskatoon & Regina',
  subtitle:
    'Repairs, maintenance and toner for Konica Minolta bizhub copiers and printers, from a local team that answers the phone and comes to your office.',
  ctaLabel: 'Book a Konica Minolta Repair',
  ctaService: 'priority-repairs',
  points: ['bizhub copiers & printers', 'Onsite at your office', 'Toner & parts sourced for you', 'Quote before work starts'],
  quickAnswer: {
    q: 'Who repairs Konica Minolta copiers in Saskatoon and Regina?',
    a: 'Vonex Business Solutions repairs and maintains Konica Minolta bizhub copiers and printers onsite in Saskatoon and Regina. We are an independent service provider, not a Konica Minolta dealer, so you can keep your current machine, get it fixed and add a maintenance plan. Call (306) 881-0341.',
  },
  intro: {
    heading: 'Keep your bizhub running',
    paragraphs: [
      'Konica Minolta bizhub copiers are built for heavy office use, and many businesses keep them well past the end of the original lease. When yours starts jamming, streaking or showing error codes, you do not need to buy a new machine or wait in a long queue. Our technicians repair bizhub multifunction copiers onsite and tell you plainly whether a repair is worth it.',
      'Because we are an independent service company, one team can look after your Konica Minolta alongside any Kyocera, HP, Canon or other devices in your office: one number to call and one invoice.',
    ],
  },
  included: {
    heading: 'What we do on Konica Minolta equipment',
    items: [
      'Onsite diagnosis and repair',
      'Fuser, drum, developer and roller replacement',
      'Document feeder and scanner repairs',
      'Network, scan-to-email and driver setup',
      'Toner for bizhub models, online any time',
      'Preventive maintenance plans',
    ],
  },
  cardsHeading: 'Common bizhub problems we fix',
  cards: [
    { title: 'Error codes and “call service” messages', text: 'Tell us the code on the screen when you call. It often points to the part, so the technician arrives with what is needed.' },
    { title: 'Jams, streaks and faded copies', text: 'Usually worn feed rollers, a tired drum or fuser, or dirty scanner glass. We replace worn parts and clean the paper path.' },
    { title: 'Scanning or network printing stopped', text: 'Often a changed email password, server setting or IP address. We fix the settings and test from your computers before we leave.' },
  ],
  local: {
    heading: 'Konica Minolta service in Saskatoon & Regina',
    text: 'Our technicians cover Saskatoon, Regina and nearby communities. Service clients in Saskatoon get same-business-day response; elsewhere we give you a clear time when you call.',
    areas: nearby,
  },
  faqs: pageFaqs['/konica-minolta-copier-repair'],
  related: [
    { label: 'Printer & copier repair, all brands', to: '/repairs' },
    { label: 'Maintenance contracts', to: '/printer-maintenance-contract-saskatoon' },
    { label: 'Kyocera vs Konica Minolta', to: '/blog/kyocera-vs-konica-minolta' },
    { label: 'Konica Minolta vs Canon', to: '/blog/konica-minolta-vs-canon' },
  ],
  relatedHeading: 'Related pages',
  formTitle: 'Book a Konica Minolta repair',
  defaultService: 'Repair or service',
  formSource: 'Konica Minolta repair page',
};

// ── Canon repair ────────────────────────────────────────────────────────
const canonRepair: CityPageContent = {
  city: 'Saskatoon & Regina',
  eyebrow: 'Independent Canon Service',
  title: 'Canon Printer & Copier Repair in Saskatoon & Regina',
  subtitle:
    'Onsite repair and maintenance for Canon imageRUNNER copiers and imageCLASS business printers, with toner and parts sourced for you.',
  ctaLabel: 'Book a Canon Repair',
  ctaService: 'priority-repairs',
  points: ['imageRUNNER & imageCLASS', 'Onsite repair', 'Toner & parts', 'Quote before work starts'],
  quickAnswer: {
    q: 'Where can I get a Canon printer repaired in Saskatoon or Regina?',
    a: 'Vonex Business Solutions repairs Canon imageRUNNER copiers and imageCLASS business printers onsite in Saskatoon and Regina. We are an independent service provider, not a Canon dealer. Call (306) 881-0341 with your model and error code and we will book a technician.',
  },
  intro: {
    heading: 'Canon repairs at your office',
    paragraphs: [
      'Canon imageRUNNER ADVANCE copiers and imageCLASS laser printers are common in Saskatchewan offices, schools and clinics. We repair both onsite, so you never have to unplug a heavy copier and haul it somewhere.',
      'We focus on business equipment. If you have a small home inkjet, replacing it is usually cheaper than repairing it, and we will tell you so.',
    ],
  },
  included: {
    heading: 'What we do on Canon equipment',
    items: [
      'Onsite diagnosis and repair',
      'Fuser, drum and transfer belt service',
      'Paper feed and finisher repairs',
      'Scanner and document feeder repairs',
      'Network printing and scan-to-folder setup',
      'Genuine Canon toner',
    ],
  },
  cardsHeading: 'Canon service options',
  cards: [
    { title: 'One-time repair', text: 'Call when it breaks. We diagnose and quote first, then fix it, usually in one visit.' },
    { title: 'Maintenance contract', text: 'Scheduled visits and set response times for offices that cannot be without their Canon.' },
    { title: 'Replace when it’s time', text: 'If your Canon is at the end of its life, we quote a comparable Kyocera or HP and move your scan settings and address book across.' },
  ],
  local: {
    heading: 'Canon service in Saskatoon & Regina',
    text: 'Our technicians cover Saskatoon, Regina and nearby communities. Service clients in Saskatoon get same-business-day response.',
    areas: nearby,
  },
  faqs: pageFaqs['/canon-printer-repair'],
  related: [
    { label: 'Printer & copier repair, all brands', to: '/repairs' },
    { label: 'Ink & toner', to: '/ink-toner' },
    { label: 'Konica Minolta vs Canon', to: '/blog/konica-minolta-vs-canon' },
  ],
  relatedHeading: 'Related pages',
  formTitle: 'Book a Canon repair',
  defaultService: 'Repair or service',
  formSource: 'Canon repair page',
};

// ── Switch provider ─────────────────────────────────────────────────────
const switchProvider: CityPageContent = {
  city: 'Saskatoon & Regina',
  eyebrow: 'Unhappy With Your Copier Company?',
  title: 'Switch Your Copier Service to Vonex',
  subtitle:
    'Slow service calls, surprise bills or a lease you don’t understand? We review your current agreement for free, explain your options in writing and handle the move.',
  ctaLabel: 'Get a Free Contract Review',
  ctaService: 'switch-provider',
  points: ['Free contract review', 'Every brand serviced', 'We handle the changeover', 'One local team'],
  quickAnswer: {
    q: 'Can I switch copier companies before my lease ends?',
    a: 'Often, yes, but it depends on your agreement. The equipment lease and the service contract are often separate, so in many cases you can switch service now and replace the equipment when the lease ends. Vonex reviews your agreement for free and explains your options in writing.',
  },
  intro: {
    heading: 'How switching works',
    paragraphs: [
      'Send us your current agreement or your last few invoices. We show you what you are paying for (lease, service, toner, overage charges) and when each part ends.',
      'Then we lay out your options: keep the machine and move the service to us, replace it now, or plan the change for when your lease ends. You decide. There is no cost for the review and no pressure.',
    ],
  },
  included: {
    heading: 'When you switch, we handle',
    items: [
      'Reviewing your lease and service terms',
      'Service on the machines you have now',
      'Toner for the brands you own, online any time',
      'Delivery and setup of any new equipment',
      'Moving scan-to-email and address books',
      'Help returning old equipment at lease end',
    ],
  },
  cardsHeading: 'Signs it’s time to switch',
  cards: [
    { title: 'Service takes days', text: 'A copier that is down for two or three days costs more in lost time than any difference in price.' },
    { title: 'Bills you can’t explain', text: 'Overage charges, yearly increases or fees nobody told you about. We will show you what each line means.' },
    { title: 'Nobody local answers', text: 'With Vonex you call a Saskatoon number and talk to the people who will do the work.' },
  ],
  local: {
    heading: 'Switching in Saskatoon & Regina',
    text: 'We take over service for businesses in Saskatoon, Regina and nearby communities, whatever brand they have now.',
    areas: nearby,
  },
  faqs: pageFaqs['/switch-copier-provider'],
  related: [
    { label: 'Maintenance contracts', to: '/printer-maintenance-contract-saskatoon' },
    { label: 'Managed print services', to: '/managed-print' },
    { label: 'Printer & copier leasing', to: '/lease-rental' },
    { label: 'Guide: switching service providers', to: '/blog/switch-copier-service-provider' },
    { label: 'Guide: when your dealer closes', to: '/blog/copier-dealer-closed-what-to-do' },
    { label: 'Guide: when your lease is ending', to: '/blog/end-of-copier-lease' },
  ],
  relatedHeading: 'Related pages',
  formTitle: 'Get a free contract review',
  defaultService: 'Switch from my current provider',
  askLeaseEnd: true,
  formSource: 'Switch provider page',
};

export const UsedCopiersPage = () => <CityLandingPage c={usedCopiers} />;
export const KonicaMinoltaRepairPage = () => <CityLandingPage c={konicaRepair} />;
export const CanonRepairPage = () => <CityLandingPage c={canonRepair} />;
export const SwitchProviderPage = () => <CityLandingPage c={switchProvider} />;

const brotherPrinters: CityPageContent = {
  city: 'Saskatoon',
  eyebrow: 'Brother Preferred Partner Program',
  title: 'Brother Printers for Saskatoon Businesses',
  subtitle: 'Brother laser printers, multifunction devices and label printers, plus repair and genuine supplies, from a Saskatoon team.',
  ctaLabel: 'Get a Brother Quote',
  formTitle: 'Get a Brother quote',
  ctaService: 'equipment-lease',
  points: ['Repair & genuine supplies', 'Lease or buy', 'Serving Saskatoon and area'],
  intro: { heading: 'Brother equipment, supplies and service in one place', paragraphs: [
    'We can quote Brother printers and multifunction devices for your office, set up a lease or purchase, and look after service and supplies afterwards.',
    'Already have Brother equipment? We repair it, keep genuine toner and drums available and can include it in a managed print plan with the rest of your fleet.'] },
  image: { src: '/brother-for-business.webp', alt: 'A range of Brother business laser printers, multifunction devices and a document scanner in an office', width: 720, height: 450 },
  included: { heading: 'What we do with Brother', items: ['Quotes on Brother printers and multifunction devices', 'Leases on 36, 48 or 60 month terms', 'Repair and maintenance for Brother equipment', 'Genuine Brother toner and drums', 'Label printers and supplies', 'Managed print with the rest of your devices'] },
  cardsHeading: 'How we can help',
  cards: [
    { title: 'Choosing equipment', text: 'Tell us how much your office prints and whether you need colour, scanning or a label printer. We recommend a model that fits.' },
    { title: 'Repair and service', text: 'Jams, error codes, print quality or a machine that will not connect. Send us the model and serial number.' },
    { title: 'Toner and drums', text: 'Genuine Brother supplies for your model, ordered by phone or through our online shop.' }],
  local: { heading: 'Based in Saskatoon', text: 'We support businesses in Saskatoon and area, including Warman, Martensville, Rosthern and North Battleford, and also serve Regina.', areas: ['Saskatoon', 'Warman', 'Martensville', 'Rosthern', 'North Battleford', 'Regina'] },
  faqs: pageFaqs['/brother-printers-saskatoon'],
  related: [{ label: 'Printer repair in Saskatoon', to: '/printer-repair-saskatoon' }, { label: 'Ink & toner supplies', to: '/ink-toner' }, { label: 'Managed print services', to: '/managed-print' }, { label: 'All brands we service', to: '/brands' }],
  formSource: 'Brother page',
};

export const BrotherPrintersPage = () => <CityLandingPage c={brotherPrinters} />;
