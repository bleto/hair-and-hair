# Tło vouchera

`voucher-bg.html` to wszystko, co jest na voucherze na stałe: kłosy, logo, „VOUCHER”, ikony, zdjęcie, karta „Dla / Bon ważny do” i stopka z adresem.
Dane z zamówienia (usługi albo kwota, opis/dedykacja, imię, data ważności, numer) dopisuje kod w polach `LAYOUT` z `src/assets/js/voucher.js`.

- Kłosy (`flowers.png`) są wycięte z vouchera papierowego gabinetu.
- Dwa zdjęcia (`PHOTOS` w HTML): Head SPA (`resources/treatments.jpg`) – gdy voucher ma tylko usługi Head SPA, i domyślne (`backgrounds/consultation.jpg`) – cała reszta, też voucher kwotowy. Wybór: `voucherTheme()` w `voucher.js`.
- Zmieniasz adres, telefon, zdjęcie albo teksty → popraw HTML i wygeneruj tło od nowa (poniżej).
- Przesuwasz kartę, linie albo kreski → popraw też `LAYOUT` w `voucher.js` i sprawdź podgląd na `/shop/vouchers/` oraz PDF.

## Generowanie (Chrome + ImageMagick)

```sh
cd design/voucher
for theme in "" headspa; do for lang in pl en; do
  name=voucher${theme:+-$theme}-$lang
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
    --allow-file-access-from-files --virtual-time-budget=5000 --window-size=1000,705 --force-device-scale-factor=2.48 \
    --screenshot=/tmp/$name.png "file://$PWD/voucher-bg.html?lang=$lang&theme=$theme"
  magick /tmp/$name.png -strip -quality 86 ../../src/assets/images/vouchers/$name.jpg            # PDF, 300 dpi
  magick /tmp/$name.png -strip -resize 1240x -quality 82 ../../src/assets/images/vouchers/$name.webp # podgląd na stronie
done; done
```
