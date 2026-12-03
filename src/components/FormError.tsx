import React from 'react';

// Shown when a form fails to send, so the visitor is never left thinking
// their message went through when it did not.
export default function FormError() {
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
      Sorry — your message didn't send. Please call us at{' '}
      <a href="tel:306-881-0341" className="font-semibold underline">(306) 881-0341</a> or email{' '}
      <a href="mailto:info@vonex.ca" className="font-semibold underline">info@vonex.ca</a>.
    </div>
  );
}
