import React from 'react';

// A short, direct answer near the top of the page. Search engines and AI
// assistants (Google AI Overviews, ChatGPT, Perplexity) quote passages like
// this, so keep it factual, plain and under ~60 words.
export default function QuickAnswer({ question, children }: { question: string; children: React.ReactNode }) {
  return (
    <section className="bg-white border-b border-gray-100">
      <div className="container-custom py-8">
        <div className="max-w-4xl rounded-2xl border-l-4 border-primary-600 bg-primary-50 px-6 py-5">
          <h2 className="text-lg font-bold text-gray-900 mb-1">{question}</h2>
          <p className="text-gray-700 leading-relaxed">{children}</p>
        </div>
      </div>
    </section>
  );
}
