// Artykuły z serii „Co mówi nauka”: /artykuly/ i /artykuly/<slug>/ (tylko PL).
//
// ⚠️ Treści o zdrowiu – przed publikacją musi je sprawdzić trycholog (Natalia), łącznie ze źródłami.
// `published: false` = szkic: widoczny tylko w `npm run dev` (z banerem „SZKIC”), nie trafia do builda produkcyjnego.
//
// Pola: date – data publikacji (RRRR-MM-DD), cover – kwadratowe zdjęcie na kafelek /artykuly/ (600×600 webp; bez niego zdjęcie z bg), name – nagłówek strony, title/description – <title> i meta description,
// lead – wstęp, sections – treść (html dozwolony), sources – źródła naukowe [{ label, url }].
// infographics – opcjonalne infografiki pod sekcją nr `after` (licząc od 0), typy:
//   stats: items [{ value, label }] · steps: items [{ title, meta?, text }] · bars: max, items [{ label, value, display?, highlight? }]
//   note – przypis pod infografiką (np. skąd dane).

const DEV = process.env.ELEVENTY_RUN_MODE === 'serve' || process.env.ELEVENTY_RUN_MODE === 'watch';

const items = [
  {
    slug: 'ile-wlosow-dziennie-to-norma',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/ile-wlosow-dziennie-to-norma-bg.webp',
    cover: '/assets/images/articles/ile-wlosow-dziennie-to-norma.webp', // zdjęcie: Pexels https://www.pexels.com/photo/12941394/ (licencja darmowa, bez podpisu)
    name: 'Ile włosów dziennie to norma?',
    title: 'Ile włosów dziennie to norma? Co mówi nauka | Hair & Hair',
    description:
      'Ile włosów może wypadać dziennie, kiedy wypadanie jest powodem do niepokoju i co mówią na ten temat badania. Wyjaśnia trycholog z Krakowa.',
    lead: 'Garść włosów po myciu potrafi przestraszyć. Zanim zaczniesz się martwić, sprawdź, co o codziennym wypadaniu włosów mówią badania – i kiedy rzeczywiście warto działać.',
    sections: [
      {
        h: 'Ile włosów wypada zdrowej osobie?',
        html: `<p>Utrata <b>od 50 do 100 włosów dziennie</b> to norma. Każdy włos przechodzi cykl: kilka lat rośnie, potem przestaje rosnąć, przez około 3 miesiące odpoczywa i wypada, a na jego miejscu rośnie nowy. W każdej chwili część włosów jest w fazie spoczynku – to właśnie one wypadają przy czesaniu i myciu.</p>`,
      },
      {
        h: 'Dlaczego czasem wydaje się, że wypada więcej?',
        html: `<ul>
  <li><b>Rzadkie mycie</b> – jeśli myjesz włosy co kilka dni, w odpływie ląduje „zapas” z kilku dni naraz.</li>
  <li><b>Długie włosy</b> – ta sama liczba długich włosów wygląda na znacznie więcej.</li>
  <li><b>Pora roku</b> – u wielu osób wypadanie jest nieco silniejsze późnym latem i jesienią.</li>
</ul>`,
      },
      {
        h: 'Kiedy to już nie jest norma?',
        html: `<p>Nasilone wypadanie, które pojawia się <b>2–3 miesiące po silnym stresie, chorobie z gorączką, porodzie lub gwałtownym odchudzaniu</b>, to najczęściej łysienie telogenowe. Zwykle jest przejściowe, ale warto sprawdzić, czy nie towarzyszą mu niedobory. Więcej przeczytasz w artykule o <a href="/problemy/wypadanie-wlosow-ze-stresu/">wypadaniu włosów ze stresu</a>.</p>
<p>Niepokojące jest też stopniowe przerzedzanie – szerszy przedziałek, cieńszy kucyk, prześwitujący czubek – nawet jeśli włosów nie wypada dużo naraz.</p>`,
      },
      {
        h: 'Co z tego wynika w praktyce?',
        html: `<p>Nie licz włosów – obserwuj trend. Jeśli przez kilka tygodni wypada wyraźnie więcej niż zwykle albo widzisz przerzedzenie, umów <a href="/consultations/">konsultację trychologiczną</a>. Trichoskopia pozwala ocenić, czy to przejściowe wypadanie, czy proces, który wymaga leczenia.</p>`,
      },
    ],
    infographics: [
      {
        after: 0,
        type: 'steps',
        title: 'Cykl życia włosa',
        items: [
          { title: 'Wzrost (anagen)', meta: '2–7 lat', text: 'ok. 85–90% włosów na głowie' },
          { title: 'Przejście (katagen)', meta: '2–3 tygodnie', text: 'włos przestaje rosnąć' },
          { title: 'Spoczynek (telogen)', meta: 'ok. 3 miesiące', text: 'ok. 10–15% włosów – te wypadają przy myciu i czesaniu' },
        ],
        note: 'Na miejscu włosa, który wypadł, zaczyna rosnąć nowy.',
      },
      {
        after: 2,
        type: 'stats',
        title: 'Liczby, które warto znać',
        items: [
          { value: '50–100', label: 'włosów dziennie to norma' },
          { value: '100–150 tys.', label: 'włosów ma przeciętnie skóra głowy' },
          { value: '2–3 mies.', label: 'tyle mija od stresu lub choroby do nasilonego wypadania' },
        ],
      },
    ],
    sources: [
      // Sprawdzone 2026-12-08: 50–100 włosów dziennie, wypadanie kilka miesięcy po stresie/porodzie, powrót gęstości w 6–9 miesięcy.
      // Natalia może dopisać badania, na których opiera się w gabinecie.
      { label: 'American Academy of Dermatology: Do you have hair loss or hair shedding?', url: 'https://www.aad.org/public/diseases/hair-loss/insider/shedding' },
    ],
  },
  {
    slug: 'masaz-skory-glowy-a-wlosy',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/masaz-skory-glowy-a-wlosy-bg.webp',
    cover: '/assets/images/articles/masaz-skory-glowy-a-wlosy.webp', // zdjęcie: Unsplash https://unsplash.com/photos/qyUR9meb4bU (licencja darmowa, bez podpisu)
    name: 'Czy masaż skóry głowy pomaga na włosy?',
    title: 'Masaż skóry głowy a porost włosów – co mówi nauka | Hair & Hair',
    description:
      'Czy masaż skóry głowy pogrubia włosy? Co pokazały badania, ile trzeba masować i czego masaż nie zrobi. Wyjaśnia trycholog z Krakowa.',
    lead: 'Masaż skóry głowy kojarzy się z relaksem u fryzjera. Okazuje się, że badacze sprawdzili, czy może działać także na same włosy – i wyniki są ciekawe, choć wymagają uczciwego komentarza.',
    sections: [
      {
        h: 'Co pokazały badania?',
        html: `<p>W japońskim badaniu z 2016 roku dziewięciu zdrowych mężczyzn przez <b>24 tygodnie masowało skórę głowy urządzeniem do masażu po 4 minuty dziennie</b>. Po pół roku ich włosy były <b>grubsze</b> (średnio 0,092 mm wobec 0,085 mm na początku), choć ich liczba nie wzrosła.</p>
<p>Autorzy tłumaczą to mechanicznie: masaż rozciąga tkanki pod skórą głowy, a w badaniach laboratoryjnych rozciągane komórki brodawki włosa (sterującej wzrostem włosa) zmieniały aktywność genów związanych z cyklem wzrostu włosa.</p>`,
      },
      {
        h: 'A co z łysieniem?',
        html: `<p>W ankiecie z 2019 roku wzięło udział 340 osób, które uważały, że mają łysienie androgenowe (nie wszystkie miały diagnozę), i masowały skórę głowy według instrukcji (dwa razy dziennie po 20 minut). Około 69% zauważyło <b>stabilizację lub odrost</b>, a efekt był tym lepszy, im dłużej i regularniej masowały (średnio przez ok. 7 miesięcy).</p>
<p>To jednak ocena samych uczestników, a nie pomiar w gabinecie. Ankieta nie miała grupy kontrolnej, a część badanych równocześnie stosowała inne leczenie.</p>`,
      },
      {
        h: 'Jak to rozumieć?',
        html: `<ul>
  <li><b>Masaż to wsparcie, nie lek.</b> Badania są małe i nie zastąpią leczenia, gdy przyczyną wypadania są hormony, niedobory czy choroba skóry głowy.</li>
  <li><b>Liczy się regularność.</b> W obu badaniach efekty pojawiały się po miesiącach codziennego masażu, nie po jednym zabiegu.</li>
  <li><b>Relaks też ma znaczenie.</b> Przewlekły stres może nasilać wypadanie włosów, a spokojny masaż pomaga się wyciszyć.</li>
</ul>`,
      },
      {
        h: 'Co z tego wynika w praktyce?',
        html: `<p>Kilka minut delikatnego masażu opuszkami palców dziennie to bezpieczny dodatek do pielęgnacji. Jeśli chcesz połączyć masaż z dokładną oceną skóry głowy i dobranymi preparatami, wypróbuj <a href="/head-spa/">trychologiczne Head Spa</a>. Gdy włosy wypadają lub się przerzedzają, zacznij od <a href="/consultations/">konsultacji trychologicznej</a> – masaż nie zastąpi diagnozy.</p>`,
      },
    ],
    infographics: [
      {
        after: 0,
        type: 'stats',
        title: 'Badanie w liczbach',
        items: [
          { value: '4 min', label: 'masażu dziennie' },
          { value: '24 tyg.', label: 'regularnego masażu' },
          { value: '+8%', label: 'grubsze włosy po 24 tygodniach masażu' },
        ],
        note: 'Koyama i wsp., 2016 – 9 zdrowych mężczyzn, masaż urządzeniem, wynik przed i po.',
      },
      {
        after: 1,
        type: 'bars',
        title: 'Ankieta: zahamowanie wypadania lub odrost',
        max: 100,
        items: [
          { label: 'zauważyli poprawę', value: 68.9, display: '69%', highlight: true },
          { label: 'nie zauważyli poprawy', value: 31.1, display: '31%' },
        ],
        note: 'English i Barazesh, 2019 – 340 osób, ocena samych uczestników, bez grupy kontrolnej.',
      },
    ],
    sources: [
      // Sprawdzone 2026-12-08. Koyama: n=9, finansowane częściowo przez producenta (ANGFA). English & Barazesh: ankieta, bez grupy kontrolnej.
      { label: 'Koyama T. i wsp. Standardized Scalp Massage Results in Increased Hair Thickness… Eplasty, 2016', url: 'https://pubmed.ncbi.nlm.nih.gov/26904154/' },
      { label: 'English R.S., Barazesh J.M. Self-Assessments of Standardized Scalp Massages for Androgenic Alopecia: Survey Results. Dermatology and Therapy, 2019', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6380978/' },
    ],
  },
  {
    slug: 'ozempic-a-wypadanie-wlosow',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/ozempic-a-wypadanie-wlosow-bg.webp',
    cover: '/assets/images/articles/ozempic-a-wypadanie-wlosow.webp', // zdjęcie: Pexels https://www.pexels.com/photo/6636369/ (licencja darmowa, bez podpisu)
    name: 'Ozempic, Mounjaro i wypadanie włosów',
    title: 'Ozempic, Mounjaro a wypadanie włosów – co mówi nauka | Hair & Hair',
    description:
      'Czy leki na odchudzanie (Ozempic, Wegovy, Mounjaro) powodują wypadanie włosów? Co pokazują badania, dlaczego tak się dzieje i czy włosy odrastają.',
    lead: 'Leki z grupy GLP-1, takie jak Ozempic, Wegovy czy Mounjaro, pomagają schudnąć – a coraz więcej osób pyta, czy przez nie wypadają włosy. Sprawdzamy, co na ten temat wiadomo.',
    sections: [
      {
        h: 'Co pokazują badania?',
        html: `<p>W dużym badaniu opublikowanym w 2026 roku w „The BMJ” naukowcy z Uniwersytetu Pensylwanii porównali kilkanaście tysięcy osób z cukrzycą typu 2. U przyjmujących leki GLP-1 wypadanie włosów <b>występowało częściej</b> niż u osób leczonych innymi lekami na cukrzycę – ale wciąż <b>rzadko: u mniej niż 7 na 1000 osób w ciągu roku</b>.</p>
<p>Chodziło o wypadanie niebliznowaciejące, czyli takie, po którym mieszki włosowe nie są trwale zniszczone.</p>`,
      },
      {
        h: 'Dlaczego tak się dzieje?',
        html: `<p>Najbardziej prawdopodobna przyczyna to <b>szybka utrata wagi i zmiana sposobu odżywiania</b>, a nie bezpośrednie działanie leku na włosy. To znany mechanizm łysienia telogenowego: organizm w okresie dużej zmiany „oszczędza”, więcej włosów przechodzi w fazę spoczynku i wypada <b>2–3 miesiące później</b>. Podobnie bywa po operacjach bariatrycznych czy restrykcyjnych dietach.</p>
<p>Sprzyjają temu także niedobory, które łatwo pojawiają się przy jedzeniu dużo mniejszych porcji – zwłaszcza <b>białka, żelaza i cynku</b>.</p>`,
      },
      {
        h: 'Czy włosy odrosną?',
        html: `<p>Łysienie telogenowe jest zwykle <b>przejściowe</b> – po ustabilizowaniu wagi i uzupełnieniu niedoborów włosy najczęściej odrastają w ciągu kilku do kilkunastu miesięcy. Badania nie odpowiedziały jeszcze dokładnie, jak długo trwa wypadanie u osób przyjmujących te leki.</p>
<p>Nie odstawiaj leku na własną rękę – decyzję o leczeniu podejmuje lekarz, który go przepisał.</p>`,
      },
      {
        h: 'Co z tego wynika w praktyce?',
        html: `<ul>
  <li>Dbaj o <b>białko w każdym posiłku</b> – nawet gdy jesz mniej.</li>
  <li>Poproś lekarza o <b>badania krwi</b> (m.in. ferrytyna, witamina D, cynk), zwłaszcza gdy chudniesz szybko.</li>
  <li>Jeśli wypadanie trwa dłużej niż kilka miesięcy albo widzisz przerzedzenie, umów <a href="/consultations/">konsultację trychologiczną</a>. Trichoskopia pozwala odróżnić przejściowe wypadanie od innych przyczyn, np. łysienia androgenowego, które szybka utrata wagi potrafi ujawnić.</li>
</ul>
<p>Więcej o tym mechanizmie przeczytasz w artykule o <a href="/problemy/wypadanie-wlosow-ze-stresu/">wypadaniu włosów ze stresu</a>.</p>`,
      },
    ],
    infographics: [
      {
        after: 0,
        type: 'bars',
        title: 'Nowe przypadki wypadania włosów na 1000 osób w ciągu roku',
        max: 8,
        items: [
          { label: 'leki GLP-1 (np. Ozempic)', value: 6.91, display: '6,9', highlight: true },
          { label: 'inne leki na cukrzycę (SGLT-2)', value: 5.04, display: '5,0' },
        ],
        note: 'The BMJ, 2026 – badanie obserwacyjne, osoby z cukrzycą typu 2.',
      },
      {
        after: 1,
        type: 'steps',
        title: 'Jak to zwykle przebiega',
        items: [
          { title: 'Szybka utrata wagi', meta: 'pierwsze miesiące', text: 'mniejsze porcje, często mniej białka i żelaza' },
          { title: 'Nasilone wypadanie', meta: 'po 2–3 miesiącach', text: 'więcej włosów przechodzi w fazę spoczynku' },
          { title: 'Odrost', meta: 'po stabilizacji wagi', text: 'zwykle w ciągu kilku–kilkunastu miesięcy' },
        ],
      },
    ],
    sources: [
      // Sprawdzone 2026-12-08: BMJ 2026 (Tang i wsp., Penn), HR 1,37 vs SGLT-2 / 1,68 vs DPP-4, 6,91 vs 5,04 na 1000 osobolat; tylko cukrzyca typu 2, badanie obserwacyjne.
      { label: 'BMJ Group: GLP-1 diabetes drugs linked to increased risk of hair loss (The BMJ, 2026)', url: 'https://bmjgroup.com/glp-1-diabetes-drugs-linked-to-increased-risk-of-hair-loss/' },
      { label: 'Penn Medicine: Diabetic GLP-1 use linked to increased hair loss risk', url: 'https://www.pennmedicine.org/news/diabetic-glp1-use-linked-to-increased-hair-loss-risk' },
    ],
  },
  {
    slug: 'biotyna-na-wlosy',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/biotyna-na-wlosy-bg.webp',
    cover: '/assets/images/articles/biotyna-na-wlosy.webp', // zdjęcie: Unsplash https://unsplash.com/photos/UTPZnnEVW4E (licencja darmowa, bez podpisu)
    name: 'Biotyna na włosy – działa czy nie?',
    title: 'Biotyna na włosy – czy działa? Co mówi nauka | Hair & Hair',
    description:
      'Czy biotyna pomaga na wypadanie włosów? Co mówią badania, komu suplementacja ma sens i dlaczego biotyna może zafałszować wyniki badań krwi.',
    lead: 'Biotyna to chyba najpopularniejszy suplement „na włosy”. Sprawdzamy, co o jej działaniu mówią badania – i o jednym skutku ubocznym, o którym mało kto wie.',
    sections: [
      {
        h: 'Co mówią badania?',
        html: `<p>Przegląd badań z 2017 roku znalazł 18 opisanych przypadków, w których biotyna poprawiła stan włosów lub paznokci – ale <b>u każdej z tych osób był niedobór biotyny lub choroba</b>, która zaburzała wzrost włosów. U zdrowych osób bez niedoboru <b>brak dowodów</b>, że suplement zmniejsza wypadanie albo przyspiesza porost.</p>
<p>Niedobór biotyny jest rzadki – zwykła dieta pokrywa zapotrzebowanie (biotynę zawierają m.in. jajka, orzechy, nasiona, mięso, ryby).</p>`,
      },
      {
        h: 'Biotyna a wyniki badań krwi',
        html: `<p>To najważniejsza informacja w tym artykule. Duże dawki biotyny, typowe dla suplementów „na włosy, skórę i paznokcie”, mogą <b>zafałszować wyniki niektórych badań laboratoryjnych</b> – m.in. hormonów tarczycy (TSH, FT4) i troponiny, która służy do rozpoznania zawału serca. Amerykańska agencja FDA ostrzega przed tym od 2017 roku.</p>
<p>Fałszywy wynik badań tarczycy może prowadzić do błędnej diagnozy – a tarczyca to jedna z częstych przyczyn wypadania włosów.</p>`,
      },
      {
        h: 'Co z tego wynika w praktyce?',
        html: `<ul>
  <li><b>Najpierw przyczyna, potem suplement.</b> Wypadanie włosów ma wiele przyczyn – od niedoborów żelaza i witaminy D, przez tarczycę, po hormony. Biotyna „na wszelki wypadek” rzadko trafia w problem.</li>
  <li><b>Przed badaniami krwi</b> powiedz lekarzowi lub w laboratorium, że przyjmujesz biotynę. Zwykle zaleca się jej odstawienie na kilka dni przed pobraniem – zapytaj, ile w Twoim przypadku.</li>
  <li>Na <a href="/consultations/">konsultację trychologiczną</a> przynieś listę suplementów – omówimy, które mają sens, a które możesz odstawić.</li>
</ul>
<p>Więcej o tarczycy i włosach przeczytasz w artykule <a href="/problemy/wypadanie-wlosow-tarczyca-pcos/">wypadanie włosów a tarczyca i PCOS</a>.</p>`,
      },
    ],
    infographics: [
      {
        after: 0,
        type: 'stats',
        title: 'Biotyna w liczbach',
        items: [
          { value: '18 z 18', label: 'opisanych przypadków poprawy dotyczyło osób z niedoborem lub chorobą' },
          { value: 'brak', label: 'dowodów na działanie u zdrowych osób bez niedoboru' },
          { value: 'do 650×', label: 'zalecanej dziennej dawki zawierają niektóre suplementy (FDA)' },
        ],
      },
      {
        after: 1,
        type: 'steps',
        title: 'Przyjmujesz biotynę? Przed badaniem krwi',
        items: [
          { title: 'Powiedz lekarzowi', text: 'albo w laboratorium – że przyjmujesz biotynę lub suplement „na włosy”' },
          { title: 'Zapytaj o przerwę', text: 'zwykle zaleca się odstawienie na kilka dni przed pobraniem' },
          { title: 'Sprawdź skład', text: 'biotyna bywa też w multiwitaminach – szukaj „biotyna” lub „witamina B7”' },
        ],
      },
    ],
    sources: [
      // Sprawdzone 2026-12-08. Przegląd z 2017 to Patel, Swink, Castelo-Soccio (Skin Appendage Disorders); Soleymani i wsp. to osobny artykuł (JDD 2017).
      { label: 'Patel D.P., Swink S.M., Castelo-Soccio L. A Review of the Use of Biotin for Hair Loss. Skin Appendage Disorders, 2017', url: 'https://pubmed.ncbi.nlm.nih.gov/28879195/' },
      { label: 'Soleymani T., Lo Sicco K., Shapiro J. The Infatuation With Biotin Supplementation. Journal of Drugs in Dermatology, 2017', url: 'https://jddonline.com/articles/dermatology/S1545961617P0496X' },
      { label: 'FDA: Biotin Interference with Troponin Lab Tests (aktualizacja 2019)', url: 'https://www.fda.gov/medical-devices/in-vitro-diagnostics/biotin-interference-troponin-lab-tests-assays-subject-biotin-interference' },
    ],
  },
  {
    slug: 'olejek-rozmarynowy-czy-minoksydyl',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/olejek-rozmarynowy-czy-minoksydyl-bg.webp',
    cover: '/assets/images/articles/olejek-rozmarynowy-czy-minoksydyl.webp', // zdjęcie: Pexels https://www.pexels.com/photo/10098889/ (licencja darmowa, bez podpisu)
    name: 'Olejek rozmarynowy czy minoksydyl?',
    title: 'Olejek rozmarynowy a minoksydyl – co działa na włosy? Co mówi nauka | Hair & Hair',
    description:
      'Czy olejek rozmarynowy działa jak minoksydyl? Co pokazało jedyne badanie porównawcze, jakie ma ograniczenia i jak bezpiecznie stosować olejek. Wyjaśnia trycholog.',
    lead: 'W internecie często można przeczytać, że olejek rozmarynowy działa na wypadanie włosów tak samo jak minoksydyl. Sprawdzamy, na jakim badaniu opiera się to twierdzenie – i co naprawdę z niego wynika.',
    sections: [
      {
        h: 'Skąd się wzięło to porównanie?',
        html: `<p>Z badania opublikowanego w 2015 roku w czasopiśmie „SKINmed”. Wzięło w nim udział <b>100 mężczyzn z łysieniem androgenowym</b>. Połowa przez 6 miesięcy nakładała dwa razy dziennie płyn z olejkiem rozmarynowym, druga połowa – <b>minoksydyl w stężeniu 2%</b>.</p>
<p>Po 3 miesiącach liczba włosów nie zmieniła się w żadnej z grup. Po 6 miesiącach w obu grupach była większa niż na początku, a <b>różnica między grupami nie była istotna statystycznie</b>. Swędzenie skóry głowy częściej zgłaszały osoby stosujące minoksydyl.</p>
<p>Warto jednak spojrzeć na liczby: na badanym fragmencie skóry głowy średnia liczba włosów wzrosła z ok. 123 do 130 w grupie rozmarynu i z ok. 138 do 141 w grupie minoksydylu. To <b>niewielkie zmiany w obu grupach</b>.</p>`,
      },
      {
        h: 'Dlaczego to za mało, by mówić „działa jak minoksydyl”?',
        html: `<ul>
  <li><b>To jedno, niewielkie badanie</b> – po 50 osób w grupie. Nie ma drugiego, które potwierdziłoby wynik.</li>
  <li><b>Porównano je ze słabszym minoksydylem 2%</b>, a nie z częściej stosowanym 5%.</li>
  <li><b>Nie było grupy placebo</b>, więc nie wiadomo, jaka część poprawy wynikała z samego preparatu.</li>
  <li><b>Badani to młodzi mężczyźni</b> z łagodnym lub umiarkowanym łysieniem – wyniku nie można przenieść wprost na kobiety ani na inne rodzaje wypadania włosów.</li>
  <li><b>Badanie trwało tylko pół roku.</b></li>
</ul>
<p>Przeglądy badań z 2025 roku zgodnie podkreślają, że dowody na działanie olejku rozmarynowego są ograniczone. Kanadyjscy eksperci w zaleceniach z 2025 roku <b>nie rekomendują</b> olejku rozmarynowego w leczeniu łysienia androgenowego, a minoksydyl miejscowy – tak.</p>`,
      },
      {
        h: 'A co wiemy o minoksydylu?',
        html: `<p>Minoksydyl do stosowania na skórę głowy to lek na łysienie androgenowe, przebadany w wielu badaniach klinicznych. Warto wiedzieć, że:</p>
<ul>
  <li>na efekty trzeba poczekać – zwykle <b>co najmniej kilka miesięcy</b> regularnego stosowania,</li>
  <li>na początku może pojawić się <b>przejściowe nasilenie wypadania</b>,</li>
  <li>działa tylko tak długo, jak jest stosowany – <b>po odstawieniu efekt stopniowo zanika</b>,</li>
  <li>najczęstsze działania niepożądane to swędzenie i podrażnienie skóry głowy.</li>
</ul>
<p>Minoksydyl pomaga przy łysieniu androgenowym, ale nie jest odpowiedzią na każdy rodzaj wypadania włosów. Dlatego najpierw warto ustalić przyczynę problemu.</p>`,
      },
      {
        h: 'Jeśli chcesz spróbować olejku rozmarynowego',
        html: `<ul>
  <li><b>Nie nakładaj czystego olejku eterycznego</b> na skórę głowy. W badaniu stosowano gotowy płyn, a nie nierozcieńczony olejek.</li>
  <li>Olejki eteryczne, także rozmarynowy, mogą wywołać <b>podrażnienie lub alergię kontaktową</b>. Jeśli pojawi się swędzenie, zaczerwienienie albo wysypka – przerwij stosowanie.</li>
  <li><b>Olejek nie zastąpi diagnostyki.</b> Wypadanie włosów może mieć wiele przyczyn – od niedoborów, przez tarczycę, po stres – i każda wymaga innego postępowania.</li>
</ul>
<p>Podczas <a href="/consultations/">konsultacji trychologicznej</a> sprawdzimy w trichoskopii, z jakim rodzajem wypadania masz do czynienia, i dobierzemy postępowanie, które ma sens w Twoim przypadku.</p>`,
      },
    ],
    infographics: [
      {
        after: 0,
        type: 'stats',
        title: 'Badanie z 2015 roku w liczbach',
        items: [
          { value: '1', label: 'badanie porównujące olejek rozmarynowy z minoksydylem' },
          { value: '100', label: 'uczestników – wyłącznie mężczyźni z łysieniem androgenowym' },
          { value: '2%', label: 'stężenie minoksydylu w badaniu (nie porównywano z 5%)' },
        ],
      },
      {
        after: 3,
        type: 'steps',
        title: 'Zanim sięgniesz po olejek',
        items: [
          { title: 'Ustal przyczynę', text: 'wypadanie włosów ma wiele przyczyn – olejek nie zastąpi diagnostyki' },
          { title: 'Nie stosuj czystego olejku', text: 'wybierz gotowy preparat albo olejek odpowiednio rozcieńczony' },
          { title: 'Obserwuj skórę', text: 'swędzenie, zaczerwienienie lub wysypka to sygnał, by przerwać' },
        ],
      },
    ],
    sources: [
      // Sprawdzone 2026-12-09 (abstrakty z PubMed przez NCBI E-utilities). Szczegóły badania Panahi (tylko mężczyźni, liczby włosów) – z przeglądu Gupta i wsp. 2025.
      { label: 'Panahi Y. i wsp. Rosemary oil vs minoxidil 2% for the treatment of androgenetic alopecia: a randomized comparative trial. SKINmed, 2015', url: 'https://pubmed.ncbi.nlm.nih.gov/25842469/' },
      { label: 'Gupta A.K. i wsp. Do Non-Prescription Products Help in Managing Androgenic Alopecia? Skin Appendage Disorders, 2025', url: 'https://pubmed.ncbi.nlm.nih.gov/40475103/' },
      { label: 'Landells I. i wsp. A Canadian Consensus on Androgenetic Alopecia: Approach and Management. Journal of Cutaneous Medicine and Surgery, 2025', url: 'https://pubmed.ncbi.nlm.nih.gov/40986632/' },
      { label: 'American Academy of Dermatology: Hair loss – diagnosis and treatment', url: 'https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat' },
      { label: 'Miroddi M. i wsp. Rosmarinus officinalis L. as cause of contact dermatitis. Allergologia et Immunopathologia, 2014', url: 'https://pubmed.ncbi.nlm.nih.gov/23827646/' },
    ],
  },
  {
    slug: 'kolagen-a-porost-wlosow',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/kolagen-a-porost-wlosow-bg.webp',
    cover: '/assets/images/articles/kolagen-a-porost-wlosow.webp', // zdjęcie: Pexels https://www.pexels.com/photo/5078582/ (licencja darmowa, bez podpisu)
    name: 'Kolagen a porost włosów',
    title: 'Kolagen na włosy – czy działa? Co mówi nauka | Hair & Hair',
    description:
      'Czy suplementy z kolagenem pomagają na wypadanie i porost włosów? Co mówią badania, kto je finansował i na co zwrócić uwagę. Wyjaśnia trycholog z Krakowa.',
    lead: 'Kolagen do picia reklamowany jest jako sposób na piękną skórę i gęste włosy. Sprawdzamy, co na ten temat mówią badania – i dlaczego warto czytać je uważnie.',
    sections: [
      {
        h: 'Z czego zbudowany jest włos?',
        html: `<p>Włos zbudowany jest głównie z <b>keratyny, a nie z kolagenu</b>. Kolagen przyjmowany doustnie jest w przewodzie pokarmowym trawiony – do krwi trafiają aminokwasy i małe peptydy, a nie gotowy kolagen, który „wbudowuje się” we włosy czy skórę. Organizm sam decyduje, do czego je wykorzysta.</p>`,
      },
      {
        h: 'Co mówią badania o włosach?',
        html: `<p>Badań kolagenu dotyczących włosów jest niewiele. Są <b>małe i krótkie</b>, często dotyczą preparatów z wieloma składnikami naraz, a <b>większość z nich prowadzili lub finansowali producenci suplementów</b>. Mierzono w nich głównie wygląd albo grubość włosa – a nie to, czy zmniejsza się wypadanie.</p>
<p>Przykład: w badaniu z 2024 roku (138 osób, 12 tygodni, kolagen z witaminą C) <b>liczba włosów nie zmieniła się istotnie</b> w porównaniu z placebo – poprawiła się jedynie ocena „zdrowego wyglądu” włosów. Badanie przeprowadził i sfinansował producent suplementu.</p>
<p>Nie ma przeglądu badań, który potwierdzałby, że kolagen zmniejsza wypadanie włosów.</p>`,
      },
      {
        h: 'A co ze skórą?',
        html: `<p>Najwięcej badań kolagenu dotyczy skóry. Metaanaliza opublikowana w 2025 roku w „The American Journal of Medicine” objęła <b>23 badania i 1474 osoby</b>. Wszystkie razem wyglądały obiecująco – ale w badaniach <b>niefinansowanych przez producentów</b> i w badaniach o najwyższej jakości <b>efektu nie było</b>. Autorzy podsumowali, że brakuje dowodów klinicznych, by stosować suplementy kolagenu w zapobieganiu starzeniu się skóry.</p>`,
      },
      {
        h: 'Co z tego wynika w praktyce?',
        html: `<ul>
  <li><b>Białko w diecie ma znaczenie.</b> Zbyt mało białka – a także żelaza czy cynku – może nasilać wypadanie włosów. Warto zadbać o pełnowartościowe źródła białka w codziennej diecie.</li>
  <li><b>Kolagen nie zastąpi ustalenia przyczyny.</b> Wypadanie włosów ma wiele przyczyn – od niedoborów, przez tarczycę i hormony, po stres.</li>
  <li>Na <a href="/consultations/">konsultację trychologiczną</a> przynieś listę suplementów, które przyjmujesz – omówimy, które mają sens.</li>
</ul>
<p>O innym popularnym suplemencie „na włosy” przeczytasz w artykule <a href="/artykuly/biotyna-na-wlosy/">Biotyna na włosy – działa czy nie?</a></p>`,
      },
    ],
    infographics: [
      {
        after: 2,
        type: 'stats',
        title: 'Kolagen a skóra – metaanaliza z 2025 roku',
        items: [
          { value: '23', label: 'badania z losowym przydziałem do grup' },
          { value: '1474', label: 'uczestników' },
          { value: 'brak efektu', label: 'w badaniach niefinansowanych przez producentów' },
        ],
      },
      {
        after: 3,
        type: 'steps',
        title: 'Zanim kupisz kolagen „na włosy”',
        items: [
          { title: 'Ustal przyczynę', text: 'wypadania włosów – suplement rzadko trafia w problem „na ślepo”' },
          { title: 'Sprawdź dietę', text: 'czy dostarczasz wystarczająco białka, żelaza i cynku' },
          { title: 'Czytaj badania krytycznie', text: 'kto je finansował i co mierzono – wygląd włosa czy wypadanie' },
        ],
      },
    ],
    sources: [
      // Sprawdzone 2026-12-09 (abstrakty z PubMed przez NCBI E-utilities). Brak metaanalizy kolagenu dotyczącej wypadania włosów.
      { label: 'Myung S.K., Park Y. Effects of Collagen Supplements on Skin Aging: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. The American Journal of Medicine, 2025', url: 'https://pubmed.ncbi.nlm.nih.gov/40324552/' },
      { label: 'Reilly D.M. i wsp. Dermatology Research and Practice, 2024 (badanie: kolagen z witaminą C a włosy, 138 osób)', url: 'https://pubmed.ncbi.nlm.nih.gov/39021368/' },
      { label: 'Biełach-Bazyluk A. i wsp. Nutrients, 2026 (przegląd: suplementy a kondycja włosów)', url: 'https://pubmed.ncbi.nlm.nih.gov/42451143/' },
      { label: 'Iwai K. i wsp. Journal of Agricultural and Food Chemistry, 2005 (peptydy kolagenu we krwi po spożyciu)', url: 'https://pubmed.ncbi.nlm.nih.gov/16076145/' },
      { label: 'American Academy of Dermatology: Hair loss – who gets and causes', url: 'https://www.aad.org/public/diseases/hair-loss/causes/18-causes' },
    ],
  },
];

const visible = items.filter((a) => a.published || DEV).sort((a, b) => b.date.localeCompare(a.date));

// all – wszystkie wpisy ze szkicami, tylko do testów (test/en-content.test.js); szablony używają items
export default { items: visible, all: items };
