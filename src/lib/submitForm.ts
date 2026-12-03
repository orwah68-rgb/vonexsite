// Sends a form to Netlify Forms. All site forms post to one Netlify form
// called "quote-request" (declared as a hidden static form in index.html so
// Netlify detects it at deploy time). Submissions appear in the Netlify
// dashboard under Forms and can be emailed to info@vonex.ca from there.
export const NETLIFY_FORM_NAME = 'quote-request';

export async function submitLead(fields: Record<string, string | string[] | undefined>): Promise<boolean> {
  const params = new URLSearchParams();
  params.append('form-name', NETLIFY_FORM_NAME);
  params.append('page', typeof window !== 'undefined' ? window.location.pathname : '');
  Object.entries(fields).forEach(([key, value]) => {
    if (value === undefined) return;
    params.append(key, Array.isArray(value) ? value.join(', ') : value);
  });
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });
    if (res.ok && typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'generate_lead', { form_source: fields.source || window.location.pathname });
    }
    return res.ok;
  } catch {
    return false;
  }
}
