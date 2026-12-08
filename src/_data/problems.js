// Strony o problemach skóry głowy i włosów: /problemy/ i /problemy/<slug>/ (tylko PL).
//
// ⚠️ Treści medyczne – przed publikacją musi je sprawdzić trycholog (Natalia).
// `published: false` = szkic: widoczny tylko w `npm run dev` (z banerem „SZKIC”), nie trafia do builda produkcyjnego.
// Po akceptacji zmień na `published: true`.
//
// Pola: name – krótka nazwa (menu, karty), title/description – <title> i meta description,
// lead – wstęp (pod nagłówkiem i na karcie), sections – treść (html dozwolony), faq – pytania (też do schema FAQPage).

const DEV = process.env.ELEVENTY_RUN_MODE === 'serve' || process.env.ELEVENTY_RUN_MODE === 'watch';

const items = [
  {
    slug: 'wypadanie-wlosow-u-kobiet',
    published: false,
    bg: '/assets/images/backgrounds/consultation.webp',
    name: 'Wypadanie włosów u kobiet',
    title: 'Wypadanie włosów u kobiet – trycholog Kraków | Hair & Hair',
    description:
      'Wypadanie włosów u kobiet: najczęstsze przyczyny, kiedy warto się zaniepokoić i jak wygląda diagnostyka trychologiczna w gabinecie Hair & Hair w Krakowie.',
    lead: 'Więcej włosów na szczotce, cieńszy kucyk, prześwitujący przedziałek? Wypadanie włosów u kobiet ma wiele przyczyn – i prawie zawsze da się je znaleźć.',
    sections: [
      {
        h: 'Kiedy wypadanie włosów jest normalne?',
        html: `<p>Codziennie tracimy od kilkudziesięciu do około 100 włosów – to naturalna wymiana, w której stare włosy ustępują miejsca nowym. Warto się zatrzymać, gdy:</p>
<ul>
  <li>przez kilka tygodni widzisz wyraźnie więcej włosów na szczotce, poduszce i w odpływie,</li>
  <li>poszerza się przedziałek albo przerzedza czubek głowy,</li>
  <li>kucyk jest wyraźnie cieńszy niż kiedyś,</li>
  <li>pojawiają się miejsca bez włosów.</li>
</ul>`,
      },
      {
        h: 'Najczęstsze przyczyny',
        html: `<ul>
  <li><b>Łysienie telogenowe</b> – nasilone wypadanie 2–3 miesiące po silnym stresie, chorobie z gorączką, zabiegu operacyjnym lub gwałtownym odchudzaniu.</li>
  <li><b>Niedobory</b> – przede wszystkim żelaza (niska ferrytyna), witaminy D, B12, cynku i białka w diecie.</li>
  <li><b>Zaburzenia pracy tarczycy</b> – zarówno niedoczynność, jak i nadczynność.</li>
  <li><b>Zmiany hormonalne</b> – okres po porodzie, odstawienie antykoncepcji, menopauza, PCOS.</li>
  <li><b>Łysienie androgenowe</b> – stopniowe przerzedzanie włosów w okolicy przedziałka i na czubku głowy; włosy stają się coraz cieńsze.</li>
  <li><b>Problemy skóry głowy</b> – np. łojotokowe zapalenie skóry głowy czy łuszczyca, a także niektóre leki.</li>
</ul>
<p>Często przyczyn jest kilka naraz – dlatego tak ważna jest dokładna diagnostyka.</p>`,
      },
      {
        h: 'Jak szukam przyczyny?',
        html: `<p>Podczas <a href="/consultations/">konsultacji trychologicznej</a> zaczynam od szczegółowego wywiadu: pytam o zdrowie, dietę, stres, leki i pielęgnację. Następnie wykonuję <b>trichoskopię</b> – badanie skóry głowy i włosów w powiększeniu. Pozwala ono odróżnić np. nasilone, przejściowe wypadanie od miniaturyzacji włosów typowej dla łysienia androgenowego.</p>
<p>Jeśli masz aktualne wyniki badań krwi (np. morfologia, ferrytyna, TSH, witamina D), zabierz je ze sobą. Jeśli nie – podpowiem, które warto wykonać i omówić z lekarzem.</p>`,
      },
      {
        h: 'Co dalej?',
        html: `<p>Po wizycie otrzymujesz <b>Trichoplan</b> – indywidualne zalecenia dotyczące pielęgnacji domowej, suplementacji i <a href="/treatments/">zabiegów trychologicznych</a>. Jeśli obraz wskazuje na problem wymagający leczenia lekarskiego, kieruję do dermatologa lub endokrynologa.</p>
<p>Włosy rosną około 1 cm na miesiąc, dlatego pierwsze efekty terapii zwykle widać po około 3 miesiącach – warto uzbroić się w cierpliwość.</p>`,
      },
      {
        h: 'Kiedy od razu do lekarza?',
        html: `<p>Nie zwlekaj z wizytą u lekarza, jeśli włosy wypadają nagle całymi pasmami lub placami, skóra głowy jest zaczerwieniona, bolesna, pojawiają się ropne zmiany lub blizny, albo wypadaniu towarzyszą inne objawy – przewlekłe zmęczenie, wahania wagi czy nieregularne miesiączki.</p>`,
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
    published: false,
    bg: '/assets/images/backgrounds/hah_4.webp',
    name: 'Wypadanie włosów po porodzie',
    title: 'Wypadanie włosów po porodzie – trycholog Kraków | Hair & Hair',
    description:
      'Wypadanie włosów po porodzie: dlaczego się pojawia, ile trwa i kiedy warto skonsultować się z trychologiem. Gabinet Hair & Hair w Krakowie.',
    lead: 'Kilka miesięcy po porodzie włosy zaczynają wypadać garściami? To bardzo częste i zwykle przejściowe – ale warto wiedzieć, kiedy sprawdzić, czy nie kryje się za tym coś więcej.',
    sections: [
      {
        h: 'Dlaczego włosy wypadają po porodzie?',
        html: `<p>W ciąży wysoki poziom estrogenów wydłuża fazę wzrostu włosów – dlatego wiele kobiet ma wtedy wyjątkowo gęste włosy. Po porodzie poziom hormonów wraca do normy, a duża część włosów jednocześnie przechodzi w fazę spoczynku i po kilku tygodniach wypada.</p>
<p>Nasilone wypadanie pojawia się zwykle <b>2–4 miesiące po porodzie</b>. To tzw. poporodowe łysienie telogenowe – naturalna reakcja organizmu, a nie choroba.</p>`,
      },
      {
        h: 'Ile to trwa?',
        html: `<p>Najsilniejsze wypadanie zwykle mija po kilku miesiącach, a gęstość włosów wraca w ciągu mniej więcej roku od porodu. Przy linii czoła często widać wtedy krótkie, odrastające włoski.</p>
<p>Jeśli wypadanie trwa dłużej niż pół roku albo włosy wyraźnie się przerzedzają, warto sprawdzić, czy nie nałożyła się inna przyczyna – np. niedobór żelaza, zaburzenia pracy tarczycy (w tym poporodowe zapalenie tarczycy) lub ujawniające się łysienie androgenowe.</p>`,
      },
      {
        h: 'Co możesz zrobić w domu?',
        html: `<ul>
  <li>Myj i rozczesuj włosy delikatnie, unikaj ciasnych upięć i gorącego stylizowania.</li>
  <li>Zadbaj o dietę bogatą w białko, żelazo i warzywa – szczególnie w czasie karmienia piersią.</li>
  <li>Nie odstawiaj samodzielnie suplementów zaleconych przez lekarza.</li>
  <li>Jeśli wypadanie się przedłuża, wykonaj badania kontrolne zalecone przez lekarza.</li>
</ul>`,
      },
      {
        h: 'Jak mogę pomóc?',
        html: `<p>Podczas <a href="/consultations/">konsultacji</a> trichoskopia pozwala potwierdzić, że to przejściowe wypadanie poporodowe, i ocenić, czy włosy prawidłowo odrastają. Dobieram pielęgnację domową oraz <a href="/treatments/">zabiegi trychologiczne</a>, które są bezpieczne również w czasie karmienia piersią – zawsze po wykluczeniu indywidualnych przeciwwskazań.</p>
<p>Jeśli nie możesz przyjechać z maluszkiem, możesz zacząć od <a href="/consultations-online/">konsultacji online</a>.</p>`,
      },
    ],
    faq: [
      {
        q: 'Czy wypadanie włosów po porodzie jest normalne?',
        a: 'Tak. Nasilone wypadanie 2–4 miesiące po porodzie dotyczy wielu kobiet i wynika ze zmian hormonalnych. Zwykle jest przejściowe.',
      },
      {
        q: 'Czy mogę robić zabiegi trychologiczne, karmiąc piersią?',
        a: 'Tak, zabiegi trychologiczne są bezpieczne również w czasie karmienia piersią. Przed każdym zabiegiem wykluczam indywidualne przeciwwskazania.',
      },
      {
        q: 'Czy włosy odrosną?',
        a: 'W zdecydowanej większości przypadków tak – gęstość włosów wraca zwykle w ciągu około roku od porodu. Jeśli tak się nie dzieje, warto poszukać innej przyczyny.',
      },
    ],
  },

  {
    slug: 'lysienie-plackowate',
    published: false,
    bg: '/assets/images/backgrounds/red_hair.webp',
    name: 'Łysienie plackowate',
    title: 'Łysienie plackowate – trycholog Kraków | Hair & Hair',
    description:
      'Łysienie plackowate: czym jest, jak wygląda w trichoskopii i jak trycholog wspiera leczenie dermatologiczne. Gabinet Hair & Hair w Krakowie.',
    lead: 'Okrągłe, gładkie miejsca bez włosów, które pojawiają się nagle, to często łysienie plackowate. Dobra wiadomość: mieszki włosowe nie są zniszczone, więc włosy mogą odrosnąć.',
    sections: [
      {
        h: 'Czym jest łysienie plackowate?',
        html: `<p>To choroba autoimmunologiczna – układ odpornościowy atakuje mieszki włosowe i zatrzymuje wzrost włosów. Mieszki nie ulegają trwałemu zniszczeniu, dlatego włosy mogą odrosnąć.</p>
<p>Najczęściej pojawiają się okrągłe lub owalne, gładkie ogniska bez włosów na skórze głowy, czasem także w zaroście, na brwiach czy rzęsach. Choroba może wystąpić w każdym wieku, a jej przebieg jest trudny do przewidzenia: część ognisk zarasta samoistnie, mogą też pojawiać się nowe.</p>`,
      },
      {
        h: 'Diagnostyka',
        html: `<p>Rozpoznanie i leczenie łysienia plackowatego należy do <b>lekarza dermatologa</b>. Trichoskopia pozwala jednak zobaczyć charakterystyczne cechy tej choroby (np. tzw. włosy wykrzyknikowe czy żółte kropki) i ocenić, czy ogniska są aktywne.</p>
<p>Jeśli obraz trichoskopowy wskazuje na łysienie plackowate, kieruję do dermatologa – współpracuję z lekarzami specjalistami.</p>`,
      },
      {
        h: 'Jak mogę pomóc?',
        html: `<ul>
  <li>Monitoruję ogniska w trichoskopii i porównuję zdjęcia z kolejnych wizyt – widać, czy włosy odrastają.</li>
  <li>Dobieram łagodną pielęgnację skóry głowy, która nie podrażnia.</li>
  <li>W porozumieniu z lekarzem proponuję zabiegi wspomagające.</li>
  <li>Pomagam zrozumieć przebieg choroby – stres jej nie pomaga, a wiedza daje spokój.</li>
</ul>`,
      },
      {
        h: 'Kiedy pilnie do lekarza?',
        html: `<p>Jeśli ogniska szybko się powiększają, pojawia się ich coraz więcej, wypadają brwi lub rzęsy albo zmieniają się paznokcie – umów wizytę u dermatologa jak najszybciej.</p>`,
      },
    ],
    faq: [
      {
        q: 'Czy łysienie plackowate jest zaraźliwe?',
        a: 'Nie. To choroba autoimmunologiczna – nie można się nią zarazić.',
      },
      {
        q: 'Czy włosy odrosną?',
        a: 'W wielu przypadkach tak, ponieważ mieszki włosowe nie są trwale zniszczone. Przebieg jest jednak indywidualny i trudny do przewidzenia.',
      },
      {
        q: 'Czy trycholog leczy łysienie plackowate?',
        a: 'Leczenie prowadzi dermatolog. Rolą trychologa jest diagnostyka trichoskopowa, monitorowanie ognisk oraz wsparcie pielęgnacyjne i zabiegowe w porozumieniu z lekarzem.',
      },
    ],
  },

  {
    slug: 'lojotokowe-zapalenie-skory-glowy',
    published: false,
    bg: '/assets/images/backgrounds/treatments.webp',
    name: 'Łojotokowe zapalenie skóry głowy',
    title: 'Łojotokowe zapalenie skóry głowy (ŁZS) – trycholog Kraków | Hair & Hair',
    description:
      'Łojotokowe zapalenie skóry głowy (ŁZS): objawy, przyczyny, różnice między ŁZS, łupieżem i łuszczycą oraz terapia trychologiczna w Krakowie.',
    lead: 'Swędząca, zaczerwieniona skóra głowy, tłuste żółtawe łuski i włosy, które przetłuszczają się dzień po myciu? To mogą być objawy łojotokowego zapalenia skóry głowy (ŁZS).',
    sections: [
      {
        h: 'Czym jest ŁZS?',
        html: `<p>Łojotokowe zapalenie skóry to przewlekła, nawracająca choroba zapalna skóry w miejscach bogatych w gruczoły łojowe: na skórze głowy, brwiach, wokół nosa i za uszami. Ważną rolę odgrywają drożdżaki <i>Malassezia</i>, nadmierne wydzielanie łoju oraz indywidualna skłonność.</p>
<p>Objawy często nasilają się przy stresie i zmęczeniu, a także jesienią i zimą.</p>`,
      },
      {
        h: 'Objawy',
        html: `<ul>
  <li>tłuste, żółtawe łuski przylegające do skóry,</li>
  <li>zaczerwienienie skóry głowy,</li>
  <li>swędzenie i pieczenie,</li>
  <li>szybkie przetłuszczanie się włosów,</li>
  <li>czasem nasilone wypadanie włosów.</li>
</ul>`,
      },
      {
        h: 'ŁZS, łupież czy łuszczyca?',
        html: `<p><a href="/problemy/lupiez/">Łupież</a> to łagodniejszy problem – złuszczanie bez wyraźnego stanu zapalnego. Łuszczyca daje zwykle grubsze, srebrzyste blaszki, które często wychodzą poza linię włosów. Objawy bywają podobne, dlatego warto je odróżnić – w trichoskopii każdy z tych problemów wygląda inaczej.</p>`,
      },
      {
        h: 'Jak mogę pomóc?',
        html: `<p>Podczas <a href="/consultations/">konsultacji</a> oceniam skórę głowy w trichoskopii i dobieram plan: szampony i preparaty z substancjami regulującymi pracę gruczołów łojowych i działającymi przeciwgrzybiczo, <a href="/treatments/">zabiegi oczyszczające i łagodzące</a> oraz schemat pielęgnacji na wypadek nawrotów.</p>
<p>Przy nasilonym stanie zapalnym potrzebne bywa leczenie farmakologiczne – wtedy kieruję do dermatologa.</p>`,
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
    published: false,
    bg: '/assets/images/backgrounds/headSpa.webp',
    name: 'Łupież',
    title: 'Łupież suchy i tłusty – trycholog Kraków | Hair & Hair',
    description:
      'Łupież suchy i tłusty: skąd się bierze, dlaczego wraca mimo szamponów i jak trycholog pomaga znaleźć przyczynę. Gabinet Hair & Hair w Krakowie.',
    lead: 'Łupież wraca mimo kolejnych szamponów z drogerii? To znak, że warto poszukać jego przyczyny, a nie tylko usuwać objawy.',
    sections: [
      {
        h: 'Skąd się bierze łupież?',
        html: `<p>Łupież to nadmierne złuszczanie się naskórka skóry głowy. Przyczyniają się do niego m.in. drożdżaki <i>Malassezia</i> i nadmiar sebum, ale także przesuszenie skóry, źle dobrane kosmetyki, zbyt rzadkie lub zbyt agresywne mycie oraz stres.</p>`,
      },
      {
        h: 'Łupież suchy czy tłusty?',
        html: `<ul>
  <li><b>Łupież suchy</b> – drobne, białe, sypkie łuski, często uczucie ściągnięcia skóry.</li>
  <li><b>Łupież tłusty</b> – większe, żółtawe łuski przyklejone do skóry, szybkie przetłuszczanie i swędzenie. Bywa wstępem do <a href="/problemy/lojotokowe-zapalenie-skory-glowy/">łojotokowego zapalenia skóry głowy</a>.</li>
</ul>
<p>Każdy z nich wymaga innej pielęgnacji – szampon na łupież tłusty może dodatkowo przesuszyć skórę przy łupieżu suchym.</p>`,
      },
      {
        h: 'Dlaczego szampon z drogerii nie zawsze działa?',
        html: `<p>Szampon przeciwłupieżowy usuwa objawy, ale nie zawsze trafia w przyczynę. Po jego odstawieniu łupież często wraca, a zbyt długo stosowane silne preparaty mogą przesuszać i podrażniać skórę głowy.</p>`,
      },
      {
        h: 'Jak mogę pomóc?',
        html: `<p>Podczas <a href="/consultations/">konsultacji</a> trichoskopia pozwala odróżnić łupież od łojotokowego zapalenia skóry głowy, łuszczycy czy grzybicy (ta ostatnia wymaga leczenia u lekarza). Na tej podstawie dobieram pielęgnację domową, peelingi i <a href="/treatments/">zabiegi oczyszczające</a> oraz plan profilaktyki, żeby łupież nie wracał.</p>`,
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
];

const visible = items.filter((p) => p.published || DEV);

export default { items: visible };
