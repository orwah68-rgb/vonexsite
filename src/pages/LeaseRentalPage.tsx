import React from 'react';
import LeaseRental from '../components/LeaseRental';
import RelatedGuides from '../components/RelatedGuides';

export default function LeaseRentalPage() {
  return (
    <div className="min-h-screen">
      <LeaseRental />
      <RelatedGuides
        guides={[
          { to: '/blog/copier-lease-vs-buy', label: 'Lease or buy a copier?', text: 'What to compare before you decide.' },
          { to: '/blog/end-of-copier-lease', label: 'Lease ending soon?', text: 'Your options and what to check 90 days out.' },
          { to: '/blog/switch-copier-service-provider', label: 'Switching providers', text: 'How to change service without disruption.' },
        ]}
      />
    </div>
  );
}
