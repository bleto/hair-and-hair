// Panel „Sprawdź voucher” dla gabinetu: wyszukiwanie po numerze, oznaczenie jako wykorzystany, ponowna wysyłka PDF,
// lista ostatnich voucherów. Logowanie: okno przeglądarki (Basic Auth), dowolny login + ADMIN_PASSWORD.

import { lines, warsawDate, pln } from '../../src/assets/js/voucher.js';
import { catalog } from '../../lib/voucher-catalog.js';
import { parseOrder, voucherLink } from './order.js';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const date = (iso) => (iso ? warsawDate(new Date(iso)).split('-').reverse().join('.') : '—');
const today = () => warsawDate();

// "hh 7k3m q9p2", "HH7K3MQ9P2" → "HH-7K3M-Q9P2"
export function normalizeNumber(q) {
  const s = String(q || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
  const core = s.startsWith('HH') ? s.slice(2) : s;
  return core.length === 8 ? `HH-${core.slice(0, 4)}-${core.slice(4)}` : null;
}

const STATUS = {
  pending: ['Nieopłacony', '#89868d'],
  active: ['Ważny', '#2e7d32'],
  used: ['Wykorzystany', '#c0392b'],
  cancelled: ['Anulowany', '#c0392b'],
};

function statusOf(row) {
  if (row.status === 'active' && row.valid_until < today()) return ['Przeterminowany', '#c0392b'];
  return STATUS[row.status] || [row.status, '#000'];
}

function authorized(request, env) {
  const [scheme, value] = (request.headers.get('Authorization') || '').split(' ');
  if (scheme !== 'Basic' || !value || !env.ADMIN_PASSWORD) return false;
  const pass = atob(value).split(':').slice(1).join(':');
  return pass === env.ADMIN_PASSWORD;
}

const page = (body, base) =>
  new Response(
    `<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Vouchery – Hair &amp; Hair</title>
<style>
body{font:16px/1.5 system-ui,sans-serif;color:#27252a;max-width:900px;margin:0 auto;padding:20px;background:#fcf5f5}
h1{font-size:22px}a{color:#27252a}
form.search{display:flex;gap:8px;margin:16px 0}input{flex:1;padding:12px;font-size:18px;border:1px solid #c7aca0}
button,a.button{padding:12px 18px;border:0;background:#c7aca0;color:#fff;font-weight:700;cursor:pointer;text-decoration:none;font-size:13px}button:hover,a.button:hover{background:#a88b7e}
.card{background:#fff;padding:20px;border:1px solid #f0e8e8;margin-bottom:20px}.status{display:inline-block;padding:4px 12px;color:#fff;font-weight:700}
dl{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px}dt{color:#89868d}dd{margin:0}
.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}.msg{padding:12px;background:#fff;border-left:4px solid #c7aca0}
table{width:100%;border-collapse:collapse;background:#fff;font-size:14px}td,th{padding:8px;border-bottom:1px solid #f0e8e8;text-align:left}
</style></head><body><h1>Vouchery Hair &amp; Hair</h1>
<form class="search" method="get" action="${base}"><input name="q" placeholder="Numer vouchera, np. HH-7K3M-Q9P2" autofocus autocomplete="off"><button>Sprawdź</button></form>
${body}</body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  );

function details(row, env) {
  const order = parseOrder(row.code);
  const [label, color] = statusOf(row);
  const what = order.amount ? [`Kwota ${row.value} zł – dowolne usługi`] : lines({ ...order, locale: 'pl' }, catalog).map((l) => `${l.qty} × ${l.name}`);
  const delivery = { pickup: 'papierowy – odbiór w gabinecie', locker: `papierowy – Paczkomat ${row.locker}; odbiorca: ${order.recipientName}, ${order.recipientEmail}, tel. ${row.phone}` }[row.delivery] || 'tylko PDF';
  const actions = [];
  if (row.status === 'active') actions.push(`<form method="post" action="${env.ADMIN_PATH}/use" onsubmit="return confirm('Oznaczyć voucher ${esc(row.number)} jako wykorzystany?')"><input type="hidden" name="number" value="${esc(row.number)}"><button>Oznacz jako wykorzystany</button></form>`);
  if (row.status !== 'pending') actions.push(`<a class="button" href="${esc(voucherLink(env.SITE_URL, { ...row, locale: 'pl' }))}" target="_blank" rel="noopener">Otwórz voucher (PDF do wydruku)</a>`);
  if (row.status !== 'pending' && row.email) actions.push(`<form method="post" action="${env.ADMIN_PATH}/resend"><input type="hidden" name="number" value="${esc(row.number)}"><button>Wyślij PDF ponownie do kupującego</button></form>`);
  return `<div class="card"><span class="status" style="background:${color}">${label}</span>
<h2>${esc(row.number)}</h2><dl>
<dt>Obejmuje</dt><dd>${what.map(esc).join('<br>')}</dd>
<dt>Wartość</dt><dd>${row.value} zł (zapłacono ${pln(row.paid)})</dd>
<dt>Ważny do</dt><dd>${date(row.valid_until)}</dd>
<dt>Dla / od</dt><dd>${esc(order.to || '—')} / ${esc(order.from || '—')}</dd>
<dt>Dedykacja</dt><dd>${esc(order.message || '—')}</dd>
<dt>Forma</dt><dd>${esc(delivery)}</dd>
<dt>Kupujący</dt><dd>${esc(row.email || '—')}</dd>
<dt>Kupiony</dt><dd>${date(row.paid_at || row.created_at)}</dd>
${row.used_at ? `<dt>Wykorzystany</dt><dd>${date(row.used_at)}</dd>` : ''}
</dl><div class="actions">${actions.join('')}</div></div>`;
}

async function list(env) {
  const { results } = await env.DB.prepare("SELECT * FROM vouchers WHERE status != 'pending' ORDER BY paid_at DESC LIMIT 50").all();
  if (!results.length) return '<p>Brak sprzedanych voucherów.</p>';
  const rows = results
    .map((r) => `<tr><td><a href="${env.ADMIN_PATH}?q=${esc(r.number)}">${esc(r.number)}</a></td><td>${date(r.paid_at)}</td><td>${r.value} zł</td><td>${statusOf(r)[0]}</td><td>${{ pickup: 'odbiór', locker: 'Paczkomat' }[r.delivery] || 'PDF'}</td><td>${esc(r.email)}</td></tr>`)
    .join('');
  return `<h2>Ostatnie vouchery</h2><table><tr><th>Numer</th><th>Kupiony</th><th>Wartość</th><th>Status</th><th>Forma</th><th>Kupujący</th></tr>${rows}</table>`;
}

export async function admin(request, env, sendVoucher) {
  if (!authorized(request, env)) {
    return new Response('Wymagane hasło', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Vouchery Hair & Hair", charset="UTF-8"' } });
  }
  const url = new URL(request.url);
  const find = (n) => env.DB.prepare('SELECT * FROM vouchers WHERE number = ?').bind(n).first();

  if (request.method === 'POST') {
    // przeglądarka sama dokleja hasło (Basic Auth) – POST tylko z tej samej strony (ochrona przed CSRF)
    if (request.headers.get('Origin') !== url.origin) return new Response('Forbidden', { status: 403 });
    const number = normalizeNumber((await request.formData()).get('number'));
    const row = number && (await find(number));
    if (!row) return new Response('Nie ma takiego vouchera', { status: 404 });
    const back = (msg) => new Response(null, { status: 303, headers: { Location: `${env.ADMIN_PATH}?q=${encodeURIComponent(number)}&msg=${encodeURIComponent(msg)}` } });
    if (url.pathname === `${env.ADMIN_PATH}/use` && row.status === 'active') {
      await env.DB.prepare("UPDATE vouchers SET status = 'used', used_at = ? WHERE number = ? AND status = 'active'").bind(new Date().toISOString(), number).run();
      return back('Oznaczono jako wykorzystany.');
    }
    if (url.pathname === `${env.ADMIN_PATH}/resend` && row.status !== 'pending' && row.email) {
      await sendVoucher(row, env, { clinicCopy: false });
      return back(`Wysłano PDF ponownie na ${row.email}.`);
    }
    return back('Nic nie zmieniono.');
  }

  const msg = url.searchParams.get('msg');
  const q = url.searchParams.get('q');
  let body = msg ? `<p class="msg">${esc(msg)}</p>` : '';
  if (q) {
    const number = normalizeNumber(q);
    const row = number && (await find(number));
    body += row ? details(row, env) : `<p class="msg">Nie znaleziono vouchera „${esc(q)}”. Sprawdź numer (format HH-XXXX-XXXX).</p>`;
  }
  return page(body + (await list(env)), env.ADMIN_PATH);
}
