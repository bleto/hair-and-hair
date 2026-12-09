// Strona opłaconego vouchera (src/shop-vouchers-voucher.njk): podgląd z numerem + „Pobierz PDF” generowany w przeglądarce.
// Adres: #<numer>.<klucz> – klucz po „#” nie trafia do żadnych logów ani nagłówków Referer.

import { renderVoucher, voucherBackground } from './voucher.js';
import { voucherPdf } from './voucher-pdf.js';

const loadScript = (src) =>
  new Promise((resolve, reject) => {
    const s = Object.assign(document.createElement('script'), { src, onload: resolve, onerror: reject });
    document.head.append(s);
  });
const bytes = async (url) => new Uint8Array(await (await fetch(url)).arrayBuffer());

// pdf-lib + fontkit (ok. 1,3 MB) i czcionki ładujemy dopiero po kliknięciu „Pobierz PDF”
async function pdfDeps(catalog, backgroundName) {
  await Promise.all(['/assets/vendors/pdf-lib/pdf-lib.min.js', '/assets/vendors/pdf-lib/fontkit.umd.min.js'].map(loadScript));
  const f = '/assets/fonts/voucher/';
  const [regular, bold, serif, italic, background] = await Promise.all(
    [`${f}Manrope-Regular.ttf`, `${f}Manrope-Bold.ttf`, `${f}LibreBaskerville-Regular.ttf`, `${f}LibreBaskerville-Italic.ttf`, `/assets/images/vouchers/${backgroundName}.jpg`].map(bytes)
  );
  const { PDFDocument, rgb, setCharacterSpacing } = window.PDFLib;
  return { PDFDocument, rgb, setCharacterSpacing, fontkit: window.fontkit, regular, bold, serif, italic, background, catalog };
}

export async function initVoucherPage(root) {
  const { catalog, api } = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
  const msg = root.querySelector('[data-msg]');
  const state = (name, text = '') => {
    root.dataset.state = name;
    msg.textContent = text;
  };
  const [number, token] = location.hash.slice(1).split('.');
  if (!/^HH-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(number || '') || !/^[\w-]{22}$/.test(token || '')) return state('not-found');

  let data;
  try {
    const res = await fetch(`${api}/voucher?n=${encodeURIComponent(number)}&t=${encodeURIComponent(token)}`);
    if (res.status === 404) return state('not-found');
    if (!res.ok) throw new Error(res.status);
    data = await res.json();
  } catch {
    return state('error', msg.dataset.fail);
  }

  const order = { ...data.order, value: data.value };
  // wykorzystany / po terminie: sam komunikat, bez podglądu i PDF
  if (data.status !== 'active') return state('inactive', msg.dataset[data.status] || msg.dataset.fail);
  state('ready');
  const issue = { number: data.number, validUntil: data.validUntil };
  renderVoucher(root.querySelector('.voucher'), order, catalog, issue);

  const btn = root.querySelector('[data-download]');
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    btn.textContent = btn.dataset.generating;
    try {
      const { pdf } = await voucherPdf(order, issue, await pdfDeps(catalog, voucherBackground(order)));
      const a = Object.assign(document.createElement('a'), {
        href: URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' })),
        download: `voucher-${data.number}.pdf`,
      });
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    } catch (err) {
      console.error(err);
      msg.textContent = msg.dataset.pdfFail;
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
}
