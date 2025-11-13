const currencyRegex = /([£$€]\s?\d{1,3}(?:[,\d]*)(?:\.\d{1,2})?)/g;
const amountRegex = /(?:total|amount|grand total|paid)\s*[:\-\s]*([£$€]?\s?\d{1,3}(?:[,\d]*)(?:\.\d{1,2})?)/i;
const dateRegex = /(\d{4}[-\/]\d{2}[-\/]\d{2})|(\d{2}[-\/]\d{2}[-\/]\d{4})|([A-Za-z]{3,9}\s\d{1,2},\s\d{4})/;


function extractAmount(text) {
if (!text) return null;
const m = text.match(amountRegex);
if (!m) {
const c = text.match(currencyRegex);
if (c && c[0]) return parseFloat(c[0].replace(/[^0-9.]/g, ''));
return null;
}
return parseFloat(m[1].replace(/[^0-9.]/g, ''));
}


function extractDate(text) {
if (!text) return null;
const m = text.match(dateRegex);
if (!m) return null;
const d = new Date(m[0]);
if (isNaN(d)) return null;
return d;
}


function extractVendor(subject, text) {
if (subject && subject.length < 120) {
return subject.replace(/receipt|invoice|payment|confirmation/ig, '').trim() || 'Unknown';
}
if (text) {
const vendorMatch = text.match(/(From|Merchant|Vendor)\s*[:\-]\s*(.+)/i);
if (vendorMatch) return vendorMatch[2].split('\n')[0].trim();
const firstLine = text.split('\n').find(l => l.trim().length > 3);
if (firstLine) return firstLine.trim();
}
return 'Unknown';
}


module.exports = { extractAmount, extractDate, extractVendor };