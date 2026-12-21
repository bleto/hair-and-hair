// English versions of the "What science says" articles: /en/articles/ and /en/articles/<slug>/ (Polish originals: articles.js).
//
// ⚠️ Health content – Natalia must read each translation (including sources) before it goes live.
// `published: false` = draft: visible only in `npm run dev` (with a "SZKIC" banner, also in the menus), not built for production.
// After approval change to `published: true` (the Polish article must be published too – test/en-content.test.js checks it).
//
// Fields as in articles.js (date = date of the Polish original), plus: pl – slug of the Polish original.
// Links inside the texts must point to English pages (/en/...). Sources stay as in the Polish version.

import problems from './problems.js';
import articles from './articles.js';
import problemsEn from './problemsEn.js';
import { validateEnContent } from '../../lib/en-content.js';

const DEV = process.env.ELEVENTY_RUN_MODE === 'serve' || process.env.ELEVENTY_RUN_MODE === 'watch';

const items = [
  {
    slug: 'how-many-hairs-a-day-is-normal',
    pl: 'ile-wlosow-dziennie-to-norma',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/ile-wlosow-dziennie-to-norma-bg.webp',
    cover: '/assets/images/articles/ile-wlosow-dziennie-to-norma.webp',
    name: 'How many hairs a day is normal to lose?',
    title: 'How Many Hairs a Day Is Normal? What Science Says | Hair & Hair',
    description:
      'How many hairs it’s normal to lose a day, when shedding is a cause for concern and what the research says. Explained by a trichologist in Kraków.',
    lead: 'A handful of hair after washing can be alarming. Before you panic, here’s what research says about normal daily shedding – and when it really is time to act.',
    sections: [
      {
        h: 'How much hair does a healthy person lose?',
        html: `<p>Losing <b>50 to 100 hairs a day</b> is normal. Every hair goes through a cycle: it grows for several years, then stops, rests for about three months and falls out, and a new one grows in its place. At any given moment some of your hair is in this resting phase – those are the hairs you lose when combing and washing.</p>`,
      },
      {
        h: 'Why does it sometimes seem like more is falling out?',
        html: `<ul>
  <li><b>Washing less often</b> – if you wash your hair every few days, the drain collects several days’ worth at once.</li>
  <li><b>Long hair</b> – the same number of long hairs looks like much more.</li>
  <li><b>Season</b> – many people shed a bit more in late summer and autumn.</li>
</ul>`,
      },
      {
        h: 'When is it no longer normal?',
        html: `<p>Increased shedding that starts <b>2–3 months after severe stress, an illness with a high fever, giving birth or rapid weight loss</b> is usually telogen effluvium. It tends to be temporary, but it’s a good idea to check for deficiencies that may be contributing. Read more on our page about <a href="/en/problems/stress-hair-loss/">hair loss from stress</a>.</p>
<p>Gradual thinning is another warning sign – a widening part, a thinner ponytail, scalp showing through on top – even if you never lose much hair at once.</p>`,
      },
      {
        h: 'What does this mean in practice?',
        html: `<p>Don’t count individual hairs – watch the trend. If you’ve been losing noticeably more hair than usual for several weeks, or you can see thinning, book a <a href="/en/consultations/">trichological consultation</a>. Trichoscopy shows whether it’s temporary shedding or something that needs treatment.</p>`,
      },
    ],
    infographics: [
      {
        after: 0,
        type: 'steps',
        title: 'The hair life cycle',
        items: [
          { title: 'Growth (anagen)', meta: '2–7 years', text: 'about 85–90% of the hair on your head' },
          { title: 'Transition (catagen)', meta: '2–3 weeks', text: 'the hair stops growing' },
          { title: 'Rest (telogen)', meta: 'about 3 months', text: 'about 10–15% of hairs – the ones you lose when washing and combing' },
        ],
        note: 'A new hair starts growing in place of the one that fell out.',
      },
      {
        after: 2,
        type: 'stats',
        title: 'Numbers worth knowing',
        items: [
          { value: '50–100', label: 'hairs a day is normal' },
          { value: '100–150k', label: 'hairs on an average scalp' },
          { value: '2–3 months', label: 'from stress or illness to increased shedding' },
        ],
      },
    ],
    sources: [
      { label: 'American Academy of Dermatology: Do you have hair loss or hair shedding?', url: 'https://www.aad.org/public/diseases/hair-loss/insider/shedding' },
    ],
  },
  {
    slug: 'scalp-massage-and-hair',
    pl: 'masaz-skory-glowy-a-wlosy',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/masaz-skory-glowy-a-wlosy-bg.webp',
    cover: '/assets/images/articles/masaz-skory-glowy-a-wlosy.webp',
    name: 'Does scalp massage help your hair?',
    title: 'Scalp Massage and Hair Growth – What Science Says | Hair & Hair',
    description:
      'Does scalp massage make hair thicker? What the studies showed, how long you need to keep it up and what massage won’t do. Explained by a trichologist in Kraków.',
    lead: 'Most of us think of scalp massage as a relaxing extra at the hairdresser’s. Researchers have also looked at whether it affects the hair itself – the results are interesting, but they need some honest context.',
    sections: [
      {
        h: 'What did the studies show?',
        html: `<p>In a 2016 Japanese study, nine healthy men used a scalp massage device <b>for 4 minutes a day for 24 weeks</b>. After six months their hair was <b>thicker</b> (on average 0.092 mm, compared with 0.085 mm at the start), although the number of hairs did not increase.</p>
<p>The authors’ explanation is mechanical: massage stretches the tissue beneath the scalp, and in lab tests, stretched dermal papilla cells (the cells that control hair growth) changed the activity of genes linked to the hair cycle.</p>`,
      },
      {
        h: 'What about hair loss?',
        html: `<p>A 2019 survey asked 340 people who believed they had androgenetic alopecia (not all had a diagnosis) about massaging their scalp according to set instructions (twice a day for 20 minutes). About 69% reported that their hair loss had <b>stabilized or that hair had grown back</b>. The more time and regularity they put in, the better the results (on average they kept it up for about 7 months).</p>
<p>However, these were the participants’ own impressions, not clinical measurements. There was no control group, and some participants were using other treatments at the same time.</p>`,
      },
      {
        h: 'How should you read this?',
        html: `<ul>
  <li><b>Massage is a support, not a treatment.</b> The studies are small, and massage can’t replace treatment when hair loss is caused by hormones, deficiencies or a scalp condition.</li>
  <li><b>Consistency matters.</b> In both studies, results came after months of daily massage, not after one session.</li>
  <li><b>Relaxation matters too.</b> Chronic stress can increase hair loss, and a calm massage helps you unwind.</li>
</ul>`,
      },
      {
        h: 'What does this mean in practice?',
        html: `<p>A few minutes of gentle fingertip massage a day is a safe addition to your hair care. If you’d like massage combined with a proper scalp assessment and products chosen for you, try our <a href="/en/head-spa/">trichological Head Spa</a>. If your hair is falling out or thinning, start with a <a href="/en/consultations/">trichological consultation</a> – massage won’t replace a diagnosis.</p>`,
      },
    ],
    infographics: [
      {
        after: 0,
        type: 'stats',
        title: 'The study in numbers',
        items: [
          { value: '4 min', label: 'of massage a day' },
          { value: '24 wks', label: 'of regular massage' },
          { value: '+8%', label: 'thicker hair after 24 weeks of massage' },
        ],
        note: 'Koyama et al., 2016 – 9 healthy men, massage device, results before vs after.',
      },
      {
        after: 1,
        type: 'bars',
        title: 'Survey: hair loss stabilized or hair grew back',
        max: 100,
        items: [
          { label: 'noticed improvement', value: 68.9, display: '69%', highlight: true },
          { label: 'did not notice improvement', value: 31.1, display: '31%' },
        ],
        note: 'English and Barazesh, 2019 – 340 people, self-reported results, no control group.',
      },
    ],
    sources: [
      { label: 'Koyama T. et al. Standardized Scalp Massage Results in Increased Hair Thickness… Eplasty, 2016', url: 'https://pubmed.ncbi.nlm.nih.gov/26904154/' },
      { label: 'English R.S., Barazesh J.M. Self-Assessments of Standardized Scalp Massages for Androgenic Alopecia: Survey Results. Dermatology and Therapy, 2019', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6380978/' },
    ],
  },
  {
    slug: 'ozempic-and-hair-loss',
    pl: 'ozempic-a-wypadanie-wlosow',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/ozempic-a-wypadanie-wlosow-bg.webp',
    cover: '/assets/images/articles/ozempic-a-wypadanie-wlosow.webp',
    name: 'Ozempic, Mounjaro and hair loss',
    title: 'Ozempic, Mounjaro and Hair Loss – What Science Says | Hair & Hair',
    description:
      'Do weight-loss drugs (Ozempic, Wegovy, Mounjaro) cause hair loss? What studies show, why it happens and whether hair grows back.',
    lead: 'GLP-1 drugs such as Ozempic, Wegovy and Mounjaro help people lose weight – and more and more people are asking whether they cause hair loss. Here’s what we know so far.',
    sections: [
      {
        h: 'What do studies show?',
        html: `<p>In a large study published in The BMJ in 2026, researchers from the University of Pennsylvania compared more than ten thousand people with type 2 diabetes. Hair loss was <b>more common</b> in those taking GLP-1 drugs than in people on other diabetes medications – but still <b>rare: fewer than 7 cases per 1,000 people a year</b>.</p>
<p>This was non-scarring hair loss, meaning the hair follicles are not permanently damaged.</p>`,
      },
      {
        h: 'Why does it happen?',
        html: `<p>The most likely cause is <b>rapid weight loss and a change in eating habits</b>, not a direct effect of the drug on the hair. The mechanism is a familiar one – telogen effluvium: during a big change the body “saves energy”, more hairs move into the resting phase and fall out <b>2–3 months later</b>. The same can happen after bariatric surgery or a restrictive diet.</p>
<p>Deficiencies also play a part, as they develop easily when you eat much smaller portions – especially of <b>protein, iron and zinc</b>.</p>`,
      },
      {
        h: 'Will the hair grow back?',
        html: `<p>Telogen effluvium is usually <b>temporary</b> – once weight stabilizes and deficiencies are corrected, hair usually grows back within several months to a year or more. Research hasn’t yet shown exactly how long the shedding lasts in people taking these drugs.</p>
<p>Don’t stop the medication on your own – any change to your treatment is for your prescribing doctor to decide.</p>`,
      },
      {
        h: 'What does this mean in practice?',
        html: `<ul>
  <li>Include <b>protein in every meal</b>, even when you’re eating less.</li>
  <li>Ask your doctor for <b>blood tests</b> (including ferritin, vitamin D and zinc), especially if you are losing weight quickly.</li>
  <li>If the shedding lasts longer than a few months or you see thinning, book a <a href="/en/consultations/">trichological consultation</a>. Trichoscopy helps distinguish temporary shedding from other causes, such as androgenetic alopecia, which rapid weight loss can bring to light.</li>
</ul>
<p>Read more about this mechanism on our page about <a href="/en/problems/stress-hair-loss/">hair loss from stress</a>.</p>`,
      },
    ],
    infographics: [
      {
        after: 0,
        type: 'bars',
        title: 'New cases of hair loss per 1,000 people per year',
        max: 8,
        items: [
          { label: 'GLP-1 drugs (e.g. Ozempic)', value: 6.91, display: '6.9', highlight: true },
          { label: 'other diabetes drugs (SGLT-2)', value: 5.04, display: '5.0' },
        ],
        note: 'The BMJ, 2026 – observational study, people with type 2 diabetes.',
      },
      {
        after: 1,
        type: 'steps',
        title: 'How it usually goes',
        items: [
          { title: 'Rapid weight loss', meta: 'first months', text: 'smaller portions, often less protein and iron' },
          { title: 'Increased shedding', meta: 'after 2–3 months', text: 'more hairs enter the resting phase' },
          { title: 'Regrowth', meta: 'once weight stabilizes', text: 'usually within several months to a year or more' },
        ],
      },
    ],
    sources: [
      { label: 'BMJ Group: GLP-1 diabetes drugs linked to increased risk of hair loss (The BMJ, 2026)', url: 'https://bmjgroup.com/glp-1-diabetes-drugs-linked-to-increased-risk-of-hair-loss/' },
      { label: 'Penn Medicine: Diabetic GLP-1 use linked to increased hair loss risk', url: 'https://www.pennmedicine.org/news/diabetic-glp1-use-linked-to-increased-hair-loss-risk' },
    ],
  },
  {
    slug: 'biotin-for-hair',
    pl: 'biotyna-na-wlosy',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/biotyna-na-wlosy-bg.webp',
    cover: '/assets/images/articles/biotyna-na-wlosy.webp',
    name: 'Biotin for hair – does it work?',
    title: 'Biotin for Hair – Does It Work? What Science Says | Hair & Hair',
    description:
      'Does biotin help with hair loss? What the research says, who actually benefits from it, and why biotin can skew blood test results.',
    lead: 'Biotin is probably the most popular “hair” supplement. We look at what the research says – and at one side effect few people know about.',
    sections: [
      {
        h: 'What do studies say?',
        html: `<p>A 2017 review found 18 reported cases in which biotin improved hair or nails – but <b>every one of those people had a biotin deficiency or an underlying condition</b> affecting hair growth. In healthy people without a deficiency there is <b>no evidence</b> that biotin reduces hair loss or speeds up growth.</p>
<p>Biotin deficiency is rare – a normal diet covers your needs (good sources include eggs, nuts, seeds, meat and fish).</p>`,
      },
      {
        h: 'Biotin and blood test results',
        html: `<p>This is the most important part of the article. The high doses of biotin found in “hair, skin and nails” supplements can <b>skew the results of some lab tests</b> – including thyroid tests (TSH, FT4) and troponin, which is used to diagnose heart attacks. The US Food and Drug Administration (FDA) has been warning about this since 2017.</p>
<p>A misleading thyroid result can lead to the wrong diagnosis – and thyroid problems are a common cause of hair loss.</p>`,
      },
      {
        h: 'What does this mean in practice?',
        html: `<ul>
  <li><b>Cause first, supplement second.</b> Hair loss has many possible causes – from low iron or vitamin D to thyroid and other hormonal problems. Taking biotin “just in case” rarely solves anything.</li>
  <li><b>Before a blood test</b>, tell your doctor or the lab that you take biotin. You’ll usually be advised to stop it a few days beforehand – ask how long applies to you.</li>
  <li>Bring a list of your supplements to your <a href="/en/consultations/">trichological consultation</a> – we’ll go through which ones are worth taking and which you can drop.</li>
</ul>
<p>Read more about the thyroid and hair on our page <a href="/en/problems/hair-loss-thyroid-pcos/">Hair loss, the thyroid and PCOS</a>.</p>`,
      },
    ],
    infographics: [
      {
        after: 0,
        type: 'stats',
        title: 'Biotin in numbers',
        items: [
          { value: '18 of 18', label: 'reported improvements were in people with a deficiency or an underlying condition' },
          { value: 'no evidence', label: 'that it helps healthy people without a deficiency' },
          { value: 'up to 650×', label: 'the recommended daily intake – in some supplements (FDA)' },
        ],
      },
      {
        after: 1,
        type: 'steps',
        title: 'Taking biotin? Before a blood test',
        items: [
          { title: 'Tell your doctor', text: 'or the lab that you take biotin or a “hair” supplement' },
          { title: 'Ask about stopping', text: 'you’re usually advised to stop a few days before the test' },
          { title: 'Check the label', text: 'biotin is also in multivitamins – look for “biotin” or “vitamin B7”' },
        ],
      },
    ],
    sources: [
      { label: 'Patel D.P., Swink S.M., Castelo-Soccio L. A Review of the Use of Biotin for Hair Loss. Skin Appendage Disorders, 2017', url: 'https://pubmed.ncbi.nlm.nih.gov/28879195/' },
      { label: 'Soleymani T., Lo Sicco K., Shapiro J. The Infatuation With Biotin Supplementation. Journal of Drugs in Dermatology, 2017', url: 'https://jddonline.com/articles/dermatology/S1545961617P0496X' },
      { label: 'FDA: Biotin Interference with Troponin Lab Tests (2019 update)', url: 'https://www.fda.gov/medical-devices/in-vitro-diagnostics/biotin-interference-troponin-lab-tests-assays-subject-biotin-interference' },
    ],
  },
  {
    slug: 'rosemary-oil-vs-minoxidil',
    pl: 'olejek-rozmarynowy-czy-minoksydyl',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/olejek-rozmarynowy-czy-minoksydyl-bg.webp',
    cover: '/assets/images/articles/olejek-rozmarynowy-czy-minoksydyl.webp',
    name: 'Rosemary oil or minoxidil?',
    title: 'Rosemary Oil vs Minoxidil for Hair – What Science Says | Hair & Hair',
    description:
      'Does rosemary oil work like minoxidil? What the only comparative study showed, its limitations and how to use the oil safely. Explained by a trichologist.',
    lead: 'You’ll often read online that rosemary oil works as well as minoxidil for hair loss. We look at the study behind the claim – and at what it actually shows.',
    sections: [
      {
        h: 'Where does this comparison come from?',
        html: `<p>From a 2015 study in the journal SKINmed, which included <b>100 men with androgenetic alopecia</b>. For 6 months, half of them applied a rosemary oil lotion twice a day and the other half used <b>2% minoxidil</b>.</p>
<p>After 3 months, hair counts hadn’t changed in either group. After 6 months, both groups had more hair than at the start, and <b>the difference between them was not statistically significant</b>. Scalp itching was more common with minoxidil.</p>
<p>The actual numbers are worth a look, though: in the measured area of the scalp, the average hair count rose from about 123 to 130 with rosemary and from about 138 to 141 with minoxidil – <b>small changes in both groups</b>.</p>`,
      },
      {
        h: 'Why isn’t that enough to say it “works like minoxidil”?',
        html: `<ul>
  <li><b>It’s one small study</b> – 50 people per group – and no other study has confirmed the result.</li>
  <li><b>It was compared with the weaker 2% minoxidil</b>, not the more commonly used 5%.</li>
  <li><b>There was no placebo group</b>, so we don’t know how much of the improvement came from the product itself.</li>
  <li><b>The participants were young men</b> with mild to moderate hair loss – the result can’t be directly applied to women or to other types of hair loss.</li>
  <li><b>The study lasted only six months.</b></li>
</ul>
<p>Reviews published in 2025 agree that the evidence for rosemary oil is limited. A 2025 Canadian expert consensus <b>does not recommend</b> rosemary oil for androgenetic alopecia – but it does recommend topical minoxidil.</p>`,
      },
      {
        h: 'What do we know about minoxidil?',
        html: `<p>Topical minoxidil is a medication for androgenetic alopecia that has been tested in many clinical trials. Good to know:</p>
<ul>
  <li>results take time – usually <b>at least a few months</b> of regular use,</li>
  <li>there may be a <b>temporary increase in shedding</b> at the beginning,</li>
  <li>it only works while you use it – <b>once you stop, the benefit gradually wears off</b>,</li>
  <li>the most common side effects are itching and irritation of the scalp.</li>
</ul>
<p>Minoxidil helps with androgenetic alopecia, but it isn’t the answer to every type of hair loss. That’s why it pays to find the cause first.</p>`,
      },
      {
        h: 'If you want to try rosemary oil',
        html: `<ul>
  <li><b>Don’t apply pure essential oil</b> to your scalp. The study used a ready-made lotion, not undiluted oil.</li>
  <li>Essential oils, including rosemary, can cause <b>irritation or contact allergy</b>. If you get itching, redness or a rash – stop using it.</li>
  <li><b>Oil is no substitute for a diagnosis.</b> Hair loss can have many causes – from deficiencies and thyroid problems to stress – and each needs a different approach.</li>
</ul>
<p>During a <a href="/en/consultations/">trichological consultation</a> we’ll use trichoscopy to find out what type of hair loss you have and choose an approach that makes sense for you.</p>`,
      },
    ],
    infographics: [
      {
        after: 0,
        type: 'stats',
        title: 'The 2015 study in numbers',
        items: [
          { value: '1', label: 'study comparing rosemary oil with minoxidil' },
          { value: '100', label: 'participants – men with androgenetic alopecia only' },
          { value: '2%', label: 'minoxidil strength in the study (no comparison with 5%)' },
        ],
      },
      {
        after: 3,
        type: 'steps',
        title: 'Before you reach for the oil',
        items: [
          { title: 'Find the cause', text: 'hair loss has many causes – oil is no substitute for a diagnosis' },
          { title: 'Don’t use pure oil', text: 'choose a ready-made product or properly diluted oil' },
          { title: 'Watch your skin', text: 'itching, redness or a rash is a sign to stop' },
        ],
      },
    ],
    sources: [
      { label: 'Panahi Y. et al. Rosemary oil vs minoxidil 2% for the treatment of androgenetic alopecia: a randomized comparative trial. SKINmed, 2015', url: 'https://pubmed.ncbi.nlm.nih.gov/25842469/' },
      { label: 'Gupta A.K. et al. Do Non-Prescription Products Help in Managing Androgenic Alopecia? Skin Appendage Disorders, 2025', url: 'https://pubmed.ncbi.nlm.nih.gov/40475103/' },
      { label: 'Landells I. et al. A Canadian Consensus on Androgenetic Alopecia: Approach and Management. Journal of Cutaneous Medicine and Surgery, 2025', url: 'https://pubmed.ncbi.nlm.nih.gov/40986632/' },
      { label: 'American Academy of Dermatology: Hair loss – diagnosis and treatment', url: 'https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat' },
      { label: 'Miroddi M. et al. Rosmarinus officinalis L. as cause of contact dermatitis. Allergologia et Immunopathologia, 2014', url: 'https://pubmed.ncbi.nlm.nih.gov/23827646/' },
    ],
  },
  {
    slug: 'collagen-for-hair-growth',
    pl: 'kolagen-a-porost-wlosow',
    published: true,
    date: '2026-12-09',
    bg: '/assets/images/articles/kolagen-a-porost-wlosow-bg.webp',
    cover: '/assets/images/articles/kolagen-a-porost-wlosow.webp',
    name: 'Collagen and hair growth',
    title: 'Collagen for Hair – Does It Work? What Science Says | Hair & Hair',
    description:
      'Do collagen supplements help with hair loss and hair growth? What studies say, who funded them and what to look out for. Explained by a trichologist from Kraków.',
    lead: 'Collagen drinks are marketed as the way to glowing skin and thick hair. We look at what the studies say – and why it pays to read them closely.',
    sections: [
      {
        h: 'What is hair made of?',
        html: `<p>Hair is made mainly of <b>keratin, not collagen</b>. Collagen taken by mouth is digested in the gut – what reaches your bloodstream are amino acids and small peptides, not intact collagen that gets “built into” your hair or skin. Your body decides how to use them.</p>`,
      },
      {
        h: 'What do studies say about hair?',
        html: `<p>Studies on collagen and hair are few. They are <b>small and short</b>, often test products with many ingredients, and <b>most were run or funded by supplement manufacturers</b>. They mostly measured how the hair looked or how thick it was – not whether hair loss decreased.</p>
<p>For example, in a 2024 study (138 people, 12 weeks, collagen with vitamin C), <b>hair counts did not change significantly</b> compared with placebo – only the rating of how “healthy” the hair looked improved. The study was run and funded by the supplement’s manufacturer.</p>
<p>No review of the research has confirmed that collagen reduces hair loss.</p>`,
      },
      {
        h: 'What about skin?',
        html: `<p>Most collagen research looks at skin. A 2025 meta-analysis in The American Journal of Medicine pooled <b>23 trials with 1,474 participants</b>. Taken together, the results looked promising – but in trials <b>not funded by manufacturers</b>, and in the highest-quality trials, <b>there was no effect</b>. The authors concluded that there is currently no clinical evidence to support using collagen supplements to prevent or treat skin aging.</p>`,
      },
      {
        h: 'What does this mean in practice?',
        html: `<ul>
  <li><b>Dietary protein matters.</b> Too little protein – or too little iron or zinc – can increase hair loss. Make sure your everyday diet includes good-quality protein.</li>
  <li><b>Collagen is no substitute for finding the cause.</b> Hair loss has many possible causes – from deficiencies and thyroid or other hormonal problems to stress.</li>
  <li>Bring a list of the supplements you take to your <a href="/en/consultations/">trichological consultation</a> – we’ll go through which ones are worth taking.</li>
</ul>
<p>Read about another popular “hair” supplement in the article <a href="/en/articles/biotin-for-hair/">Biotin for hair – does it work?</a></p>`,
      },
    ],
    infographics: [
      {
        after: 2,
        type: 'stats',
        title: 'Collagen and skin – a 2025 meta-analysis',
        items: [
          { value: '23', label: 'randomized controlled trials' },
          { value: '1,474', label: 'participants' },
          { value: 'no effect', label: 'in trials not funded by manufacturers' },
        ],
      },
      {
        after: 3,
        type: 'steps',
        title: 'Before you buy collagen “for hair”',
        items: [
          { title: 'Find the cause', text: 'of your hair loss – a supplement taken on a hunch rarely solves the problem' },
          { title: 'Check your diet', text: 'are you getting enough protein, iron and zinc?' },
          { title: 'Read studies critically', text: 'who funded them and what was measured – hair appearance or hair loss' },
        ],
      },
    ],
    sources: [
      { label: 'Myung S.K., Park Y. Effects of Collagen Supplements on Skin Aging: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. The American Journal of Medicine, 2025', url: 'https://pubmed.ncbi.nlm.nih.gov/40324552/' },
      { label: 'Reilly D.M. et al. Dermatology Research and Practice, 2024 (study: collagen with vitamin C and hair, 138 people)', url: 'https://pubmed.ncbi.nlm.nih.gov/39021368/' },
      { label: 'Biełach-Bazyluk A. et al. Nutrients, 2026 (review: supplements and hair condition)', url: 'https://pubmed.ncbi.nlm.nih.gov/42451143/' },
      { label: 'Iwai K. et al. Journal of Agricultural and Food Chemistry, 2005 (collagen peptides in the blood after ingestion)', url: 'https://pubmed.ncbi.nlm.nih.gov/16076145/' },
      { label: 'American Academy of Dermatology: Hair loss – who gets and causes', url: 'https://www.aad.org/public/diseases/hair-loss/causes/18-causes' },
    ],
  },
];

// Published EN pages: Polish version published, links only to published EN pages – otherwise the build fails.
validateEnContent({ plProblems: problems.all, plArticles: articles.all, enProblems: problemsEn.all, enArticles: items });

const visible = items.filter((a) => a.published || DEV).sort((a, b) => b.date.localeCompare(a.date));

export default {
  items: visible,
  // Polish slug → English slug, only for articles that are built (used for hreflang and the language switcher)
  byPl: Object.fromEntries(visible.map((a) => [a.pl, a.slug])),
  all: items, // with drafts – for tests only (test/en-content.test.js); templates use items
};
