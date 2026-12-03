import React from 'react';
import ManagedPrintServices from '../components/ManagedPrintServices';
import RelatedGuides from '../components/RelatedGuides';

export default function ManagedPrintPage() {
  return (
    <div className="min-h-screen">
      <ManagedPrintServices />
      <RelatedGuides
        guides={[
          { to: '/blog/managed-print-contract-checklist', label: 'Contract checklist', text: 'What to check before signing a managed print contract.' },
          { to: '/blog/signs-business-needs-managed-print-services', label: '5 signs you need managed print', text: 'Rising costs, breakdowns and last-minute toner runs.' },
          { to: '/blog/reduce-printing-costs-saskatchewan-business', label: 'Reduce printing costs', text: 'Practical ways to cut what your office spends.' },
        ]}
      />
    </div>
  );
}
