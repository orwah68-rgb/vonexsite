// Single source of truth for every page's <title> and meta description.
// Used by prerender.js (static HTML that Google and link previews read)
// and by src/components/MetaTags.tsx (updates the tab title while browsing).
// Keep titles under ~60 characters and descriptions under ~155.

const REGINA_GEO = { placename: 'Regina, Saskatchewan', position: '50.4452;-104.6189', region: 'CA-SK', icbm: '50.4452, -104.6189' };

export const routeMeta = {
  '/': {
    title: 'Printer & Copier Sales, Lease & Repair Saskatoon | Vonex',
    description: 'Buy, lease, rent or repair office printers and copiers. Authorized dealer for Kyocera, HP, Xerox and Zebra. Saskatoon. (306) 881-0341.',
  },
  '/services': {
    title: 'Printer & Copier Services Saskatoon & Regina | Vonex',
    description: 'Printer and copier sales, leasing, rentals, onsite repair, toner and managed print for Saskatoon and Regina businesses.',
  },
  '/brands': {
    title: 'Printer Brands We Sell & Service | Kyocera, HP | Vonex',
    description: 'Authorized dealer for Kyocera, HP, Xerox and Zebra. We also repair and supply Canon, Konica Minolta, Lexmark, Brother and more.',
  },
  '/brother-printers-saskatoon': {
    title: 'Brother Printers: Sales, Repair & Toner Saskatoon | Vonex',
    description: 'Brother printers in Saskatoon from a Brother Preferred Partner Program member: sales, lease, repair, toner and drums. (306) 881-0341.',
  },
  '/ink-toner': {
    title: 'Ink & Toner Supplies Saskatoon & Regina | Vonex',
    description: 'Genuine ink and toner for Kyocera, HP, Canon, Brother, Lexmark, Xerox and more, with next-day delivery on most brands. Order at shop.vonex.ca.',
  },
  '/lease-rental': {
    title: 'Printer & Copier Leasing Saskatchewan | Vonex',
    description: 'Lease copy machines, printers and scanners in Saskatchewan: new or used, 36, 48 or 60 month terms, or rent short-term. (306) 881-0341.',
  },
  '/repairs': {
    title: 'Photocopier & Printer Repair Saskatoon & Regina | Vonex',
    description: 'Copier repair and photocopier service in Saskatoon & Regina. Onsite printer repair for Canon, Konica Minolta, Kyocera and HP. (306) 881-0341.',
  },
  '/managed-print': {
    title: 'Managed Print Services Saskatoon | Vonex',
    description: 'One monthly cost for printers, toner, service and parts. Automatic toner, local support and a free print assessment. (306) 881-0341.',
  },
  '/office-equipment': {
    title: 'Photocopier Sales Saskatoon & Regina | Vonex',
    description: 'New and refurbished Kyocera printers, copiers and multifunction devices, plus HP. Installation, training and local support.',
  },
  '/it-managed-services': {
    title: 'IT Managed Services Saskatoon | Vonex',
    description: 'Managed IT for Saskatoon and Regina small and mid-size businesses: help desk, security, backups and Microsoft 365, for a predictable monthly price.',
  },
  '/kyocera-authorized-dealer-saskatoon': {
    title: 'Kyocera Authorized Dealer Saskatoon | Vonex',
    description: 'Authorized Kyocera dealer in Saskatoon. ECOSYS printers, TASKalfa copiers, genuine supplies and local service. Call (306) 881-0341.',
  },
  '/kyocera-managed-print-services-saskatoon': {
    title: 'Kyocera Managed Print Services Saskatoon | Vonex',
    description: 'Kyocera managed print in Saskatoon: equipment lease, automatic toner and local service for one predictable monthly cost.',
  },
  '/printer-repair-saskatoon': {
    title: 'Printer Repair Saskatoon | Onsite Service | Vonex',
    description: 'Onsite printer and copier repair in Saskatoon. Same-business-day response for service clients. Kyocera, HP, Lexmark, Brother and more. (306) 881-0341.',
  },
  '/copier-service-saskatoon': {
    title: 'Copier Service & Repair Saskatoon | Vonex',
    description: 'Copier and multifunction printer repair and maintenance in Saskatoon for all major brands. Genuine parts and local technicians.',
  },
  '/hp-printer-service-saskatoon': {
    title: 'HP Printer Sales & Service Saskatoon | Vonex',
    description: 'Authorized HP dealer in Saskatoon. HP LaserJet sales, leasing, repair and genuine supplies. Call (306) 881-0341.',
  },
  '/lexmark-printer-service-saskatoon': {
    title: 'Lexmark Printer Service Saskatoon | Vonex',
    description: 'Lexmark printer repair, maintenance and genuine supplies in Saskatoon. Local technicians and onsite service. Call (306) 881-0341.',
  },
  '/printer-maintenance-contract-saskatoon': {
    title: 'Printer Maintenance Contracts Saskatoon | Vonex',
    description: 'Printer and copier maintenance contracts for Saskatoon businesses. Scheduled service, parts and labour included, priority repair response.',
  },
  '/printer-repair-regina': {
    title: 'Printer Repair Regina | Vonex Business Solutions',
    description: 'Printer and copier repair for Regina businesses. All major brands, onsite, genuine parts. Call (306) 881-0341.',
    geo: REGINA_GEO,
  },
  '/copier-service-regina': {
    title: 'Copier Service & Leasing Regina | Vonex',
    description: 'Copier repair, maintenance and leasing for Regina businesses. Kyocera, HP and every major brand. Call (306) 881-0341.',
    geo: REGINA_GEO,
  },
  '/toner-supplier-regina': {
    title: 'Toner Supplier Regina | Genuine Ink & Toner | Vonex',
    description: 'Genuine toner and ink delivered to Regina businesses. Kyocera, HP, Brother, Canon, Lexmark, Xerox. Order at shop.vonex.ca or call (306) 881-0341.',
    geo: REGINA_GEO,
  },
  '/saskatoon-office-equipment': {
    title: 'Copier & Printer Repair, Lease & Sales Saskatoon | Vonex',
    description: 'On-site copier and printer repair, leasing, rentals, new and refurbished equipment and managed print for Saskatoon businesses. (306) 881-0341.',
  },
  '/regina-office-equipment': {
    title: 'Copier & Printer Sales, Lease & Repair Regina | Vonex',
    description: 'Copier and printer sales, leasing, rentals, repair and managed print for Regina businesses. Authorized Kyocera, HP, Xerox & Zebra dealer. (306) 881-0341.',
    geo: REGINA_GEO,
  },
  '/copier-leasing-saskatoon': {
    title: 'Copier Leasing Saskatoon | Vonex',
    description: 'Lease a Kyocera or HP copier or printer in Saskatoon. 36, 48 or 60 month terms, delivery, setup and local service.',
  },
  '/copier-leasing-regina': {
    title: 'Copier Leasing Regina | Vonex',
    description: 'Lease a Kyocera or HP copier or printer for your Regina office. Delivery, installation and service. Written quote in one business day.',
    geo: REGINA_GEO,
  },
  '/managed-print-services-regina': {
    title: 'Managed Print Services Regina | Vonex',
    description: 'Managed print for Regina offices: Kyocera & HP equipment, automatic toner, repairs and parts on one monthly invoice. Free print assessment.',
    geo: REGINA_GEO,
  },
  '/managed-print-services-saskatoon': {
    title: 'Managed Print Services Saskatoon | Vonex',
    description: 'Managed print for Saskatoon offices: Kyocera & HP equipment, automatic toner, repairs and parts on one monthly invoice, with same-business-day service.',
  },
  '/toner-supplier-saskatoon': {
    title: 'Toner Supplier Saskatoon | Genuine Ink & Toner | Vonex',
    description: 'Genuine toner and ink for Saskatoon businesses, with next-day delivery on most brands. Kyocera, HP, Canon, Brother, Lexmark, Xerox. Order at shop.vonex.ca.',
  },
  '/kyocera-products': {
    title: 'Kyocera ECOSYS & TASKalfa Models | Vonex',
    description: 'The current Kyocera line-up: ECOSYS printers, TASKalfa colour and black-and-white copiers and production systems. Buy, lease or rent in Saskatoon & Regina.',
  },
  '/used-copiers-saskatoon': {
    title: 'Used & Refurbished Copiers for Sale | Saskatoon & Regina',
    description: 'Refurbished copiers, printers and scanners to buy, lease or rent. Rebuilt and tested in Saskatoon, installed by our team, with a 90-day Vonex warranty.',
  },
  '/konica-minolta-copier-repair': {
    title: 'Konica Minolta Copier Repair Saskatoon & Regina | Vonex',
    description: 'Onsite Konica Minolta bizhub copier repair, maintenance and toner in Saskatoon and Regina. Independent local service. Call (306) 881-0341.',
  },
  '/canon-printer-repair': {
    title: 'Canon Printer & Copier Repair Saskatoon & Regina | Vonex',
    description: 'Onsite repair for Canon imageRUNNER copiers and imageCLASS printers in Saskatoon and Regina. Independent local service, toner and parts.',
  },
  '/switch-copier-provider': {
    title: 'Switch Copier Service Provider | Saskatoon & Regina | Vonex',
    description: 'Unhappy with your copier company? Free review of your lease and service contract, every brand serviced, and we handle the changeover.',
  },
  '/blog/kyocera-vs-konica-minolta': {
    title: 'Kyocera vs Konica Minolta: Which Copier Is Right for You?',
    description: 'Kyocera TASKalfa or Konica Minolta bizhub? How they compare on running cost, colour, scanning, reliability and service for business use.',
  },
  '/blog/konica-minolta-vs-canon': {
    title: 'Konica Minolta vs Canon Copiers Compared | Vonex',
    description: 'bizhub or imageRUNNER ADVANCE? How Konica Minolta and Canon office copiers compare on running cost, colour, scanning, software and service.',
  },
  '/blog/copier-dealer-closed-what-to-do': {
    title: 'Copier Dealer Closed? What To Do Next | Vonex',
    description: 'Your copier dealer closed or was acquired? What to check on your lease and service contract, and who can service it in Saskatoon.',
  },
  '/blog/copier-lease-vs-buy': {
    title: 'Lease or Buy a Copier? How to Decide | Vonex',
    description: 'Lease, buy or rent? What to compare before you commit, including term, service, supplies and end-of-term options. Saskatoon.',
  },
  '/blog/managed-print-contract-checklist': {
    title: 'Managed Print Contract Checklist | Vonex',
    description: 'What to check before signing a managed print contract: per-page costs, minimums, renewals, service response and exit terms.',
  },
  '/blog/end-of-copier-lease': {
    title: 'Copier Lease Ending? Your Options | Vonex',
    description: 'Return, renew or buy out? What to check 90 days before your copier lease ends, and how to plan the changeover.',
  },
  '/blog/switch-copier-service-provider': {
    title: 'Switching Copier Service Providers | Vonex',
    description: 'How to change copier service providers without disrupting your office: paperwork, contract dates, lease questions and handover.',
  },
  '/get-a-quote': {
    title: 'Get a Copier or Printer Quote | Saskatoon & Regina | Vonex',
    description: 'Lease, buy, rent or repair a printer or copier in Saskatoon or Regina. Send the form and get a written quote within one business day.',
    noindex: true,
  },
  '/about': {
    title: 'About Us: Saskatoon Copier Team | Vonex',
    description: 'Locally owned in Saskatoon since 2023. Authorized dealer for Kyocera, HP, Xerox and Zebra. Sales, leasing, repair and supplies.',
  },
  '/contact': {
    title: 'Contact Vonex | Saskatoon | (306) 881-0341',
    description: 'Contact Vonex Business Solutions for printer and copier leasing, repair, supplies or a free print assessment. Unit 400 – 111 2nd Ave S, Saskatoon.',
  },
  '/blog': {
    title: 'Printer & Copier Buying Advice | Vonex',
    description: 'Practical guides on printer leasing, repairs, maintenance, managed print and supplies for Saskatchewan businesses.',
  },
  '/blog/signs-business-needs-managed-print-services': {
    title: '5 Signs Your Business Needs Managed Print | Vonex',
    description: 'Rising costs, repeat breakdowns and last-minute toner runs are signs your office could save with managed print. Here are five to watch for.',
  },
  '/blog/emergency-printer-repair-guide': {
    title: 'Printer Down? What to Check Before You Call | Vonex',
    description: 'Printer or copier down? Quick checks to try first, what to write down, and when to stop and call a technician.',
  },
  '/blog/law-firm-printer-leasing-managed-print': {
    title: 'Law Firm Printer Leasing & Managed Print | Vonex',
    description: 'Why law firms overpay for printing, and how a leased multifunction device with secure print release and automatic toner fixes it.',
  },
  '/blog/medical-clinic-printer-leasing-managed-print': {
    title: 'Medical Clinic Printer Leasing Saskatchewan | Vonex',
    description: 'Secure print release, automatic toner and local service for Saskatchewan medical clinics, with patient privacy under HIPA in mind.',
  },
  '/blog/smb-printer-leasing-managed-print-guide': {
    title: 'Small Business Guide to Ending Printer Problems | Vonex',
    description: 'A practical guide for Saskatchewan small business owners: the right machine, a service agreement and a lease that makes financial sense.',
  },
  '/blog/konica-minolta-vs-hp-printer-comparison': {
    title: 'Konica Minolta vs HP for Business: Which to Choose?',
    description: 'Konica Minolta bizhub or HP LaserJet? How the two compare on cost per page, print quality, security and service for business use.',
  },
  '/blog/reduce-printing-costs-saskatchewan-business': {
    title: 'How to Reduce Business Printing Costs | Vonex',
    description: 'Eight practical ways Saskatchewan offices can cut printing costs without making life harder for staff.',
  },
  '/blog/complete-printer-maintenance-guide': {
    title: 'Office Printer Maintenance Guide | Vonex',
    description: 'A simple daily, weekly and monthly routine that prevents most printer and copier breakdowns, and what to leave to a technician.',
  },
  '/blog/toner-vs-ink-business-guide': {
    title: 'Toner vs Ink for Business: Which Costs Less? | Vonex',
    description: 'Laser or inkjet? How toner and ink compare on cost per page, speed and reliability for business printing.',
  },
};

export const notFoundMeta = {
  title: 'Page Not Found | Vonex Business Solutions',
  description: 'The page you were looking for could not be found.',
};
