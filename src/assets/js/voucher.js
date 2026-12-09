// Vouchery prezentowe: kreator dla klienta (/shop/vouchers/).
// Część „czysta” (total, lines, encode, decode, orderEmail) jest testowana w test/voucher.test.js.
//
// Zamówienie (order): { locale, items: { c0: 1, t2: 2 } } albo { locale, amount: 300 }, opcjonalnie to/from/message
// i delivery: 'pickup' (wersja papierowa do odbioru w gabinecie, gratis) albo 'locker' (Paczkomat InPost: locker + dane odbiorcy
// paczki wymagane przez InPost: recipientName, recipientEmail, phone;
// dopłata lockerPrice). Brak delivery = sam PDF. total() = wartość vouchera, toPay() = wartość + wysyłka.
// Kod zamówienia = base64url(JSON) – „koszyk”; decode() waliduje go (przyda się też po stronie serwera płatności).

const MAX_QTY = 1; // każda usługa najwyżej raz na voucherze
const MAX_TEXT = { to: 60, from: 60, message: 200 };
const LOCKER = /^[A-Z0-9-]{4,12}$/; // np. KRA249M, KRA46BAPP
const PHONE = /^\+48\d{9}$/;
const NAME = /^\S+(\s+\S+)+$/; // imię i nazwisko – co najmniej dwa słowa
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POINTS_API = 'https://api-pl-points.easypack24.net/v1/points'; // publiczne API InPost, bez klucza

// Teksty vouchera i maila z zamówieniem – używane też przez PDF na serwerze (worker/src/pdf.js)
export const TEXT = {
  pl: {
    kicker: 'Voucher podarunkowy',
    for: 'Dla',
    from: 'Od',
    value: 'Wartość',
    amountKicker: 'Na kwotę',
    about: 'Profesjonalna opieka trychologiczna dopasowana do potrzeb Twojej skóry głowy i włosów.',
    number: 'Nr vouchera',
    preview: 'PODGLĄD · NIEWAŻNY',
    subject: 'Zamówienie vouchera Hair & Hair',
    hello: 'Dzień dobry,\nchcę zamówić voucher prezentowy:',
    code: 'Kod zamówienia (dla gabinetu, proszę nie usuwać):',
    ask: 'Proszę o dane do płatności.',
    message: 'Dedykacja',
    paper: 'Voucher papierowy w opakowaniu prezentowym',
    pickup: 'Odbiór w gabinecie (termin do uzgodnienia)',
    locker: 'Wysyłka do Paczkomatu',
    recipient: 'Odbiorca',
    email: 'E-mail',
    phone: 'Telefon',
    free: 'gratis',
    toPay: 'Do zapłaty',
  },
  en: {
    kicker: 'Gift voucher',
    for: 'For',
    from: 'From',
    value: 'Value',
    amountKicker: 'To the value of',
    about: 'Professional trichology care tailored to the needs of your scalp and hair.',
    number: 'Voucher no.',
    preview: 'PREVIEW · NOT VALID',
    subject: 'Hair & Hair gift voucher order',
    hello: 'Hello,\nI would like to order a gift voucher:',
    code: 'Order code (for the clinic, please do not remove):',
    ask: 'Please send me the payment details.',
    message: 'Message',
    paper: 'Printed voucher in gift packaging',
    pickup: 'Collect at the clinic (date to be arranged)',
    locker: 'Shipping to parcel locker',
    recipient: 'Recipient',
    email: 'E-mail',
    phone: 'Phone',
    free: 'free',
    toPay: 'To pay',
  },
};

const flat = (catalog) => catalog.flatMap((g) => g.items);
// 470 → „470 zł”, 486.99 → „486,99 zł” (wysyłka InPost ma grosze)
export const pln = (n) => `${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')} zł`;

export function total(order, catalog) {
  if (order.amount) return order.amount;
  const byId = Object.fromEntries(flat(catalog).map((i) => [i.id, i]));
  return Object.entries(order.items || {}).reduce((sum, [id, qty]) => sum + byId[id].price * qty, 0);
}

export function toPay(order, catalog, lockerPrice) {
  return Math.round((total(order, catalog) + (order.delivery === 'locker' ? lockerPrice : 0)) * 100) / 100;
}

