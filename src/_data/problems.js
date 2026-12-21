// Strony o problemach skóry głowy i włosów: /problemy/ i /problemy/<slug>/ (tylko PL).
//
// ⚠️ Treści medyczne – przed publikacją musi je sprawdzić trycholog (Natalia).
// `published: false` = szkic: widoczny tylko w `npm run dev` (z banerem „SZKIC”), nie trafia do builda produkcyjnego.
// Po akceptacji zmień na `published: true`.
//
// Pola: bg – zdjęcie w nagłówku (1920×1100), cover – kwadratowe zdjęcie na kafelek /problemy/ (600×600), name – krótka nazwa (menu, karty), title/description – <title> i meta description,
// heading – opcjonalny dłuższy nagłówek H1 (domyślnie name), lead – wstęp (pod nagłówkiem i na karcie), sections – treść (html dozwolony), faq – pytania (też do schema FAQPage).

const DEV = process.env.ELEVENTY_RUN_MODE === 'serve' || process.env.ELEVENTY_RUN_MODE === 'watch';

const items = [
  {
    slug: 'wypadanie-wlosow-u-kobiet',
    published: true,
    bg: '/assets/images/problems/wypadanie-wlosow-u-kobiet-bg.webp',
    cover: '/assets/images/problems/wypadanie-wlosow-u-kobiet.webp', // zdjęcie: Pexels https://www.pexels.com/photo/8944848/ (licencja darmowa, bez podpisu)
    name: 'Wypadanie włosów u kobiet',
    title: 'Wypadanie włosów u kobiet – trycholog Kraków | Hair & Hair',
    description:
      'Wypadanie włosów u kobiet: najczęstsze przyczyny, kiedy warto się zaniepokoić i jak wygląda diagnostyka trychologiczna w gabinecie Hair & Hair w Krakowie.',
    heading: 'Wypadanie włosów u kobiet – przyczyny, diagnostyka i postępowanie',
    lead: 'Zauważasz coraz więcej włosów na szczotce, pod prysznicem lub na poduszce? A może masz wrażenie, że Twoje włosy stają się coraz rzadsze, tracą objętość, a fryzura nie wygląda już tak jak kiedyś?',
    sections: [
      {
        html: `<p>Wypadanie włosów u kobiet to problem, który może mieć wiele przyczyn. Często jest sygnałem zmian zachodzących w organizmie, zaburzeń cyklu wzrostu włosa lub problemów związanych bezpośrednio ze skórą głowy.</p>
<p><b>Kluczem do skutecznego postępowania jest ustalenie, dlaczego włosy wypadają</b>, a nie skupianie się wyłącznie na hamowaniu samego procesu.</p>`,
      },
      {
        h: 'Kiedy wypadanie włosów jest normalne?',
        html: `<p>Wypadanie włosów jest naturalnym elementem cyklu ich wzrostu. Każdy włos przechodzi przez kolejne fazy: wzrostu (anagen), przejściową (katagen) i spoczynku (telogen), po której następuje jego wypadnięcie.</p>
<p>Przyjmuje się, że utrata około <b>50–100 włosów dziennie</b> może mieścić się w granicach fizjologicznej normy. Warto jednak pamiętać, że ilość wypadających włosów jest indywidualna i zależy m.in. od gęstości fryzury, długości włosów oraz częstotliwości mycia.</p>
<p>Niepokój powinno wzbudzić przede wszystkim:</p>
<ul>
  <li>wyraźne zwiększenie ilości wypadających włosów,</li>
  <li>stopniowe zmniejszanie gęstości fryzury,</li>
  <li>poszerzający się przedziałek lub widoczne prześwity skóry głowy,</li>
  <li>utrata objętości kucyka,</li>
  <li>utrzymujące się nadmierne wypadanie włosów przez kilka tygodni lub miesięcy,</li>
  <li>pojawianie się miejscowego przerzedzenia lub ognisk całkowitej utraty włosów.</li>
</ul>
<p>Nie warto czekać, aż problem stanie się bardzo widoczny. Im wcześniej ustalimy jego przyczynę, tym większa szansa na wdrożenie odpowiedniego postępowania.</p>`,
      },
      {
        h: 'Jakie są najczęstsze przyczyny wypadania włosów u kobiet?',
        html: `<p>Wypadanie włosów rzadko ma tylko jedną przyczynę. Bardzo często jest wynikiem współwystępowania kilku czynników. Do najczęstszych należą:</p>
<h3>1. Zaburzenia hormonalne</h3>
<p>Zmiany w gospodarce hormonalnej mogą wpływać na cykl wzrostu włosów. Dotyczy to m.in. zaburzeń pracy tarczycy, <a href="/problemy/wypadanie-wlosow-tarczyca-pcos/">zespołu policystycznych jajników</a> oraz zmian hormonalnych związanych z ciążą, porodem czy okresem okołomenopauzalnym.</p>
<h3>2. Niedobory składników odżywczych</h3>
<p>Niewystarczająca podaż energii, białka, żelaza i innych składników odżywczych może zaburzać prawidłowy wzrost włosów. Szczególne znaczenie ma ocena gospodarki żelazowej, zwłaszcza w przypadku obfitych miesiączek lub restrykcyjnych diet.</p>
<h3>3. Zaburzenia pracy tarczycy</h3>
<p>Zarówno niedoczynność, jak i nadczynność tarczycy mogą wpływać na kondycję włosów. Wypadanie włosów może towarzyszyć również chorobom autoimmunologicznym tarczycy.</p>
<h3>4. Przewlekły stres i przebyte choroby</h3>
<p>Silny stres fizyczny lub psychiczny, infekcje przebiegające z gorączką, operacje czy inne obciążenia organizmu mogą prowadzić do <a href="/problemy/wypadanie-wlosow-ze-stresu/">łysienia telogenowego</a>. Charakterystyczne jest często nasilone, rozlane wypadanie włosów pojawiające się z opóźnieniem, zwykle po kilku miesiącach od czynnika wyzwalającego.</p>
<h3>5. Ciąża, poród i zmiany hormonalne</h3>
<p><a href="/problemy/wypadanie-wlosow-po-porodzie/">Po porodzie</a> wiele kobiet doświadcza nasilonego wypadania włosów. Jest to często związane ze zmianami cyklu włosowego i przejściowym zwiększeniem liczby włosów przechodzących w fazę telogenu.</p>
<h3>6. Choroby skóry głowy</h3>
<p><a href="/problemy/lojotokowe-zapalenie-skory-glowy/">Łojotokowe zapalenie skóry</a>, łuszczyca czy inne schorzenia skóry głowy mogą współistnieć z nadmiernym wypadaniem włosów i wymagają odpowiedniego rozpoznania oraz leczenia.</p>
<h3>7. Leki i czynniki związane ze stylem życia</h3>
<p>Niektóre leki, szybka utrata masy ciała, restrykcyjne diety, niedożywienie czy przewlekłe obciążenie organizmu również mogą wpływać na cykl wzrostu włosów.</p>`,
      },
      {
        h: 'Jak szukam przyczyny wypadania włosów?',
        html: `<p>W HAIR&amp;HAIR nie opieram postępowania wyłącznie na objawach. Zależy mi na możliwie szerokim spojrzeniu na problem, ponieważ kondycja włosów może odzwierciedlać zarówno stan skóry głowy, jak i ogólną kondycję organizmu.</p>
<p>Podczas <a href="/consultations/">konsultacji trychologicznej</a>:</p>
<ul>
  <li>przeprowadzam szczegółowy wywiad dotyczący zdrowia, stylu życia, diety, przyjmowanych leków i historii problemu,</li>
  <li>analizuję charakter oraz czas trwania wypadania włosów,</li>
  <li>wykonuję badanie skóry głowy i włosów w powiększeniu przy użyciu trichoskopu,</li>
  <li>oceniam m.in. gęstość włosów, różnorodność ich średnicy, ujścia mieszków włosowych oraz obraz skóry głowy,</li>
  <li>analizuję dostępne wyniki badań laboratoryjnych i wskazuję obszary, które mogą wymagać dalszej diagnostyki lekarskiej.</li>
</ul>
<p>W zależności od obrazu klinicznego i wywiadu może być potrzebna konsultacja dermatologiczna, endokrynologiczna lub wykonanie dodatkowych badań laboratoryjnych.</p>`,
      },
      {
        h: 'Co dalej? Indywidualny plan postępowania',
        html: `<p>Nie istnieje jeden preparat ani zabieg, który rozwiązuje wszystkie przyczyny wypadania włosów.</p>
<p>Dlatego kolejnym krokiem jest opracowanie <b>indywidualnego planu postępowania</b>, dostosowanego do rozpoznanego lub podejrzewanego mechanizmu problemu. Może on obejmować:</p>
<ul>
  <li>odpowiednio dobraną pielęgnację skóry głowy,</li>
  <li>wsparcie prawidłowej bariery i równowagi skóry głowy,</li>
  <li><a href="/treatments/">zabiegi trychologiczne</a> jako element wspomagający postępowanie,</li>
  <li>modyfikację codziennych nawyków pielęgnacyjnych,</li>
  <li>współpracę z lekarzem i wdrożenie leczenia dermatologicznego lub ogólnoustrojowego, jeśli jest wskazane.</li>
</ul>
<p>Moim celem jest nie tylko ograniczenie nadmiernego wypadania włosów, ale przede wszystkim znalezienie przyczyny problemu i stworzenie przemyślanego planu dalszego działania.</p>`,
      },
      {
        h: 'Kiedy warto zgłosić się do trychologa?',
        html: `<p>Jeśli zauważasz, że Twoje włosy wypadają intensywniej niż dotychczas, tracą gęstość lub ich wygląd wyraźnie się zmienia, nie musisz czekać, aż problem się pogłębi.</p>
<p>Podczas konsultacji w HAIR&amp;HAIR w Krakowie przyjrzymy się kondycji Twoich włosów i skóry głowy, przeanalizujemy możliwe przyczyny problemu i ustalimy dalsze kroki.</p>
<p><b>Zacznijmy od znalezienia przyczyny, a nie od przypadkowego dobierania kolejnych preparatów.</b></p>
<p><a href="/booking/">Umów konsultację trychologiczną w Krakowie →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Ile włosów dziennie może wypadać?',
        a: 'Utrata od kilkudziesięciu do około 100 włosów dziennie mieści się w normie. Niepokojące jest wyraźne nasilenie wypadania utrzymujące się przez kilka tygodni lub widoczne przerzedzenie.',
      },
      {
        q: 'Czy wypadanie włosów u kobiet mija samo?',
        a: 'Jeśli przyczyna jest przejściowa (stres, choroba, poród), wypadanie zwykle mija w ciągu kilku miesięcy. Łysienie androgenowe ma jednak charakter postępujący, dlatego warto działać jak najwcześniej.',
      },
      {
        q: 'Po jakim czasie widać efekty terapii?',
        a: 'Pierwsze efekty zwykle widać po około 3 miesiącach, a pełniejsze po około pół roku – tyle potrzebują nowe włosy, żeby urosnąć.',
      },
    ],
  },

  {
    slug: 'wypadanie-wlosow-po-porodzie',
    published: true,
    bg: '/assets/images/problems/wypadanie-wlosow-po-porodzie-bg.webp',
    cover: '/assets/images/problems/wypadanie-wlosow-po-porodzie.webp', // zdjęcie: Pexels https://www.pexels.com/photo/7282831/ (licencja darmowa, bez podpisu)
    name: 'Wypadanie włosów po porodzie',
    title: 'Wypadanie włosów po porodzie – trycholog Kraków | Hair & Hair',
    description:
      'Wypadanie włosów po porodzie: dlaczego się pojawia, ile trwa i kiedy warto skonsultować się z trychologiem. Gabinet Hair & Hair w Krakowie.',
    heading: 'Wypadanie włosów po porodzie – dlaczego włosy wypadają i jak sobie pomóc?',
    lead: 'Zauważasz coraz więcej włosów na szczotce, pod prysznicem, a może masz wrażenie, że z dnia na dzień Twoja fryzura traci objętość? Wypadanie włosów po porodzie to częsty problem, z którym zmaga się wiele kobiet w pierwszych miesiącach macierzyństwa.',
    sections: [
      {
        html: `<p>Choć może być niepokojące, najczęściej jest <b>naturalnym następstwem zmian hormonalnych</b> zachodzących w organizmie po ciąży.</p>`,
      },
      {
        h: 'Dlaczego włosy wypadają po porodzie?',
        html: `<p>W czasie ciąży podwyższone stężenie estrogenów wydłuża fazę wzrostu włosów (anagen). Dzięki temu wiele kobiet zauważa, że ich włosy stają się gęstsze i mniej wypadają.</p>
<p>Po porodzie poziom estrogenów obniża się, a większa liczba włosów jednocześnie przechodzi w fazę spoczynku (telogen). W konsekwencji, zwykle po około <b>2–4 miesiącach od porodu</b>, pojawia się nasilone, rozlane wypadanie włosów. Zjawisko to nazywamy <b>łysieniem telogenowym poporodowym</b>.</p>`,
      },
      {
        h: 'Jak długo trwa wypadanie włosów po porodzie?',
        html: `<p>Najczęściej nasilone wypadanie włosów utrzymuje się przez kilka miesięcy i stopniowo ustępuje. U większości kobiet gęstość włosów poprawia się w ciągu <b>6–12 miesięcy po porodzie</b>.</p>
<p>Jeśli jednak wypadanie jest bardzo intensywne, utrzymuje się dłużej niż rok lub towarzyszy mu wyraźne przerzedzenie włosów, warto poszukać innych możliwych przyczyn. Znaczenie mogą mieć m.in. niedobory składników odżywczych, <a href="/problemy/wypadanie-wlosow-tarczyca-pcos/">zaburzenia pracy tarczycy</a> czy inne czynniki zdrowotne.</p>`,
      },
      {
        h: 'Co możesz zrobić w domu?',
        html: `<p>W okresie poporodowego wypadania włosów warto zadbać przede wszystkim o organizm i delikatną pielęgnację:</p>
<ul>
  <li>Zadbaj o odpowiednią podaż białka i różnorodną, odżywczą dietę.</li>
  <li>Unikaj restrykcyjnych diet i gwałtownej utraty masy ciała.</li>
  <li>Ogranicz nadmierne obciążanie włosów ciasnymi upięciami i intensywną stylizacją.</li>
  <li>Stosuj delikatną pielęgnację dopasowaną do potrzeb skóry głowy.</li>
  <li>Nie sięgaj po suplementy i preparaty na porost włosów bez wcześniejszej oceny potrzeb organizmu.</li>
</ul>
<p>Pamiętaj, że samo stosowanie wcierek czy suplementów nie rozwiąże każdej przyczyny wypadania włosów.</p>`,
      },
      {
        h: 'Jak mogę Ci pomóc w HAIR&HAIR?',
        html: `<p>Wypadanie włosów po porodzie nie zawsze wynika wyłącznie ze zmian hormonalnych. Dlatego podczas <a href="/consultations/">konsultacji trychologicznej</a> przyglądam się nie tylko kondycji skóry głowy i włosów, ale również historii Twojego problemu oraz czynnikom, które mogą wpływać na ich wzrost.</p>
<p>Wykonuję badanie trichoskopowe, analizuję dostępne wyniki badań laboratoryjnych i pomagam określić, czy obserwowane wypadanie ma charakter typowy dla okresu poporodowego, czy wymaga szerszej diagnostyki.</p>
<p>Na tej podstawie przygotowuję indywidualne zalecenia dotyczące pielęgnacji i dalszego postępowania. Jeśli sytuacja tego wymaga, wskazuję również potrzebę konsultacji lekarskiej.</p>
<p><b>Macierzyństwo to czas wielu zmian. Nie musisz jednak pozostawać sama z problemem wypadających włosów.</b></p>
<p><a href="/booking/">Umów konsultację trychologiczną w HAIR&amp;HAIR w Krakowie →</a> i sprawdź, czego potrzebują Twoje włosy.</p>`,
      },
    ],
    faq: [
      {
        q: 'Czy wypadanie włosów po porodzie jest normalne?',
        a: 'Tak. Nasilone wypadanie 2–4 miesiące po porodzie dotyczy wielu kobiet i wynika ze zmian hormonalnych. Zwykle jest przejściowe.',
      },
      {
        q: 'Czy włosy odrosną?',
        a: 'W zdecydowanej większości przypadków tak – gęstość włosów poprawia się zwykle w ciągu 6–12 miesięcy od porodu. Jeśli tak się nie dzieje, warto poszukać innej przyczyny.',
      },
    ],
  },

  {
    slug: 'lojotokowe-zapalenie-skory-glowy',
    published: true,
    bg: '/assets/images/problems/lojotokowe-zapalenie-skory-glowy-bg.webp',
    cover: '/assets/images/problems/lojotokowe-zapalenie-skory-glowy.webp', // zdjęcie: Pexels https://www.pexels.com/photo/28994390/ (licencja darmowa, bez podpisu)
    name: 'Łojotokowe zapalenie skóry głowy',
    title: 'Łojotokowe zapalenie skóry głowy (ŁZS) – trycholog Kraków | Hair & Hair',
    description:
      'Łojotokowe zapalenie skóry głowy (ŁZS): objawy, rozpoznanie i dobór pielęgnacji skóry głowy. Konsultacja trychologiczna w Hair & Hair w Krakowie.',
    heading: 'Łojotokowe zapalenie skóry głowy (ŁZS) – objawy i pielęgnacja',
    lead: 'Swędząca skóra głowy, nawracający łupież, zaczerwienienie lub nadmierne przetłuszczanie? To mogą być pierwsze objawy łojotokowego zapalenia skóry (ŁZS) – przewlekłej, nawrotowej choroby zapalnej skóry, która często obejmuje również owłosioną skórę głowy.',
    sections: [
      {
        h: 'Jak rozpoznać ŁZS?',
        html: `<p>Do najczęstszych objawów należą:</p>
<ul>
  <li><a href="/problemy/lupiez/">łupież</a>, często o tłustym, żółtawym charakterze,</li>
  <li>świąd i podrażnienie skóry głowy,</li>
  <li>zaczerwienienie,</li>
  <li>nadmierne przetłuszczanie skóry,</li>
  <li>nawracające złuszczanie naskórka.</li>
</ul>
<p>Warto pamiętać, że podobne objawy mogą występować również w innych schorzeniach, np. łuszczycy skóry głowy. Dlatego <b>istotne jest właściwe rozpoznanie problemu</b>.</p>`,
      },
      {
        h: 'Jak mogę Ci pomóc w HAIR&HAIR?',
        html: `<p>Podczas <a href="/consultations/">konsultacji trychologicznej</a> oceniam stan skóry głowy, wykonuję badanie trichoskopowe i analizuję charakter występujących zmian.</p>
<p>Na tej podstawie pomagam dobrać odpowiednią pielęgnację skóry głowy, wskazuję dalsze postępowanie i – jeśli istnieje taka potrzeba – rekomenduję konsultację dermatologiczną.</p>
<p><b>Nie musisz przyzwyczajać się do ciągłego świądu, łupieżu i nawracających podrażnień.</b> Warto sprawdzić, co jest przyczyną problemu i jak odpowiednio zadbać o skórę głowy.</p>
<p><a href="/booking/">Umów konsultację trychologiczną w HAIR&amp;HAIR w Krakowie →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Czy ŁZS da się wyleczyć raz na zawsze?',
        a: 'To choroba przewlekła i ma skłonność do nawrotów. Dobrze dobrana pielęgnacja pozwala jednak na długo wyciszyć objawy i szybko reagować, gdy wracają.',
      },
      {
        q: 'Czy ŁZS powoduje wypadanie włosów?',
        a: 'Stan zapalny może nasilać wypadanie włosów. Po wyciszeniu zmian wypadanie zwykle się zmniejsza.',
      },
      {
        q: 'Jak często myć włosy przy ŁZS?',
        a: 'Zwykle raczej częściej niż rzadziej – regularne mycie usuwa nadmiar łoju i łuski. Konkretny schemat mycia i dobór szamponów ustalam indywidualnie.',
      },
    ],
  },

  {
    slug: 'lupiez',
    published: true,
    bg: '/assets/images/problems/lupiez-bg.webp',
    cover: '/assets/images/problems/lupiez.webp', // zdjęcie: Pexels https://www.pexels.com/photo/5241036/ (licencja darmowa, bez podpisu)
    name: 'Łupież',
    title: 'Łupież suchy i tłusty – trycholog Kraków | Hair & Hair',
    description:
      'Łupież suchy i tłusty: skąd się bierze, dlaczego wraca mimo szamponów i jak trycholog pomaga znaleźć przyczynę. Gabinet Hair & Hair w Krakowie.',
    heading: 'Łupież – przyczyny, objawy i pielęgnacja skóry głowy',
    lead: 'Białe drobinki na ubraniach, widoczne płatki naskórka na włosach, a może uporczywe swędzenie skóry głowy? Łupież to jeden z najczęstszych problemów skóry głowy, który może mieć różne przyczyny i postacie.',
    sections: [
      {
        html: `<p>Najczęściej wyróżniamy <b>łupież suchy</b>, objawiający się drobnymi, białymi, łatwo osypującymi się łuskami, oraz <b>łupież tłusty</b>, któremu towarzyszą większe, żółtawe i przylegające do skóry złuszczenia, często z nadmiernym przetłuszczaniem.</p>`,
      },
      {
        h: 'Dlaczego pojawia się łupież?',
        html: `<p>Do jego powstawania mogą przyczyniać się m.in. zaburzenia procesu złuszczania naskórka, aktywność drożdżaków z rodzaju <i>Malassezia</i>, indywidualne predyspozycje oraz zaburzenia równowagi skóry głowy.</p>
<p>Nawracający łupież może być również jednym z objawów <a href="/problemy/lojotokowe-zapalenie-skory-glowy/">łojotokowego zapalenia skóry (ŁZS)</a>. Dlatego tak <b>ważne jest właściwe rozpoznanie problemu</b>.</p>`,
      },
      {
        h: 'Jak mogę Ci pomóc w HAIR&HAIR?',
        html: `<p>Podczas <a href="/consultations/">konsultacji trychologicznej</a> oceniam stan skóry głowy, wykonuję badanie trichoskopowe i analizuję charakter występującego złuszczania.</p>
<p>Na tej podstawie pomagam dobrać odpowiednią pielęgnację, wskazuję dalsze postępowanie i – jeśli istnieje taka potrzeba – rekomenduję konsultację dermatologiczną.</p>
<p><b>Łupież nie musi być problemem, z którym będziesz zmagać się bez końca.</b> Zamiast sięgać po kolejne przypadkowe szampony, warto sprawdzić, czego naprawdę potrzebuje Twoja skóra głowy.</p>
<p><a href="/booking/">Umów konsultację trychologiczną w HAIR&amp;HAIR w Krakowie →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Czy łupież jest zaraźliwy?',
        a: 'Nie, łupieżem nie można się zarazić.',
      },
      {
        q: 'Jak szybko można pozbyć się łupieżu?',
        a: 'Przy dobrze dobranej pielęgnacji poprawa zwykle pojawia się po kilku tygodniach. Przy skłonności do łupieżu ważna jest też profilaktyka.',
      },
      {
        q: 'Kiedy z łupieżem iść do lekarza?',
        a: 'Gdy skóra głowy jest silnie zaczerwieniona, sączy się, boli, pojawiają się miejsca bez włosów albo podobne zmiany występują także poza skórą głowy.',
      },
    ],
  },

  {
    // Tekst od Natalii (2026-12-09): jedna strona dla kobiet i mężczyzn – łysienia androgenowego nie rozdzielamy na płcie.
    slug: 'lysienie-androgenowe',
    published: true,
    bg: '/assets/images/problems/lysienie-androgenowe-bg.webp',
    cover: '/assets/images/problems/lysienie-androgenowe.webp', // zdjęcie: Pexels https://www.pexels.com/photo/12474260/ (licencja darmowa, bez podpisu)
    name: 'Łysienie androgenowe',
    title: 'Łysienie androgenowe – objawy i diagnostyka | Trycholog Kraków',
    description:
      'Łysienie androgenowe u kobiet i mężczyzn: objawy, trichoskopia i jak terapia trychologiczna może wspierać leczenie dermatologiczne. Konsultacja w Hair & Hair w Krakowie.',
    heading: 'Łysienie androgenowe – objawy i diagnostyka',
    lead: 'Łysienie androgenowe to przewlekła, postępująca choroba prowadząca do stopniowej miniaturyzacji mieszków włosowych i zmniejszenia gęstości włosów. Może dotyczyć zarówno kobiet, jak i mężczyzn, choć jej obraz kliniczny może być odmienny w zależności od płci.',
    sections: [
      {
        html: `<p>Charakterystycznym objawem jest stopniowe przerzedzanie włosów, zmniejszenie ich grubości oraz zmiany w rozmieszczeniu utraty włosów.</p>`,
      },
      {
        h: 'Jak mogę Ci pomóc w HAIR&HAIR?',
        html: `<p>Podczas <a href="/consultations/">konsultacji trychologicznej</a> oceniam kondycję skóry głowy i włosów, wykonuję badanie trichoskopowe oraz zwracam uwagę na cechy mogące wskazywać na miniaturyzację mieszków włosowych.</p>
<p>Łysienie androgenowe wymaga rozpoznania i prowadzenia leczenia przez lekarza dermatologa. Moje wieloletnie doświadczenie pokazuje jednak, że wartościowym podejściem jest połączenie leczenia dermatologicznego z odpowiednio dobraną terapią trychologiczną. Farmakoterapia stanowi podstawę postępowania, natomiast działania trychologiczne mogą ją uzupełniać, wspierając pielęgnację skóry głowy i kondycję włosów.</p>
<p>W HAIR&amp;HAIR stawiam na świadome, indywidualne podejście i współpracę różnych specjalistów.</p>
<p><a href="/booking/">Umów konsultację trychologiczną w HAIR&amp;HAIR w Krakowie →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Czy łysienie androgenowe dotyczy tylko mężczyzn?',
        a: 'Nie. Łysienie androgenowe występuje zarówno u mężczyzn, jak i u kobiet, choć jego obraz może się różnić w zależności od płci.',
      },
      {
        q: 'Kto leczy łysienie androgenowe?',
        a: 'Rozpoznanie i leczenie prowadzi lekarz dermatolog – podstawą jest farmakoterapia. Terapia trychologiczna może ją uzupełniać, wspierając pielęgnację skóry głowy i kondycję włosów.',
      },
      {
        q: 'Kiedy zgłosić się na konsultację?',
        a: 'Gdy zauważysz, że włosy stopniowo się przerzedzają lub stają się cieńsze. Trichoskopia pozwala ocenić, czy widoczne są cechy miniaturyzacji mieszków włosowych.',
      },
    ],
  },

  {
    slug: 'swedzaca-skora-glowy',
    published: true,
    bg: '/assets/images/problems/swedzaca-skora-glowy-bg.webp',
    cover: '/assets/images/problems/swedzaca-skora-glowy.webp', // zdjęcie: Pexels https://www.pexels.com/photo/8334679/ (licencja darmowa, bez podpisu)
    name: 'Swędząca skóra głowy',
    title: 'Swędząca skóra głowy – przyczyny i pomoc | Trycholog Kraków',
    description:
      'Świąd skóry głowy: najczęstsze przyczyny swędzenia i pieczenia oraz diagnostyka trychologiczna. Konsultacja w Hair & Hair w Krakowie.',
    heading: 'Świąd skóry głowy – przyczyny i diagnostyka',
    lead: 'Swędzenie skóry głowy, uczucie pieczenia lub nieprzyjemne napięcie? Świąd to częsta dolegliwość, która może być pierwszym sygnałem problemów ze skórą głowy. Nie zawsze musi jednak towarzyszyć mu widoczne zaczerwienienie czy złuszczanie naskórka.',
    sections: [
      {
        h: 'Co może powodować świąd skóry głowy?',
        html: `<p>Przyczyn może być wiele. Świąd może towarzyszyć m.in.:</p>
<ul>
  <li><a href="/problemy/lojotokowe-zapalenie-skory-glowy/">łojotokowemu zapaleniu skóry</a> i łuszczycy,</li>
  <li><a href="/problemy/lupiez/">łupieżowi</a> i nadmiernemu złuszczaniu naskórka,</li>
  <li>podrażnieniom i reakcjom alergicznym na kosmetyki,</li>
  <li>nadmiernemu przesuszeniu skóry głowy,</li>
  <li>niektórym rodzajom łysienia, w tym schorzeniom przebiegającym ze stanem zapalnym mieszków włosowych.</li>
</ul>
<p>Dlatego <b>nie warto traktować świądu wyłącznie jako problemu pielęgnacyjnego</b>. Może być objawem wymagającym szerszej diagnostyki.</p>`,
      },
      {
        h: 'Jak mogę Ci pomóc w HAIR&HAIR?',
        html: `<p>Podczas <a href="/consultations/">konsultacji trychologicznej</a> przeprowadzam szczegółowy wywiad, oceniam stan skóry głowy i wykonuję badanie trichoskopowe. Pomaga mi to przyjrzeć się skórze i mieszkom włosowym oraz określić, czy problem wymaga dalszej diagnostyki dermatologicznej.</p>
<p>Na podstawie obserwacji i wywiadu pomagam dobrać odpowiednią pielęgnację oraz wskazuję dalsze kroki postępowania.</p>
<p><b>Swędząca skóra głowy to nie coś, do czego musisz się przyzwyczajać.</b> Warto znaleźć przyczynę dolegliwości, zamiast jedynie łagodzić jej objawy.</p>
<p><a href="/booking/">Umów konsultację trychologiczną w HAIR&amp;HAIR w Krakowie →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Czy swędząca skóra głowy może powodować wypadanie włosów?',
        a: 'Samo swędzenie nie, ale stan zapalny skóry głowy i częste drapanie mogą nasilać wypadanie. Dlatego warto znaleźć i usunąć przyczynę świądu.',
      },
      {
        q: 'Czy częste mycie pomaga na swędzenie?',
        a: 'To zależy od przyczyny. Przy łojotoku regularne mycie pomaga, przy przesuszeniu i podrażnieniu ważniejszy jest łagodny szampon i letnia woda.',
      },
      {
        q: 'Czy swędzenie po farbowaniu to alergia?',
        a: 'Może to być podrażnienie albo alergia kontaktowa na składnik farby. Jeśli pojawia się obrzęk, sączenie lub silne pieczenie, skonsultuj się z lekarzem przed kolejnym farbowaniem.',
      },
    ],
  },

  {
    slug: 'bol-skory-glowy',
    published: true,
    bg: '/assets/images/problems/bol-skory-glowy-bg.webp',
    cover: '/assets/images/problems/bol-skory-glowy.webp', // zdjęcie: Pexels https://www.pexels.com/photo/12986130/ (licencja darmowa, bez podpisu)
    name: 'Ból skóry głowy',
    heading: 'Ból skóry głowy – czym jest trichodynia?',
    title: 'Ból skóry głowy (trichodynia) – trycholog Kraków | Hair & Hair',
    description:
      'Ból, pieczenie lub tkliwość skóry głowy bez widocznych zmian? Czym jest trichodynia, z czym może współwystępować i jak wygląda diagnostyka. Trycholog w Krakowie.',
    lead: 'Czy zdarza Ci się odczuwać ból skóry głowy, nawet gdy nie widzisz na niej żadnych zmian? Nieprzyjemne uczucie napięcia, pieczenia, kłucia lub tkliwości przy dotyku może być objawem określanym jako trichodynia.',
    sections: [
      {
        html: `<p>Dolegliwości mogą pojawiać się podczas czesania, dotykania skóry, poruszania włosami, a czasem występować samoistnie. Niektóre osoby opisują je jako ból u nasady włosów lub wrażenie, jakby skóra głowy była „obolała”.</p>
<p>Przyczyny trichodynii nie są do końca poznane. Dolegliwości mogą współwystępować m.in. z nadmiernym wypadaniem włosów, <a href="/problemy/wypadanie-wlosow-ze-stresu/">stresem</a> lub zaburzeniami czucia skóry. Warto jednak pamiętać, że <b>ból skóry głowy może mieć również inne podłoże i wymagać diagnostyki</b>.</p>`,
      },
      {
        h: 'Jak mogę Ci pomóc w HAIR&HAIR?',
        html: `<p>Podczas <a href="/consultations/">konsultacji</a> przeprowadzam szczegółowy wywiad, oceniam skórę głowy i włosy oraz wykonuję badanie trichoskopowe. Analizuję charakter dolegliwości i sprawdzam, czy towarzyszą im inne niepokojące objawy.</p>
<p>Pomagam określić, czy problem wymaga dalszej diagnostyki dermatologicznej lub lekarskiej, a także wskazuję odpowiednie kierunki dalszego postępowania.</p>
<p><b>Ból skóry głowy nie jest czymś, co trzeba ignorować.</b> Jeśli odczuwasz tkliwość, pieczenie lub nieprzyjemne napięcie, warto sprawdzić, co może być przyczyną tych dolegliwości.</p>
<p><a href="/booking/">Umów konsultację trychologiczną w HAIR&amp;HAIR w Krakowie →</a></p>`,
      },
    ],
    faq: [], // bez FAQ do czasu akceptacji pytań przez trychologa – sekcja FAQ i schema FAQPage pokazują się tylko, gdy są pytania
  },

  {
    slug: 'wypadanie-wlosow-tarczyca-pcos',
    published: true,
    bg: '/assets/images/problems/wypadanie-wlosow-tarczyca-pcos-bg.webp',
    cover: '/assets/images/problems/wypadanie-wlosow-tarczyca-pcos.webp', // zdjęcie: Pexels https://www.pexels.com/photo/8012050/ (licencja darmowa, bez podpisu)
    name: 'Wypadanie włosów a tarczyca i PCOS',
    title: 'Wypadanie włosów a tarczyca i PCOS – trycholog Kraków | Hair & Hair',
    description:
      'Jak choroby tarczycy i PCOS wpływają na włosy i jak wygląda diagnostyka trychologiczna przy wypadaniu włosów. Gabinet Hair & Hair w Krakowie.',
    lead: 'Nadmierne wypadanie włosów może mieć związek z zaburzeniami hormonalnymi i metabolicznymi. Jednymi z czynników, które warto uwzględnić podczas diagnostyki, są choroby tarczycy oraz zespół policystycznych jajników (PCOS).',
    sections: [
      {
        h: 'Jak tarczyca wpływa na włosy?',
        html: `<p>Zarówno niedoczynność, jak i nadczynność tarczycy mogą zaburzać cykl wzrostu włosów. Często obserwuje się wtedy <b>nasilone, rozlane wypadanie</b>, a także pogorszenie kondycji i struktury włosów. W przypadku chorób autoimmunologicznych tarczycy, takich jak Hashimoto, warto również uwzględnić współistniejące czynniki mogące wpływać na kondycję włosów.</p>`,
      },
      {
        h: 'Wypadanie włosów a PCOS',
        html: `<p>Zespół policystycznych jajników może wiązać się z podwyższonym stężeniem androgenów lub zwiększoną wrażliwością mieszków włosowych na ich działanie. U części kobiet może to prowadzić do <b>stopniowego przerzedzania włosów</b>, szczególnie w okolicy czołowej i na szczycie głowy. Obraz ten może przypominać łysienie androgenowe.</p>`,
      },
      {
        h: 'Jak mogę Ci pomóc w HAIR&HAIR?',
        html: `<p>Podczas <a href="/consultations/">konsultacji trychologicznej</a> przeprowadzam szczegółowy wywiad, oceniam kondycję skóry głowy i włosów oraz wykonuję badanie trichoskopowe. Analizuję również dostępne wyniki badań laboratoryjnych i zwracam uwagę na możliwe czynniki wpływające na cykl wzrostu włosów.</p>
<p>Na tej podstawie pomagam określić, jakie obszary wymagają dalszej diagnostyki, dobrać odpowiednią pielęgnację i zaplanować dalsze postępowanie. W przypadku podejrzenia zaburzeń hormonalnych lub chorób tarczycy wskazuję potrzebę konsultacji z odpowiednim lekarzem.</p>
<p><b>Wypadanie włosów to nie zawsze wyłącznie problem skóry głowy.</b> Warto spojrzeć na nie szerzej i poszukać przyczyny, zamiast skupiać się jedynie na objawach.</p>
<p><a href="/booking/">Umów konsultację trychologiczną w HAIR&amp;HAIR w Krakowie →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Czy po wyrównaniu tarczycy włosy odrosną?',
        a: 'Zwykle tak, ale potrzeba czasu – pierwsze efekty widać po kilku miesiącach od wyrównania wyników. Jeśli wypadanie nie mija, warto sprawdzić, czy nie nałożyła się inna przyczyna.',
      },
      {
        q: 'Czy przy PCOS zawsze wypadają włosy?',
        a: 'Nie. Przerzedzenie włosów dotyczy części kobiet z PCOS, a jego nasilenie jest bardzo różne.',
      },
      {
        q: 'Czy trycholog może zlecić badania hormonalne?',
        a: 'Trycholog może podpowiedzieć, które badania warto omówić z lekarzem, ale o diagnostyce i leczeniu hormonalnym decyduje lekarz.',
      },
    ],
  },

  {
    slug: 'wypadanie-wlosow-ze-stresu',
    published: true,
    bg: '/assets/images/problems/wypadanie-wlosow-ze-stresu-bg.webp',
    cover: '/assets/images/problems/wypadanie-wlosow-ze-stresu.webp', // zdjęcie: Pexels https://www.pexels.com/photo/36933874/ (licencja darmowa, bez podpisu)
    name: 'Wypadanie włosów ze stresu',
    title: 'Wypadanie włosów ze stresu – trycholog Kraków | Hair & Hair',
    description:
      'Wypadanie włosów a stres: jak przewlekły stres wpływa na cykl wzrostu włosa i dlaczego wypadanie pojawia się po kilku miesiącach. Trycholog w Krakowie.',
    heading: 'Wypadanie włosów a stres – jak przewlekły stres wpływa na włosy?',
    lead: 'Stres jest dziś częścią codzienności. Często mówimy, że żyjemy w stresie, nie zastanawiając się jednak, jak długotrwałe napięcie wpływa na funkcjonowanie naszego organizmu – również na kondycję włosów.',
    sections: [
      {
        html: `<p>Silny lub przewlekły stres może zaburzać cykl wzrostu włosa. Pod jego wpływem organizm uruchamia reakcję stresową, w której uczestniczą m.in. nadnercza produkujące kortyzol. Długotrwałe pobudzenie układu odpowiedzialnego za reakcję na stres może wpływać na wiele procesów fizjologicznych, a u części osób przyczyniać się do nasilonego wypadania włosów.</p>
<p>Jednym z możliwych następstw jest <b>łysienie telogenowe</b> – większa liczba włosów przedwcześnie przechodzi w fazę spoczynku, a następnie wypada. Co ważne, wypadanie często pojawia się dopiero <b>po około 2–3 miesiącach od stresującego wydarzenia</b>. Dlatego nie zawsze łączymy je z przyczyną.</p>`,
      },
      {
        h: 'Jak mogę Ci pomóc w HAIR&HAIR?',
        html: `<p>Podczas <a href="/consultations/">konsultacji</a> przeprowadzam szczegółowy wywiad, oceniam skórę głowy i włosy oraz wykonuję badanie trichoskopowe. Zwracam uwagę na charakter i nasilenie wypadania, a także możliwe czynniki, które mogły wpłynąć na cykl wzrostu włosów.</p>
<p>Pomagam ocenić, czy obraz może odpowiadać łysieniu telogenowemu i czy potrzebna jest dalsza diagnostyka. Wspólnie szukamy przyczyn problemu, zamiast skupiać się wyłącznie na samym wypadaniu.</p>
<p><b>Nie każde wypadanie włosów jest skutkiem stresu, ale przewlekłego napięcia nie warto bagatelizować.</b></p>
<p><a href="/booking/">Umów konsultację trychologiczną w HAIR&amp;HAIR w Krakowie →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Czy włosy odrosną po wypadaniu ze stresu?',
        a: 'W większości przypadków tak. Gdy przyczyna minie, włosy zaczynają odrastać, a pełną gęstość odzyskują zwykle w ciągu kilku do kilkunastu miesięcy.',
      },
      {
        q: 'Po jakim czasie od stresu wypadają włosy?',
        a: 'Najczęściej po około 2–3 miesiącach od stresującego wydarzenia, choroby czy porodu.',
      },
      {
        q: 'Czy mogę przyspieszyć odrost?',
        a: 'Dobrze dobrana pielęgnacja, wyrównanie niedoborów i zabiegi trychologiczne wspierają odrost, ale włosy i tak rosną około 1 cm na miesiąc – potrzebna jest cierpliwość.',
      },
    ],
  },

  {
    slug: 'przetluszczajaca-sie-skora-glowy',
    published: true,
    bg: '/assets/images/problems/przetluszczajaca-sie-skora-glowy-bg.webp',
    cover: '/assets/images/problems/przetluszczajaca-sie-skora-glowy.webp', // zdjęcie: Pexels https://www.pexels.com/photo/23349900/ (licencja darmowa, bez podpisu)
    name: 'Przetłuszczająca się skóra głowy',
    title: 'Przetłuszczająca się skóra głowy – trycholog Kraków | Hair & Hair',
    description:
      'Włosy przetłuszczają się kilka godzin po myciu? Przyczyny nadmiernego przetłuszczania skóry głowy i dobór pielęgnacji. Trycholog w Krakowie.',
    heading: 'Przetłuszczająca się skóra głowy – przyczyny i pielęgnacja',
    lead: 'Czy Twoje włosy tracą świeżość już kilka godzin po umyciu? Przetłuszczanie skóry głowy to częsty problem, który może wynikać z nadmiernej aktywności gruczołów łojowych.',
    sections: [
      {
        html: `<p>Sebum pełni ważną funkcję ochronną – zabezpiecza skórę przed nadmierną utratą wilgoci. Problem pojawia się wtedy, gdy jest go zbyt dużo lub jego wydzielanie zmienia się pod wpływem różnych czynników.</p>
<p>Na przetłuszczanie mogą wpływać m.in. predyspozycje genetyczne, gospodarka hormonalna, stres, a także niektóre schorzenia skóry głowy. Nadmiar sebum może również sprzyjać powstawaniu problemów, takich jak <a href="/problemy/lojotokowe-zapalenie-skory-glowy/">łojotokowe zapalenie skóry</a>.</p>`,
      },
      {
        h: 'Jak mogę Ci pomóc w HAIR&HAIR?',
        html: `<p>Podczas <a href="/consultations/">konsultacji</a> oceniam stan skóry głowy, wykonuję badanie trichoskopowe i analizuję dotychczasową pielęgnację. Pomagam określić możliwe przyczyny nadmiernego przetłuszczania oraz dobrać odpowiednie produkty i częstotliwość mycia.</p>
<p>Jeśli obraz skóry wskazuje na problem wymagający diagnostyki dermatologicznej, rekomenduję dalszą konsultację lekarską.</p>
<p><b>Częste mycie nie jest błędem.</b> Ważne, aby dobrać sposób pielęgnacji do potrzeb skóry głowy, zamiast próbować na siłę ograniczać wydzielanie sebum.</p>
<p><a href="/booking/">Umów konsultację trychologiczną w HAIR&amp;HAIR w Krakowie →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Czy suchy szampon szkodzi skórze głowy?',
        a: 'Stosowany okazjonalnie nie, ale używany codziennie zamiast mycia może zatykać ujścia mieszków włosowych i podrażniać skórę głowy.',
      },
      {
        q: 'Czy dieta wpływa na przetłuszczanie włosów?',
        a: 'Wpływ diety jest indywidualny i słabiej udokumentowany niż wpływ hormonów czy pielęgnacji. Zrównoważona dieta na pewno nie zaszkodzi, ale rzadko jest jedyną przyczyną.',
      },
      {
        q: 'Czy przetłuszczająca się skóra głowy powoduje wypadanie włosów?',
        a: 'Samo przetłuszczanie nie, ale towarzyszący mu stan zapalny skóry głowy może nasilać wypadanie. Warto to sprawdzić w trichoskopie.',
      },
    ],
  },
];

const visible = items.filter((p) => p.published || DEV);

// all – wszystkie wpisy ze szkicami, tylko do testów (test/en-content.test.js); szablony używają items
export default { items: visible, all: items };
