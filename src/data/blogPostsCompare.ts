import { pageFaqs } from './pageFaqs.js';

// Comparison articles. The FAQ at the end of each comes from pageFaqs.js so
// the visible questions and the FAQPage structured data always match.
const faqHtml = (route: string) =>
  '<h2>Frequently asked questions</h2>\n' +
  pageFaqs[route].map((f) => `<h3>${f.q}</h3>\n<p>${f.a}</p>`).join('\n');

export const kyoceraVsKonica = `
<p><em>A note before we start: Vonex is an authorized Kyocera dealer, and we also repair and maintain Konica Minolta equipment. We work on both every week, and we've tried to keep this comparison fair.</em></p>

<h2>The short answer</h2>
<ul>
<li><strong>Kyocera</strong> (ECOSYS printers and TASKalfa copiers) is built around long-life components and low running costs. It is a strong choice for offices that want dependable everyday printing, copying and scanning at the lowest cost per page.</li>
<li><strong>Konica Minolta</strong> (bizhub copiers) is strong on colour quality, finishing options and high-volume scanning. It suits offices that produce a lot of colour material or need booklet-making and other finishing.</li>
</ul>
<p>Both brands make good business equipment. For most offices, the bigger difference is the local service behind the machine.</p>

<h2>Product range</h2>
<p><strong>Kyocera</strong> makes ECOSYS desktop printers and multifunction devices for small teams, TASKalfa A3 multifunction copiers for departments and busy offices, and TASKalfa Pro production systems.</p>
<p><strong>Konica Minolta</strong> makes the bizhub range of A3 and A4 multifunction copiers, from small workgroup devices to fast departmental machines, and AccurioPress production presses for print rooms.</p>

<h2>Running cost</h2>
<p>Many Kyocera ECOSYS and TASKalfa models use long-life drums and developer units built into the machine, so the toner cartridge is often the only regular consumable. That keeps the cost per page low and means fewer parts to buy and replace over the life of the machine.</p>
<p>Konica Minolta bizhub copiers use replaceable imaging units and high-yield toner. In high-volume offices their cost per page is also competitive, especially on larger models. The only reliable way to compare is to price the exact models you're considering at your monthly volume, including service.</p>

<h2>Reliability and maintenance</h2>
<p>Both brands build machines for heavy office use. Kyocera's long-life design means fewer wear parts, which helps keep machines running between service visits. Konica Minolta machines are also durable and well supported by parts. In our experience, regular maintenance and fast local service matter more to uptime than the brand on the front.</p>

<h2>Colour and print quality</h2>
<p>Both produce sharp black-and-white text. Konica Minolta has a strong reputation for colour consistency, which matters for marketing material, proposals and presentations. Kyocera's colour TASKalfa models handle everyday business colour well and keep colour running costs reasonable.</p>

<h2>Scanning, software and security</h2>
<p>Both brands support scan-to-email, scan-to-folder, cloud connectors, user authentication, secure print release and drive encryption. Larger bizhub models are known for fast document feeders that handle big stacks. Kyocera supports add-on apps through its HyPAS platform for workflows like scanning straight into document management systems.</p>

<h2>Side-by-side</h2>
<table>
<thead><tr><th></th><th>Kyocera</th><th>Konica Minolta</th></tr></thead>
<tbody>
<tr><td>Office range</td><td>ECOSYS, TASKalfa</td><td>bizhub</td></tr>
<tr><td>Strongest at</td><td>Low cost per page, long-life parts</td><td>Colour quality, finishing, scanning</td></tr>
<tr><td>Regular consumables</td><td>Often toner only</td><td>Toner and imaging units</td></tr>
<tr><td>Best fit</td><td>Everyday office printing and copying</td><td>Colour-heavy or finishing-heavy work</td></tr>
<tr><td>Vonex relationship</td><td>Authorized dealer</td><td>Independent service and toner</td></tr>
</tbody>
</table>

<h2>Which should you choose?</h2>
<ul>
<li><strong>Lowest running cost for everyday printing, copying and scanning:</strong> Kyocera.</li>
<li><strong>Lots of colour, booklets or finishing:</strong> Konica Minolta, or a Kyocera TASKalfa colour model with the right finisher — compare both.</li>
<li><strong>You already have a bizhub that works well:</strong> keep it on a service plan until it no longer makes sense to repair.</li>
</ul>

${faqHtml('/blog/kyocera-vs-konica-minolta')}
`;

