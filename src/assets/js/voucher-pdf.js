// PDF vouchera: A5 poziomo, 300 dpi. Tło (voucher-<locale>.jpg, źródło w design/voucher/) + pola z danymi
// w tych samych miejscach co podgląd na stronie (LAYOUT i voucherContent() z voucher.js).
// Generowany w przeglądarce kupującego (strona /shop/vouchers/voucher/) – serwer tylko pilnuje rejestru,
// więc mieści się w darmowym planie. O ważności decyduje rejestr (panel /admin), nie plik PDF.
// Biblioteki (pdf-lib + fontkit), czcionki, tło i katalog przychodzą w `deps`:
// w przeglądarce z /assets/vendors/pdf-lib/, /assets/fonts/voucher/ i /assets/images/vouchers/, w testach z node_modules i dysku.

import { TEXT, LAYOUT, voucherContent } from './voucher.js';

const W = 595.28;
const H = 419.53;
const K = W / LAYOUT.width; // jednostki LAYOUT → punkty PDF
const COLORS = { black: '#1d1b18', gold: '#9a7445', gray: '#807a73' };

// deps: { PDFDocument, rgb, setCharacterSpacing, fontkit, regular, bold, serif, italic, background (JPG tła: voucherBackground(order) z voucher.js), catalog }
export async function voucherPdf(order, voucher, deps) {
  const { PDFDocument, rgb, setCharacterSpacing } = deps;
  const COLOR = Object.fromEntries(Object.entries(COLORS).map(([k, h]) => [k, rgb(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255))]));
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(deps.fontkit);
  pdf.setTitle(`${(TEXT[order.locale] || TEXT.pl).kicker} ${voucher.number}`);
  pdf.setAuthor('Hair & Hair');
  const fonts = {};
  for (const k of ['regular', 'bold', 'serif', 'italic']) fonts[k] = await pdf.embedFont(deps[k], { subset: true });
  const page = pdf.addPage([W, H]);
  page.drawImage(await pdf.embedJpg(deps.background), { x: 0, y: 0, width: W, height: H });

  const width = (b, text, size) => fonts[b.font].widthOfTextAtSize(text, size) + (b.spacing || 0) * size * (text.length - 1);
  // emoji i inne znaki spoza czcionek wyszłyby jako puste kwadraty
  const clean = (text) => text.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();

  // blok → linie po zawinięciu (słowa dłuższe niż pole też się mieszczą: patrz `fits`)
  const wrap = (b, size, maxW) => {
    const out = [];
    for (const word of clean(b.text).split(' ')) {
      const last = out[out.length - 1];
      if (last !== undefined && width(b, `${last} ${word}`, size) <= maxW) out[out.length - 1] = `${last} ${word}`;
      else out.push(word);
    }
    return out;
  };

  let minScale = 1;
  for (const [name, blocks] of Object.entries(voucherContent(order, deps.catalog, voucher))) {
    if (!blocks.length) continue;
    const z = LAYOUT.zones[name];
    const maxW = z.w * K;
    // zmniejszaj, aż pole się zmieści (jak --fit w przeglądarce)
    let s = 1;
    let laid;
    for (; ; s = Math.round((s - 0.05) * 100) / 100) {
      laid = blocks.map((b) => {
        const size = b.size * K * s;
        const lines = wrap(b, size, maxW);
        return { ...b, size, lines, gapPt: (b.gap || 0) * K * s, lhPt: size * (b.lh || 1.3) };
      });
      const height = laid.reduce((sum, b) => sum + b.gapPt + b.lines.length * b.lhPt, 0);
      const fits = height <= z.h * K + 0.5 && laid.every((b) => b.lines.every((l) => width(b, l, b.size) <= maxW + 0.5));
      if (fits || s <= 0.4) {
        laid.height = height;
        break;
      }
    }
    minScale = Math.min(minScale, s);

    // pionowo na środku pola
    let y = H - (z.y * K + (z.h * K - laid.height) / 2);
    for (const b of laid) {
      y -= b.gapPt;
      for (const line of b.lines) {
        const x = (z.x + z.w / 2) * K - width(b, line, b.size) / 2;
        const baseline = y - (b.lhPt + b.size * 0.7) / 2;
        if (b.spacing) page.pushOperators(setCharacterSpacing(b.spacing * b.size));
        page.drawText(line, { x, y: baseline, size: b.size, font: fonts[b.font], color: COLOR[b.color || 'black'] });
        if (b.spacing) page.pushOperators(setCharacterSpacing(0));
        y -= b.lhPt;
      }
    }
  }

  return { pdf: await pdf.save(), scale: minScale };
}