// "600 100 200", "+48 600-100-200" → "+48600100200"; inny format → null
export function normalizePhone(v) {
  const d = String(v).replace(/[\s()-]/g, '');
  const p = /^\d{9}$/.test(d) ? `+48${d}` : d.replace(/^0048/, '+48');
  return PHONE.test(p) ? p : null;
}

export function lines(order, catalog) {
  const loc = order.locale === 'en' ? 'en' : 'pl';
  return flat(catalog)
    .filter((i) => order.items?.[i.id])
    .map((i) => ({ name: i.name[loc], qty: order.items[i.id], price: i.price }));
}

export function encode(order) {
  const bytes = new TextEncoder().encode(JSON.stringify(order));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// Kod przychodzi z maila (dane niezaufane): zwraca poprawne zamówienie albo null.
export function decode(code, catalog, minAmount) {
  let o;
  try {
    const b64 = code.trim().replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    o = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
  if (!o || typeof o !== 'object') return null;
  const order = { locale: o.locale === 'en' ? 'en' : 'pl' };
  if (o.amount !== undefined) {
    if (!Number.isInteger(o.amount) || o.amount < minAmount) return null;
    order.amount = o.amount;
  } else {
    const ids = new Set(flat(catalog).map((i) => i.id));
    const items = Object.entries(o.items || {});
    if (!items.length) return null;
    for (const [id, qty] of items) if (!ids.has(id) || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return null;
    order.items = Object.fromEntries(items);
  }
  for (const k of Object.keys(MAX_TEXT)) if (typeof o[k] === 'string' && o[k].trim()) order[k] = o[k].trim().slice(0, MAX_TEXT[k]);
  if (o.delivery === 'pickup') order.delivery = 'pickup';
  if (o.delivery === 'locker') {
    const ok = (v, re, max) => typeof v === 'string' && v.length <= max && re.test(v);
    if (!ok(o.locker, LOCKER, 12) || !ok(o.phone, PHONE, 12) || !ok(o.recipientName, NAME, 80) || !ok(o.recipientEmail, EMAIL, 100)) return null;
    Object.assign(order, { delivery: 'locker', locker: o.locker, recipientName: o.recipientName, recipientEmail: o.recipientEmail, phone: o.phone });
  }
  return order;
}

// ---------- przeglądarka ----------

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text; // zawsze textContent – dedykacja pochodzi od klienta
  return e;
}

// ---------- wygląd vouchera (wspólny dla podglądu i PDF) ----------
// Stałe elementy (kłosy, logo, zdjęcie, karta, stopka) są w tle: /assets/images/vouchers/voucher-<locale>.(webp|jpg),
// źródło w design/voucher/. Tu tylko pola z danymi zamówienia – prostokąty w jednostkach tła 1000 × 705
// (x, y od lewego górnego rogu). Rozmiary czcionek w tych samych jednostkach.
export const LAYOUT = {
  width: 1000,
  height: 705,
  zones: {
    title: { x: 150, y: 284, w: 300, h: 108 }, // między ozdobnikami pod „VOUCHER”
    about: { x: 160, y: 420, w: 280, h: 68 }, // nad ikonami
    to: { x: 540, y: 368, w: 388, h: 44 }, // karta: nad kropkami „Dla”
    date: { x: 540, y: 474, w: 388, h: 40 }, // karta: nad kropkami „Bon ważny do”
    number: { x: 540, y: 528, w: 388, h: 22 },
  },
};

const dmy = (iso) => iso.split('-').reverse().join('.');

// Data ważności 'RRRR-MM-DD': dzień zapłaty w strefie Polski + N miesięcy; 31 sierpnia + 6 → 28 lutego.
// Serwer zapisuje ją w rejestrze (worker/), kreator pokazuje ją na podglądzie (zakup dziś).
// Data 'RRRR-MM-DD' wg czasu polskiego (nie UTC – inaczej zakup o 00:30 dostałby datę z poprzedniego dnia).
export const warsawDate = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Warsaw' }).format(d);

export function validUntil(paidAt, months) {
  const [y, m, d] = warsawDate(paidAt).split('-').map(Number);
  const lastDay = new Date(Date.UTC(y, m - 1 + months + 1, 0)).getUTCDate();
  const end = new Date(Date.UTC(y, m - 1 + months, Math.min(d, lastDay)));
  return end.toISOString().slice(0, 10);
}

// Tło: 'headspa', gdy voucher ma wyłącznie usługi Head SPA (id „h…”), inaczej '' (domyślne zdjęcie – też voucher kwotowy).
export const voucherTheme = (order) => (order.items && Object.keys(order.items).every((id) => id.startsWith('h')) ? 'headspa' : '');
export const voucherBackground = (order) => `voucher${voucherTheme(order) ? `-${voucherTheme(order)}` : ''}-${order.locale === 'en' ? 'en' : 'pl'}`;

// Treść pól: { zone: [blok] }, blok = { text, font: regular|bold|serif|italic, size, color: black|gold|gray, lh, spacing (em), gap (przed) }.
// `issue` = { number, validUntil: 'RRRR-MM-DD' } wystawionego vouchera; podgląd ma samo validUntil (zakup dziś), bez numeru.
// Puste „Dla” to też miejsce do wpisania ręcznie, jak na voucherach papierowych.
export function voucherContent(order, catalog, issue) {
  const t = TEXT[order.locale] || TEXT.pl;
  const title = order.amount
    ? [
        { text: t.amountKicker.toUpperCase(), font: 'serif', size: 15, spacing: 0.06 },
        { text: pln(order.amount).toUpperCase(), font: 'serif', size: 46, color: 'gold', lh: 1.15, gap: 4 },
      ]
    : services(order, catalog);
  const about = [
    order.message ? { text: `„${order.message}”`, font: 'italic', size: 13, lh: 1.55 } : { text: t.about, font: 'regular', size: 13, lh: 1.6 },
    order.from && { text: `— ${order.from}`, font: 'regular', size: 12, color: 'gray', gap: 4 },
  ];
  return {
    title,
    about: about.filter(Boolean),
    to: order.to ? [{ text: order.to, font: 'serif', size: 26 }] : [],
    date: issue?.validUntil ? [{ text: dmy(issue.validUntil), font: 'serif', size: 23 }] : [],
    number: issue?.number ? [{ text: `${t.number}: ${issue.number}`.toUpperCase(), font: 'bold', size: 11, spacing: 0.12, color: 'gold' }] : [],
  };
}

// 1–2 usługi: każda dużymi literami jak na voucherach papierowych; więcej: jeden akapit „A · B · C”, żeby się zmieściło
function services(order, catalog) {
  const names = lines(order, catalog).map((l) => `${l.qty > 1 ? `${l.qty} × ` : ''}${l.name}`);
  if (names.length > 2) return [{ text: names.join(' · '), font: 'serif', size: 14, lh: 1.4 }];
  return names.map((n, i) => ({ text: n.toUpperCase(), font: 'serif', size: names.length > 1 ? 17 : 21, lh: 1.28, spacing: 0.02, gap: i ? 9 : 0 }));
}

// ---------- podgląd w przeglądarce ----------

const pct = (v, of) => `${(v / of) * 100}%`;

function skeleton(box) {
  box.replaceChildren();
  const zones = {};
  for (const [name, z] of Object.entries(LAYOUT.zones)) {
    zones[name] = el('div', `voucher__zone voucher__zone--${name}`);
    Object.assign(zones[name].style, { left: pct(z.x, LAYOUT.width), top: pct(z.y, LAYOUT.height), width: pct(z.w, LAYOUT.width), height: pct(z.h, LAYOUT.height) });
    box.append(zones[name]);
  }
  const watermark = el('div', 'voucher__watermark');
  box.append(watermark);
  return (box._v = { zones, watermark });
}

// Rysuje voucher w `box`. Bez numeru w `issue` = podgląd ze znakiem wodnym. Pole, którego treść się zmieniła, na chwilę się podświetla.
export function renderVoucher(box, order, catalog, issue) {
  const t = TEXT[order.locale] || TEXT.pl;
  const first = !box._v;
  const { zones, watermark } = box._v || skeleton(box);
  box.style.backgroundImage = `url(/assets/images/vouchers/${voucherBackground(order)}.webp)`;
  const preview = !issue?.number;
  box.classList.toggle('voucher--preview', preview);

  for (const [name, blocks] of Object.entries(voucherContent(order, catalog, issue))) {
    const zone = zones[name];
    const before = zone.textContent;
    zone.replaceChildren(
      ...blocks.map((b) => {
        const d = el('div', `voucher__text voucher__text--${b.font} voucher__text--${b.color || 'black'}`, b.text);
        Object.assign(d.style, {
          fontSize: `calc(${b.size / 10}cqi * var(--fit, 1))`,
          lineHeight: b.lh || 1.3,
          letterSpacing: b.spacing ? `${b.spacing}em` : '',
          marginTop: b.gap ? `calc(${b.gap / 10}cqi * var(--fit, 1))` : '',
        });
        return d;
      })
    );
    fit(zone);
    if (!first && before !== zone.textContent && zone.textContent) {
      zone.classList.remove('is-changed');
      void zone.offsetWidth; // restart animacji
      zone.classList.add('is-changed');
    }
  }

  watermark.hidden = !preview;
  if (preview && watermark.dataset.text !== t.preview) {
    watermark.dataset.text = t.preview;
    watermark.replaceChildren(...Array.from({ length: 14 }, () => el('span', '', t.preview)));
  }
}

// Zmniejsza tekst pola (--fit), aż się zmieści – tak samo jak voucher-pdf.js.
function fit(zone) {
  let scale = 1;
  zone.style.setProperty('--fit', scale);
  while (scale > 0.4 && (zone.scrollHeight > zone.clientHeight + 1 || zone.scrollWidth > zone.clientWidth + 1)) {
    scale -= 0.05;
    zone.style.setProperty('--fit', scale.toFixed(2));
  }
}

// Czyta formularz kreatora → zamówienie albo komunikat błędu.
function readForm(form, locale, minAmount) {
  const fd = new FormData(form);
  const order = { locale };
  if (fd.get('mode') === 'amount') {
    const amount = parseInt(fd.get('amount'), 10);
    if (!Number.isInteger(amount) || amount < minAmount) return { error: 'amount' };
    order.amount = amount;
  } else {
    const items = {};
    for (const [k, v] of fd) {
      const qty = parseInt(v, 10);
      if (k.startsWith('qty-') && qty > 0) items[k.slice(4)] = Math.min(qty, MAX_QTY);
    }
    if (!Object.keys(items).length) return { error: 'empty' };
    order.items = items;
  }
  for (const k of Object.keys(MAX_TEXT)) {
    let v = (fd.get(k) || '').trim();
    if (k === 'to') v = v.replace(/^(dla|for)\s+/i, ''); // voucher sam dopisuje „Dla”
    if (v) order[k] = v.slice(0, MAX_TEXT[k]);
  }
  const delivery = fd.get('delivery');
  if (delivery === 'pickup') order.delivery = 'pickup';
  if (delivery === 'locker') {
    const locker = fd.get('locker');
    if (!locker) return { error: 'locker' };
    const recipientName = (fd.get('recipientName') || '').trim().replace(/\s+/g, ' ').slice(0, 80);
    if (!NAME.test(recipientName)) return { error: 'recipientName' };
    const recipientEmail = (fd.get('recipientEmail') || '').trim().slice(0, 100);
    if (!EMAIL.test(recipientEmail)) return { error: 'recipientEmail' };
    const phone = normalizePhone(fd.get('phone') || '');
    if (!phone) return { error: 'phone' };
    Object.assign(order, { delivery, locker, recipientName, recipientEmail, phone });
  }
  return { order };
}

export function orderEmail(order, catalog, lockerPrice = 0) {
  const t = TEXT[order.locale] || TEXT.pl;
  const body = [t.hello, ''];
  if (order.amount) body.push(`- ${t.value}: ${pln(order.amount)}`);
  else for (const l of lines(order, catalog)) body.push(`- ${l.qty} × ${l.name} – ${pln(l.price * l.qty)}`);
  body.push('', `${t.value}: ${pln(total(order, catalog))}`);
  if (order.to) body.push(`${t.for}: ${order.to}`);
  if (order.from) body.push(`${t.from}: ${order.from}`);
  if (order.message) body.push(`${t.message}: ${order.message}`);
  if (order.delivery) body.push(`${t.paper} – ${t.free}`);
  if (order.delivery === 'pickup') body.push(t.pickup);
  if (order.delivery === 'locker') body.push(`${t.locker}: ${order.locker} – ${pln(lockerPrice)}`, `${t.recipient}: ${order.recipientName}, ${t.email}: ${order.recipientEmail}, ${t.phone}: ${order.phone}`, `${t.toPay}: ${pln(toPay(order, catalog, lockerPrice))}`);
  body.push('', t.ask, '', t.code, encode(order));
  return { subject: `${t.subject} – ${pln(toPay(order, catalog, lockerPrice))}`, body: body.join('\n') };
}

export function initVoucher(root) {
  const { catalog, minAmount, lockerPrice, validMonths, locale, email, api } = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
  const form = root.querySelector('form');
  const box = root.querySelector('.voucher');
  const errorEl = root.querySelector('[data-error]');
  const summary = root.querySelector('[data-summary]');
  const count = root.querySelector('[data-count]');
  const zoom = root.querySelector('[data-zoom-dialog]');
  const t = TEXT[locale] || TEXT.pl;
  let shown; // ostatnie poprawne zamówienie na podglądzie (do powiększenia)
  const preview = () => ({ validUntil: validUntil(new Date(), validMonths) }); // data, jaką dostanie voucher kupiony dziś

  function update() {
    root.classList.toggle('is-amount', form.mode.value === 'amount');
    root.classList.toggle('is-locker', form.delivery.value === 'locker');
    root.classList.toggle('is-pickup', form.delivery.value === 'pickup');

    // stan wierszy usług i liczniki na zakładkach
    for (const panel of root.querySelectorAll('[data-panel]')) {
      let n = 0;
      for (const item of panel.querySelectorAll('.voucher-builder__item')) {
        const qty = parseInt(item.querySelector('input').value, 10) || 0;
        item.classList.toggle('is-selected', qty > 0);
        n += qty;
      }
      const badge = root.querySelector(`[data-tab="${panel.dataset.panel}"] [data-badge]`);
      badge.textContent = n;
      badge.hidden = !n;
    }
    for (const chip of root.querySelectorAll('[data-amount]')) chip.classList.toggle('is-active', chip.dataset.amount === form.amount.value);
    count.textContent = `${form.message.value.length} / 200`;

    const { order, error } = readForm(form, locale, minAmount);
    errorEl.textContent = error ? errorEl.dataset[error] : '';
    for (const el of root.querySelectorAll('[data-total]')) el.textContent = order ? pln(toPay(order, catalog, lockerPrice)) : '—';
    summary.replaceChildren();
    if (order?.amount) summary.append(row(t.value, pln(order.amount)));
    else if (order) for (const l of lines(order, catalog)) summary.append(row(l.qty > 1 ? `${l.qty} × ${l.name}` : l.name, pln(l.price * l.qty)));
    if (order?.delivery) summary.append(row(t.paper, t.free));
    if (order?.delivery === 'pickup') summary.append(row(t.pickup, t.free));
    if (order?.delivery === 'locker') summary.append(row(`${t.locker} ${order.locker}`, pln(lockerPrice)));
    root.classList.toggle('is-invalid', !order);
    if (order) {
      shown = order;
      renderVoucher(box, order, catalog, preview());
      if (zoom.open) renderVoucher(zoom.querySelector('.voucher'), order, catalog, preview());
    }
    return order;
  }

  function row(name, price) {
    const li = el('li');
    li.append(el('span', '', name), el('b', '', price));
    return li;
  }

  // przyciski „Dodaj”, −, + (zmieniają pole ilości), zakładki, gotowe kwoty
  root.addEventListener('click', (e) => {
    // powiększony podgląd: przycisk albo klik w voucher; zamknięcie: ×, klik w tło, Esc
    if (e.target.closest('[data-zoom], .voucher-builder__preview .voucher') && shown) {
      zoom.showModal();
      return renderVoucher(zoom.querySelector('.voucher'), shown, catalog, preview());
    }
    if (e.target.closest('[data-zoom-close]') || e.target === zoom) return zoom.close();
    const step = e.target.closest('[data-step]');
    if (step) {
      const input = step.closest('.voucher-builder__item').querySelector('input');
      input.value = Math.max(0, Math.min(MAX_QTY, (parseInt(input.value, 10) || 0) + Number(step.dataset.step)));
      return update();
    }
    const tab = e.target.closest('[data-tab]');
    if (tab) {
      for (const b of root.querySelectorAll('[data-tab]')) {
        b.classList.toggle('is-active', b === tab);
        b.setAttribute('aria-selected', b === tab);
      }
      for (const p of root.querySelectorAll('[data-panel]')) p.hidden = p.dataset.panel !== tab.dataset.tab;
      return;
    }
    const chip = e.target.closest('[data-amount]');
    if (chip) {
      form.amount.value = chip.dataset.amount;
      return update();
    }
    if (e.target.closest('[data-locker-search]')) searchLockers();
  });
  form.lockerQuery.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      searchLockers();
    }
  });

  // Paczkomaty: kod pocztowy → najbliższe czynne, kod paczkomatu → ten jeden. Lista radio name="locker" (czyta je readForm).
  const lockerList = root.querySelector('[data-locker-list]');
  const lockerMsg = root.querySelector('[data-locker-msg]');
  async function searchLockers() {
    const q = form.lockerQuery.value.trim().toUpperCase();
    if (!q) return;
    const zip = q.match(/^(\d{2})-?(\d{3})$/);
    const url = zip
      ? `${POINTS_API}?relative_post_code=${zip[1]}-${zip[2]}&type=parcel_locker&status=Operating&per_page=6`
      : `${POINTS_API}/${encodeURIComponent(q)}`;
    lockerMsg.textContent = '…';
    let points;
    try {
      const res = await fetch(url);
      const data = await res.json();
      points = (data.items || [data]).filter((p) => p.name && LOCKER.test(p.name)); // 404 przychodzi jako {status: 404}
    } catch {
      lockerList.replaceChildren();
      lockerMsg.textContent = lockerMsg.dataset.fail;
      return update();
    }
    lockerMsg.textContent = points.length ? '' : lockerMsg.dataset.none;
    lockerList.replaceChildren(
      ...points.map((p) => {
        const label = el('label', 'voucher-builder__locker-option');
        const input = el('input');
        Object.assign(input, { type: 'radio', name: 'locker', value: p.name, checked: points.length === 1 });
        const text = el('span');
        text.append(el('b', '', p.name), el('span', '', `${p.address.line1}, ${p.address.line2}`));
        if (p.location_description) text.append(el('small', '', p.location_description));
        label.append(input, text);
        return label;
      })
    );
    update();
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);

  // telefon: pasek z sumą znika, gdy podsumowanie jest widoczne albo już przewinięte
  const bar = root.querySelector('.voucher-builder__bar');
  new IntersectionObserver(([e]) => bar.classList.toggle('is-hidden', e.isIntersecting || e.boundingClientRect.top < 0)).observe(
    root.querySelector('.voucher-builder__side')
  );

  // Zamów i zapłać: serwer (worker/) sam liczy cenę z kodu zamówienia i zwraca adres płatności Stripe.
  // Bez adresu serwera (api) – zamówienie e-mailem.
  const orderBtn = root.querySelector('[data-order]');
  const orderLabel = orderBtn.textContent;
  orderBtn.addEventListener('click', async () => {
    const order = update();
    if (!order) return;
    if (!api) {
      const { subject, body } = orderEmail(order, catalog, lockerPrice);
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body).replace(/%0A/g, '%0D%0A')}`;
      return;
    }
    orderBtn.disabled = true;
    orderBtn.textContent = orderBtn.dataset.redirecting;
    try {
      const res = await fetch(`${api}/checkout`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: encode(order) }) });
      const { url } = await res.json();
      if (!res.ok || !url) throw new Error(res.status);
      window.location.href = url;
    } catch {
      errorEl.textContent = errorEl.dataset.pay;
      orderBtn.disabled = false;
      orderBtn.textContent = orderLabel;
    }
  });

  update();
}
