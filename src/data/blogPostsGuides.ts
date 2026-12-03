import { pageFaqs } from './pageFaqs';

// Buying-guide articles. The FAQ at the end of each comes from pageFaqs.js so
// the visible questions and the FAQPage structured data always match.
const faqHtml = (route: string) =>
  '<h2>Frequently asked questions</h2>\n' +
  pageFaqs[route].map((f) => `<h3>${f.q}</h3>\n<p>${f.a}</p>`).join('\n');

export const leaseVsBuy = `
<p><em>Should your office lease a copier or buy one outright? Neither is always right. This guide shows what to compare so you can decide for your own office.</em></p>

<h2>The short answer</h2>
<ul>
<li><strong>Lease</strong> if you want a predictable monthly cost, newer equipment and less cash tied up at the start.</li>
<li><strong>Buy</strong> if you have the cash, you plan to keep the machine for many years and your printing needs are steady.</li>
<li><strong>Rent</strong> if you only need equipment for a project, an event or a busy season.</li>
</ul>

<h2>What leasing looks like</h2>
<p>With a lease you pay a fixed monthly amount over a set term. At Vonex, lease terms are 36, 48 or 60 months, on new or refurbished equipment. The monthly payment depends on the machine, the term and the options you add. Ask for a written quote that shows exactly what the payment covers.</p>

<h2>What buying looks like</h2>
<p>When you buy, you pay for the machine up front and own it. Service, toner and parts are then separate costs unless you add a service plan. Buying can cost less over a long time, but the cash goes out on day one, and an older machine becomes your problem when it wears out.</p>

<h2>Questions that decide it</h2>
<ul>
<li><strong>How long will you keep it?</strong> A machine you will use for five years or more may favour buying. If you like to upgrade, leasing fits better.</li>
<li><strong>How steady is your volume?</strong> If your printing is likely to change, a shorter term or a rental keeps you flexible.</li>
<li><strong>Do you want one monthly bill?</strong> A lease plus a service plan can put the machine, service and supplies on one invoice.</li>
<li><strong>What happens at the end?</strong> Ask about return, renewal and buyout options before you sign.</li>
<li><strong>Is new necessary?</strong> Refurbished equipment can suit many offices, and refurbished units from Vonex carry a 90-day warranty.</li>
</ul>

<h2>Before you sign anything</h2>
<p>Whether you lease or buy, get these in writing: the total monthly cost, what service and toner are included, what happens if the machine breaks down, and the end-of-term options.</p>
<p>Not sure which suits your office? Call Vonex at (306) 881-0341 or send us your volume and the machine you are considering. We will give you a straight written comparison.</p>

<h2>Lease, buy or rent: side by side</h2>
<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;text-align:left">
<thead><tr><th style="border:1px solid #e5e7eb;padding:10px"></th><th style="border:1px solid #e5e7eb;padding:10px">Lease</th><th style="border:1px solid #e5e7eb;padding:10px">Buy</th><th style="border:1px solid #e5e7eb;padding:10px">Rent</th></tr></thead>
<tbody>
<tr><th style="border:1px solid #e5e7eb;padding:10px">Term</th><td style="border:1px solid #e5e7eb;padding:10px">36, 48 or 60 months</td><td style="border:1px solid #e5e7eb;padding:10px">No term</td><td style="border:1px solid #e5e7eb;padding:10px">1 day to 12 months</td></tr>
<tr><th style="border:1px solid #e5e7eb;padding:10px">Upfront cost</th><td style="border:1px solid #e5e7eb;padding:10px">Usually little</td><td style="border:1px solid #e5e7eb;padding:10px">Full price</td><td style="border:1px solid #e5e7eb;padding:10px">Usually little</td></tr>
<tr><th style="border:1px solid #e5e7eb;padding:10px">Ownership</th><td style="border:1px solid #e5e7eb;padding:10px">Depends on the buyout option</td><td style="border:1px solid #e5e7eb;padding:10px">Yours</td><td style="border:1px solid #e5e7eb;padding:10px">Not yours</td></tr>
<tr><th style="border:1px solid #e5e7eb;padding:10px">Changing machines</th><td style="border:1px solid #e5e7eb;padding:10px">At the end of the term</td><td style="border:1px solid #e5e7eb;padding:10px">When you choose to replace it</td><td style="border:1px solid #e5e7eb;padding:10px">When the rental ends</td></tr>
<tr><th style="border:1px solid #e5e7eb;padding:10px">Often suits</th><td style="border:1px solid #e5e7eb;padding:10px">Steady, ongoing printing</td><td style="border:1px solid #e5e7eb;padding:10px">Long-term use of one machine</td><td style="border:1px solid #e5e7eb;padding:10px">Events, projects, busy seasons</td></tr>
</tbody></table></div>

<h2>Five-year cost checklist</h2>
<p>Fill in these lines for each option before you compare.</p>
<ul>
<li><strong>Equipment:</strong> purchase price, or monthly payment times the number of months</li>
<li><strong>Toner and drums:</strong> expected pages times the cost per page, black and colour separately</li>
<li><strong>Service and parts:</strong> contract fees or expected repair bills</li>
<li><strong>Delivery, setup and removal:</strong> any one-time charges at the start or end</li>
<li><strong>End of term:</strong> buyout, return or replacement cost</li>
</ul>

${faqHtml('/blog/copier-lease-vs-buy')}
`;

