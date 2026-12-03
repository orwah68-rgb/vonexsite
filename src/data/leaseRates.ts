// Lease estimate choices. Lender rates and equipment price ranges are not stored in this public copy.
export const TERMS = [36, 48, 60] as const;
export type Term = (typeof TERMS)[number];

export const DEVICE_TYPES = [
  {
    id: 'printer',
    title: 'Desktop printer',
    text: 'Print only. ECOSYS printers for a desk, front counter or small team.',
  },
  {
    id: 'mfp',
    title: 'Desktop multifunction',
    text: 'Print, copy, scan and fax on one compact device, letter and legal size.',
  },
  {
    id: 'copier',
    title: 'Office copier',
    text: 'TASKalfa copier for a team of about 10–25, with 11" × 17" paper and large trays.',
  },
  {
    id: 'busy-copier',
    title: 'Busy office copier',
    text: 'Faster TASKalfa for 25–50+ people, with stapling and booklet finishing options.',
  },
  {
    id: 'high-volume',
    title: 'High-volume copier',
    text: 'Kyocera Nova Series for very busy offices and print rooms.',
  },
] as const;

