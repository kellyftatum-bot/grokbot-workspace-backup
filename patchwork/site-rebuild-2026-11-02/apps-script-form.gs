// NOT TO BE WIRED (pending Kelly). Reference only.
// Option B. Paste into script.google.com (Kelly's account), bound to a Sheet named "PatchWork leads".
// Deploy > New deployment > Web app > Execute as: Me, Access: Anyone. Copy the /exec URL into the site form.
function doPost(e) {
  var p = e.parameter || {};
  if (p.company_website) return ContentService.createTextOutput('ok'); // honeypot
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  sh.appendRow([new Date(), p.name||'', p.business||'', p.phone||'', p.email||'', p.topic||'', (p.message||'').slice(0,4000), p.page||'']);
  // Optional notice to Kelly (uncomment once she approves):
  // MailApp.sendEmail('KELLY_EMAIL', 'New PatchWork lead: ' + (p.business||p.name), JSON.stringify(p, null, 2));
  return ContentService.createTextOutput('ok');
}