export const contractChecklist = `
<p><em>A managed print contract can simplify your printing, or lock you into terms you did not expect. Use this checklist to read the contract before you sign.</em></p>

<h2>What a managed print contract usually covers</h2>
<p>Managed print puts your devices, service, parts and often toner under one agreement and one invoice. The goal is predictable costs and less time chasing breakdowns. The details differ a lot from one provider to the next, so read them closely.</p>

<h2>The checklist</h2>
<ul>
<li><strong>What is included in the per-page price?</strong> Ask whether toner, parts, drums, labour and travel are all in it, or if some are extra.</li>
<li><strong>Is there a monthly minimum?</strong> Some contracts charge for a minimum number of pages whether you print them or not.</li>
<li><strong>What are the overage rates?</strong> Find out what you pay when you print more than the plan allows.</li>
<li><strong>How is colour billed?</strong> Colour and black-and-white pages are usually priced differently. Ask how large pages are counted.</li>
<li><strong>How long is the term, and does it renew automatically?</strong> Note the notice period for cancelling, and put the date in your calendar.</li>
<li><strong>What is the service response?</strong> Ask what you can expect when a machine goes down, and get it written, including hours.</li>
<li><strong>Who owns the equipment?</strong> Check whether the machines are leased, rented or yours, and what happens at the end.</li>
<li><strong>What are the exit terms?</strong> Ask about early termination fees and what it costs to move to another provider.</li>
<li><strong>Can the contract change during the term?</strong> Look for clauses that allow rate increases and ask how much notice you get.</li>
<li><strong>Are all your devices covered?</strong> Confirm that older printers and other brands you already own can be included.</li>
</ul>

<h2>Warning signs</h2>
<ul>
<li>A very low price with a long list of exclusions.</li>
<li>Terms that renew silently with a short cancellation window.</li>
<li>Vague wording about service response.</li>
<li>No written list of what happens to your equipment and data at the end.</li>
</ul>

<h2>Want a second opinion?</h2>
<p>If you already have a contract or a quote, Vonex will review it with you. Call (306) 881-0341 or send it through our quote form. We will point out what is covered, what is not and what to ask the provider.</p>

${faqHtml('/blog/managed-print-contract-checklist')}
`;

export const endOfLease = `
<p><em>Your copier lease is ending. What now? Here are your usual options and what to do in the months before the end date.</em></p>

<h2>Your usual options</h2>
<ul>
<li><strong>Return the equipment.</strong> You send the machine back as the lease requires and stop paying.</li>
<li><strong>Renew or extend.</strong> You keep the machine, or move to a newer one, on a new agreement.</li>
<li><strong>Buy it out.</strong> Some leases let you buy the machine at the end for an agreed amount.</li>
</ul>
<p>Which options you have depends on your lease agreement, so read it first.</p>

<h2>What to do 90 days before the end</h2>
<ol>
<li><strong>Find your lease agreement.</strong> Look for the end date, the notice period and any return conditions.</li>
<li><strong>Check the notice requirements.</strong> Some leases require written notice before the end date, and some renew if you do nothing.</li>
<li><strong>Review how the machine is doing.</strong> Is it reliable? How many pages is it printing? Has service been steady?</li>
<li><strong>Compare your options.</strong> Get a quote to keep the machine on a service plan, one to replace it and the buyout figure if one applies.</li>
<li><strong>Plan the changeover.</strong> If you are replacing the machine, schedule delivery, setup and return so there is no gap.</li>
</ol>

<h2>Return conditions to check</h2>
<p>Ask who arranges pickup, what condition the machine must be in and whether there are charges for missing parts or damage. Get the answers in writing.</p>

<h2>Should you keep the machine?</h2>
<p>If the copier is reliable, parts are available and your volume suits it, keeping it can be the cheapest path. If it breaks down often, or your needs have changed, replacing it can make sense. A new or refurbished replacement can be leased on 36, 48 or 60 month terms.</p>
<p>Vonex will review your lease end date and your machine and tell you honestly which option fits. Call (306) 881-0341.</p>

${faqHtml('/blog/end-of-copier-lease')}
`;

export const switchProvider = `
<p><em>Changing who services your copiers does not have to disrupt your office. Here is a simple way to do it.</em></p>

<h2>Why offices switch</h2>
<p>Common reasons are slow service, repeated breakdowns, billing surprises, a contract that no longer fits or a provider that has closed or changed hands. Whatever the reason, the steps are the same.</p>

<h2>Step by step</h2>
<ol>
<li><strong>Gather your paperwork.</strong> Collect your lease, service contract, recent invoices and a list of your machines with model and serial numbers.</li>
<li><strong>Find your contract dates.</strong> Note the term end, the cancellation notice period and any early exit fees.</li>
<li><strong>Separate lease from service.</strong> Your lease may be held by a leasing company while service comes from the dealer. They may be handled separately.</li>
<li><strong>Ask a new provider to review it.</strong> A good provider will look at your machines, your contract and your page counts before proposing anything.</li>
<li><strong>Compare in writing.</strong> Compare what is included, response expectations, supplies and the term.</li>
<li><strong>Plan the handover.</strong> Agree on a start date, who delivers toner and who to call when something fails.</li>
</ol>

<h2>Can the new provider service your existing machines?</h2>
<p>Usually yes, depending on the model, its condition and parts availability. Vonex services every major brand, including Konica Minolta, Xerox, Canon, Kyocera, HP and Lexmark, and is an authorized dealer for Kyocera, HP, Xerox and Zebra.</p>

<h2>What to avoid</h2>
<ul>
<li>Cancelling before you know your end date and exit terms.</li>
<li>Stopping lease payments without checking with the leasing company.</li>
<li>Signing a new contract without a written list of what is included.</li>
</ul>

<h2>Want a free review?</h2>
<p>Send Vonex your lease and service contract, or call (306) 881-0341. We will review them with you, tell you what we can take over and give you a written recommendation.</p>

${faqHtml('/blog/switch-copier-service-provider')}
`;