export const konicaVsCanon = `
<p><em>Vonex is an independent service provider for both Konica Minolta and Canon (we are an authorized dealer for Kyocera, HP, Xerox and Zebra). We repair both brands in Saskatoon and Regina, so this is a hands-on comparison, not a sales pitch.</em></p>

<h2>The short answer</h2>
<ul>
<li><strong>Canon imageRUNNER ADVANCE</strong> copiers are a strong fit for offices that care about document workflow, print management and integration with other systems.</li>
<li><strong>Konica Minolta bizhub</strong> copiers are a strong fit for offices that produce a lot of colour, need finishing such as booklets, or scan large volumes.</li>
</ul>
<p>Both are reliable business brands. Choose based on what your office does most, and on who will service the machine locally.</p>

<h2>Product range</h2>
<p><strong>Canon</strong> makes imageRUNNER ADVANCE multifunction copiers for workgroups and departments, imageCLASS desktop laser printers for small offices, and imagePRESS production presses.</p>
<p><strong>Konica Minolta</strong> makes bizhub multifunction copiers in A4 and A3 sizes and AccurioPress production presses.</p>

<h2>Running cost</h2>
<p>On comparable A3 models, cost per page is close between the two and depends heavily on the specific model, your volume and how much colour you print. Ask for a quote that shows the monthly payment, the cost per black-and-white page and the cost per colour page, so you can compare like for like.</p>

<h2>Colour and print quality</h2>
<p>Both produce excellent black-and-white output. Konica Minolta is often preferred where colour consistency matters. Canon's colour output is also strong, and its production presses are widely used by print shops.</p>

<h2>Scanning, software and workflow</h2>
<p>Canon is known for uniFLOW, its print management and scanning software, which suits larger organizations that want to track printing by department and route scans automatically. Konica Minolta offers Dispatcher Phoenix for scan workflows and automation. Both support secure print release, user authentication, scan-to-email and cloud connectors.</p>

<h2>Service and parts</h2>
<p>Whichever you choose, ask who will service it locally, how quickly they respond and whether toner and common parts are stocked nearby. A copier that is down for three days costs more than any difference in toner price.</p>

<h2>Side-by-side</h2>
<table>
<thead><tr><th></th><th>Canon</th><th>Konica Minolta</th></tr></thead>
<tbody>
<tr><td>Office range</td><td>imageRUNNER ADVANCE, imageCLASS</td><td>bizhub</td></tr>
<tr><td>Strongest at</td><td>Workflow and print management</td><td>Colour quality, finishing, scanning</td></tr>
<tr><td>Workflow software</td><td>uniFLOW</td><td>Dispatcher Phoenix</td></tr>
<tr><td>Best fit</td><td>Larger offices tracking print by department</td><td>Colour-heavy or finishing-heavy work</td></tr>
<tr><td>Vonex relationship</td><td>Independent service and toner</td><td>Independent service and toner</td></tr>
</tbody>
</table>

<h2>Also worth comparing</h2>
<p>If your priority is the lowest running cost for everyday printing, also look at Kyocera. Many Kyocera models use long-life components, so the toner cartridge is often the only regular consumable. See our <a href="/blog/kyocera-vs-konica-minolta">Kyocera vs Konica Minolta</a> comparison.</p>

${faqHtml('/blog/konica-minolta-vs-canon')}
`;

export const dealerClosed = `
<p><em>If the company that sold or serviced your copier has closed or been taken over, your machine does not stop being useful. Here is what to check and what to do next.</em></p>

<h2>What has changed in Saskatchewan</h2>
<p>Dealers come and go. Some office copier and printer dealers in Saskatchewan have closed or been acquired in recent years. If the company that supplied your copier or printer is one of them, you may be wondering who looks after it now.</p>
<p>The short answer: the equipment is usually fine. What you need is a new service provider and a clear picture of your lease.</p>

<h2>Step 1: Find your lease or purchase paperwork</h2>
<p>Look for the original agreement. Check who the payments go to. Copier leases are often held by a separate leasing company, not the dealer, so the agreement and the payments generally continue even when the dealer is gone. Before you change or stop any payment, confirm with the leasing company in writing.</p>

<h2>Step 2: Write down the machine details</h2>
<p>Find the make, model and serial number on the label, usually on the side or inside a door. Note the current page count and roughly how many pages you print each month. A new service provider will ask for these.</p>

<h2>Step 3: Check your service contract</h2>
<p>If you had a service or toner plan with the old dealer, find out whether it was transferred to another company, such as the manufacturer, or ended. If nobody is covering service, you may be paying for support you are not getting. Ask in writing.</p>

<h2>Step 4: Choose who will service it</h2>
<p>Most major brands can be serviced by an independent provider, depending on the model, its condition and parts availability. Vonex is an authorized dealer for Kyocera, HP, Xerox and Zebra, and we service every other major brand, including Konica Minolta, Canon and Lexmark. </p>

<h2>Step 5: Decide whether to keep the machine</h2>
<p>If the copier is reliable, parts are available and the page count is reasonable, keeping it on a new service agreement can be the cheapest option. If it is near the end of its life or breaks down often, compare replacing it with a new or refurbished machine. We will tell you honestly which makes sense.</p>

<h2>Need someone to take over service?</h2>
<p>Call Vonex at (306) 881-0341 or send the model and serial number through our quote form. We will review the machine and your lease or contract and give you a written recommendation.</p>

${faqHtml('/blog/copier-dealer-closed-what-to-do')}
`;
