// Wyciąga ocenę i liczbę opinii z publicznej strony profilu Booksy.
// Booksy osadza je jako dane strukturalne JSON-LD: "aggregateRating":{"ratingValue":5,"reviewCount":221}.
// Zwraca { rating, count } albo null, gdy formatu nie ma lub dane są bez sensu.
export function parseBooksyRating(html) {
  const match = /"aggregateRating"\s*:\s*(\{[^{}]*\})/.exec(html);
  if (!match) return null;

  let data;
  try {
    data = JSON.parse(match[1]);
  } catch {
    return null;
  }

  const rating = Number(data.ratingValue);
  const count = Number(data.reviewCount);
  if (!(rating >= 0 && rating <= 5) || !Number.isInteger(count) || count < 0) return null;

  return { rating, count };
}

// Wyciąga ocenę i liczbę opinii z ramki mapy Google (site.googleMapUrl).
// ⚠️ Nieoficjalny, nieopisany format – Google może go zmienić bez ostrzeżenia; wtedy zwraca null.
// Dane gabinetu: "<cid>"],"Nazwa",["Ruczaj 17a/lokal B","30-409 Kraków"],4.800000190734863,"Opinie: 26"
// Dopasowanie całej tej struktury (cid → nazwa → adres → ocena → liczba), żeby nie złapać innych miejsc z mapy.
export function parseGoogleEmbedRating(html, cid) {
  const re = new RegExp(
    `"${cid}"\\],"[^"]*",\\["[^"]*"(?:,"[^"]*")*\\],(\\d(?:\\.\\d+)?),"[^"\\d]*(\\d[\\d\\s.,]*)"`
  );
  const match = re.exec(html);
  if (!match) return null;

  const rating = Math.round(Number(match[1]) * 10) / 10; // 4.800000190734863 -> 4.8
  const count = Number(match[2].replace(/\D/g, ''));
  if (!(rating >= 0 && rating <= 5) || !Number.isInteger(count)) return null;

  return { rating, count };
}
