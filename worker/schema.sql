-- Rejestr voucherów. status: pending (czeka na płatność) → active (opłacony, wysłany) → used | cancelled
CREATE TABLE IF NOT EXISTS vouchers (
  number      TEXT PRIMARY KEY,          -- HH-XXXX-XXXX
  token       TEXT NOT NULL,             -- losowy klucz w linku do PDF (strona /shop/vouchers/voucher/#numer.klucz)
  status      TEXT NOT NULL DEFAULT 'pending',
  code        TEXT NOT NULL,             -- kod zamówienia z kreatora (base64url JSON, src/assets/js/voucher.js)
  locale      TEXT NOT NULL,
  value       INTEGER NOT NULL,          -- wartość vouchera, zł
  paid        INTEGER NOT NULL,          -- do zapłaty (wartość + wysyłka), zł
  delivery    TEXT,                      -- NULL (sam PDF) | pickup | locker
  locker      TEXT,
  phone       TEXT,
  email       TEXT,                      -- kupujący (ze Stripe)
  session_id  TEXT,
  created_at  TEXT NOT NULL,
  paid_at     TEXT,
  valid_until TEXT,                      -- YYYY-MM-DD
  used_at     TEXT,
  note        TEXT
);
CREATE INDEX IF NOT EXISTS vouchers_created ON vouchers (created_at);
