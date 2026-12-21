// English versions of the problem pages: /en/problems/ and /en/problems/<slug>/ (Polish originals: problems.js).
//
// ⚠️ Medical content – Natalia must read each translation before it goes live.
// `published: false` = draft: visible only in `npm run dev` (with a "SZKIC" banner, also in the menus), not built for production.
// After approval change to `published: true` (the Polish page must be published too – test/en-content.test.js checks it).
//
// Fields as in problems.js, plus: pl – slug of the Polish original (hreflang + language switcher).
// Links inside the texts must point to English pages (/en/...).

const DEV = process.env.ELEVENTY_RUN_MODE === 'serve' || process.env.ELEVENTY_RUN_MODE === 'watch';

const items = [
  {
    slug: 'hair-loss-in-women',
    pl: 'wypadanie-wlosow-u-kobiet',
    published: true,
    bg: '/assets/images/problems/wypadanie-wlosow-u-kobiet-bg.webp',
    cover: '/assets/images/problems/wypadanie-wlosow-u-kobiet.webp',
    name: 'Hair loss in women',
    title: 'Hair Loss in Women – Trichologist Kraków | Hair & Hair',
    description:
      'Hair loss in women: the most common causes, when to be concerned and how a trichologist looks for the cause. Hair & Hair clinic in Kraków.',
    heading: 'Hair loss in women – causes, diagnosis and treatment',
    lead: 'Noticing more and more hair on your brush, in the shower or on your pillow? Or does your hair feel thinner and flatter, and your usual hairstyle no longer looks the way it used to?',
    sections: [
      {
        html: `<p>Hair loss in women has many possible causes. It can reflect changes elsewhere in the body, a disrupted hair growth cycle or a problem with the scalp itself.</p>
<p><b>Effective treatment starts with finding out why the hair is falling out</b> – not just trying to stop the shedding.</p>`,
      },
      {
        h: 'When is hair loss normal?',
        html: `<p>Hair shedding is a natural part of the hair growth cycle. Every hair goes through successive phases: growth (anagen), transition (catagen) and rest (telogen), after which it falls out.</p>
<p>Losing around <b>50–100 hairs a day</b> is generally considered normal. The exact number varies from person to person, though, and depends on things like hair density, hair length and how often you wash your hair.</p>
<p>Signs worth paying attention to:</p>
<ul>
  <li>a clear increase in the amount of hair falling out,</li>
  <li>gradually decreasing hair density,</li>
  <li>a widening part or visible patches of scalp,</li>
  <li>a thinner ponytail,</li>
  <li>excessive shedding that lasts for several weeks or months,</li>
  <li>thinning in one area or bald patches.</li>
</ul>
<p>Don’t wait until the problem becomes obvious. The sooner we find the cause, the sooner the right treatment can start.</p>`,
      },
      {
        h: 'What are the most common causes of hair loss in women?',
        html: `<p>Hair loss rarely has a single cause – often several factors overlap. The most common are:</p>
<h3>1. Hormonal imbalances</h3>
<p>Hormonal shifts can affect the hair growth cycle. Common examples are thyroid disorders, <a href="/en/problems/hair-loss-thyroid-pcos/">polycystic ovary syndrome (PCOS)</a> and the hormonal changes of pregnancy, the postpartum period and perimenopause.</p>
<h3>2. Nutritional deficiencies</h3>
<p>Too few calories, too little protein, low iron and other deficiencies can disrupt healthy hair growth. Checking your iron levels is especially important if you have heavy periods or follow a restrictive diet.</p>
<h3>3. Thyroid disorders</h3>
<p>Both an underactive and an overactive thyroid can affect your hair. Hair loss can also accompany autoimmune thyroid disease.</p>
<h3>4. Chronic stress and past illnesses</h3>
<p>Severe physical or emotional stress, an illness with a high fever, surgery or other major strain on the body can trigger <a href="/en/problems/stress-hair-loss/">telogen effluvium</a>. It typically shows as increased shedding all over the scalp that starts with a delay – usually a few months after the trigger.</p>
<h3>5. Pregnancy, childbirth and hormonal changes</h3>
<p>Many women experience increased hair loss <a href="/en/problems/postpartum-hair-loss/">after giving birth</a>. It is linked to a temporary rise in the number of hairs entering the resting (telogen) phase.</p>
<h3>6. Scalp conditions</h3>
<p><a href="/en/problems/seborrheic-dermatitis/">Seborrheic dermatitis</a>, psoriasis and other scalp conditions can go hand in hand with excessive hair loss and need proper diagnosis and treatment.</p>
<h3>7. Medications and lifestyle factors</h3>
<p>Some medications, rapid weight loss, restrictive diets, malnutrition or prolonged physical strain can also affect the hair growth cycle.</p>`,
      },
      {
        h: 'How I look for the cause of hair loss',
        html: `<p>At HAIR&amp;HAIR I don’t treat symptoms in isolation. I look at the whole picture, because your hair can reflect both the health of your scalp and your general health.</p>
<p>During a <a href="/en/consultations/">trichological consultation</a>:</p>
<ul>
  <li>I take a detailed history of your health, lifestyle, diet, medications and how the problem developed,</li>
  <li>I look at the pattern of hair loss and how long it has been going on,</li>
  <li>I examine your scalp and hair under magnification with a trichoscope,</li>
  <li>I assess hair density, differences in hair thickness, the follicular openings and the overall condition of the scalp,</li>
  <li>I review any blood test results you have and flag anything that may need further medical investigation.</li>
</ul>
<p>Depending on the clinical picture and your history, you may also need to see a dermatologist or an endocrinologist, or have further blood tests.</p>`,
      },
      {
        h: 'What next? An individual treatment plan',
        html: `<p>There is no single product or treatment that solves every cause of hair loss.</p>
<p>That’s why the next step is an <b>individual treatment plan</b>, tailored to the confirmed or suspected cause. It may include:</p>
<ul>
  <li>scalp care chosen for your needs,</li>
  <li>support for a healthy, balanced scalp,</li>
  <li><a href="/en/treatments/">trichological treatments</a> as a supporting part of the plan,</li>
  <li>changes to your daily hair care habits,</li>
  <li>if needed, working with a doctor on dermatological or general medical treatment.</li>
</ul>
<p>My aim is not only to reduce the shedding, but above all to find its cause and put together a sensible plan for what comes next.</p>`,
      },
      {
        h: 'When should you see a trichologist?',
        html: `<p>If your hair is falling out more than it used to, losing density or visibly changing, don’t wait for it to get worse.</p>
<p>During a consultation at HAIR&amp;HAIR in Kraków, we will look at the condition of your hair and scalp, analyze the possible causes and agree on the next steps.</p>
<p><b>Let’s find the cause first, instead of trying one product after another.</b></p>
<p><a href="/en/booking/">Book a trichological consultation in Kraków →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'How many hairs a day is it normal to lose?',
        a: 'Anything from a few dozen to around 100 hairs a day is normal. What should concern you is a clear increase in shedding that lasts several weeks, or visible thinning.',
      },
      {
        q: 'Does hair loss in women go away on its own?',
        a: 'If the cause is temporary (stress, illness, giving birth), the shedding usually settles within a few months. Androgenetic alopecia (female pattern hair loss), however, is progressive, so it’s best to act early.',
      },
      {
        q: 'How long until treatment shows results?',
        a: 'The first results usually show after about 3 months, and the full effect after about 6 months – that’s how long new hair takes to grow.',
      },
    ],
  },

  {
    slug: 'postpartum-hair-loss',
    pl: 'wypadanie-wlosow-po-porodzie',
    published: true,
    bg: '/assets/images/problems/wypadanie-wlosow-po-porodzie-bg.webp',
    cover: '/assets/images/problems/wypadanie-wlosow-po-porodzie.webp',
    name: 'Postpartum hair loss',
    title: 'Postpartum Hair Loss – Trichologist Kraków | Hair & Hair',
    description:
      'Postpartum hair loss: why it happens, how long it lasts and when to see a trichologist. Hair & Hair clinic in Kraków.',
    heading: 'Postpartum hair loss – why hair falls out after giving birth and what helps',
    lead: 'Noticing more and more hair on your brush or in the shower, or feeling that your hair gets thinner by the day? Postpartum hair loss affects many women in the first months after having a baby.',
    sections: [
      {
        html: `<p>It can be unsettling, but in most cases it is a <b>natural result of the hormonal changes</b> that follow pregnancy.</p>`,
      },
      {
        h: 'Why does hair fall out after giving birth?',
        html: `<p>During pregnancy, high estrogen levels prolong the growth phase (anagen), which is why many women find their hair gets thicker and sheds less.</p>
<p>After the birth, estrogen levels fall and many hairs move into the resting phase (telogen) at once. As a result, usually about <b>2–4 months after delivery</b>, you notice increased shedding all over the scalp. This is known as <b>postpartum telogen effluvium</b>.</p>`,
      },
      {
        h: 'How long does postpartum hair loss last?',
        html: `<p>The shedding usually lasts a few months and then gradually settles. For most women, hair density improves within <b>6–12 months after giving birth</b>.</p>
<p>If the shedding is very heavy, lasts more than a year or comes with obvious thinning, other causes should be looked for – such as nutritional deficiencies, <a href="/en/problems/hair-loss-thyroid-pcos/">thyroid problems</a> or other health issues.</p>`,
      },
      {
        h: 'What can you do at home?',
        html: `<p>While your hair is shedding, focus on looking after yourself and treating your hair gently:</p>
<ul>
  <li>Make sure you get enough protein and eat a varied, nutritious diet.</li>
  <li>Avoid restrictive diets and rapid weight loss.</li>
  <li>Go easy on tight hairstyles and heavy styling.</li>
  <li>Use gentle products that suit your scalp.</li>
  <li>Don’t start hair supplements or growth products before checking what your body actually needs.</li>
</ul>
<p>Scalp serums or supplements on their own won’t fix every cause of hair loss.</p>`,
      },
      {
        h: 'How can I help you at HAIR&HAIR?',
        html: `<p>Hair loss after pregnancy isn’t always down to hormones alone. That’s why during a <a href="/en/consultations/">trichological consultation</a> I look not only at your scalp and hair, but also at how the problem developed and anything else that may be affecting hair growth.</p>
<p>I perform trichoscopy, review any blood test results you have and help work out whether the shedding is typical for the postpartum period or needs further investigation.</p>
<p>Based on that, I give you personal recommendations for hair care and next steps – and tell you if you should see a doctor.</p>
<p><b>Motherhood brings a lot of changes. Hair loss is one you don’t have to deal with alone.</b></p>
<p><a href="/en/booking/">Book a trichological consultation at HAIR&amp;HAIR in Kraków →</a> and find out what your hair needs.</p>`,
      },
    ],
    faq: [
      {
        q: 'Is hair loss after giving birth normal?',
        a: 'Yes. Increased shedding 2–4 months after giving birth affects many women and is caused by hormonal changes. It is usually temporary.',
      },
      {
        q: 'Will my hair grow back?',
        a: 'In the vast majority of cases, yes – hair density usually improves within 6–12 months of giving birth. If it doesn’t, another cause should be ruled out.',
      },
    ],
  },

  {
    slug: 'seborrheic-dermatitis',
    pl: 'lojotokowe-zapalenie-skory-glowy',
    published: true,
    bg: '/assets/images/problems/lojotokowe-zapalenie-skory-glowy-bg.webp',
    cover: '/assets/images/problems/lojotokowe-zapalenie-skory-glowy.webp',
    name: 'Seborrheic dermatitis of the scalp',
    title: 'Seborrheic Dermatitis of the Scalp – Trichologist Kraków | Hair & Hair',
    description:
      'Seborrheic dermatitis of the scalp: symptoms, diagnosis and choosing the right scalp care. Trichological consultation at Hair & Hair in Kraków.',
    heading: 'Seborrheic dermatitis of the scalp – symptoms and care',
    lead: 'Itchy scalp, dandruff that keeps coming back, redness or excess oil? These can be the first signs of seborrheic dermatitis – a chronic, relapsing inflammatory skin condition that often affects the scalp.',
    sections: [
      {
        h: 'How do you recognize seborrheic dermatitis?',
        html: `<p>The most common symptoms include:</p>
<ul>
  <li><a href="/en/problems/dandruff/">dandruff</a>, often greasy and yellowish,</li>
  <li>itching and irritation of the scalp,</li>
  <li>redness,</li>
  <li>an oily scalp,</li>
  <li>flaking that keeps coming back.</li>
</ul>
<p>Similar symptoms can also appear in other conditions, such as scalp psoriasis – which is why <b>an accurate diagnosis matters</b>.</p>`,
      },
      {
        h: 'How can I help you at HAIR&HAIR?',
        html: `<p>During a <a href="/en/consultations/">trichological consultation</a> I examine your scalp, perform trichoscopy and look closely at the type of skin changes.</p>
<p>Based on that, I help you choose the right scalp care, explain the next steps and – if needed – recommend seeing a dermatologist.</p>
<p><b>You don’t have to put up with constant itching, flaking and irritation.</b> Find out what is behind it and how to look after your scalp properly.</p>
<p><a href="/en/booking/">Book a trichological consultation at HAIR&amp;HAIR in Kraków →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Can seborrheic dermatitis be cured for good?',
        a: 'It is a chronic condition that tends to flare up again. With the right care, though, symptoms can stay under control for long periods, and you’ll know how to react quickly when they return.',
      },
      {
        q: 'Does seborrheic dermatitis cause hair loss?',
        a: 'Inflammation can increase hair shedding. Once it settles, shedding usually decreases too.',
      },
      {
        q: 'How often should I wash my hair with seborrheic dermatitis?',
        a: 'Usually more often rather than less – regular washing removes excess sebum and flakes. I recommend a washing routine and shampoos individually for each person.',
      },
    ],
  },

  {
    slug: 'dandruff',
    pl: 'lupiez',
    published: true,
    bg: '/assets/images/problems/lupiez-bg.webp',
    cover: '/assets/images/problems/lupiez.webp',
    name: 'Dandruff',
    title: 'Dry and Oily Dandruff – Trichologist Kraków | Hair & Hair',
    description:
      'Dry and oily dandruff: where it comes from, why it keeps coming back despite shampoos, and how a trichologist helps find the cause. Hair & Hair clinic in Kraków.',
    heading: 'Dandruff – causes, symptoms and scalp care',
    lead: 'White flakes on your shoulders, flakes of skin in your hair or a scalp that won’t stop itching? Dandruff is one of the most common scalp problems, and it comes in different forms with different causes.',
    sections: [
      {
        html: `<p>There are two main types: <b>dry dandruff</b>, with small white flakes that fall off easily, and <b>oily dandruff</b>, with larger, yellowish flakes that stick to the scalp, often alongside excess oil.</p>`,
      },
      {
        h: 'Why does dandruff appear?',
        html: `<p>Possible causes include disrupted shedding of skin cells, <i>Malassezia</i> yeasts that naturally live on the scalp, individual predisposition and a disturbed scalp balance.</p>
<p>Dandruff that keeps coming back can also be a symptom of <a href="/en/problems/seborrheic-dermatitis/">seborrheic dermatitis</a>, which is why <b>an accurate diagnosis matters</b>.</p>`,
      },
      {
        h: 'How can I help you at HAIR&HAIR?',
        html: `<p>During a <a href="/en/consultations/">trichological consultation</a> I examine your scalp, perform trichoscopy and assess the type of flaking.</p>
<p>Based on that, I help you choose the right care, explain the next steps and – if needed – recommend seeing a dermatologist.</p>
<p><b>Dandruff doesn’t have to be a lifelong battle.</b> Instead of buying yet another shampoo at random, find out what your scalp actually needs.</p>
<p><a href="/en/booking/">Book a trichological consultation at HAIR&amp;HAIR in Kraków →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Is dandruff contagious?',
        a: 'No, you cannot catch dandruff from someone else.',
      },
      {
        q: 'How quickly can I get rid of dandruff?',
        a: 'With the right care, things usually improve within a few weeks. If you are prone to dandruff, regular maintenance helps keep it from coming back.',
      },
      {
        q: 'When should I see a doctor about dandruff?',
        a: 'When the scalp is very red, weeping or painful, when bald patches appear, or when similar changes show up elsewhere on your body.',
      },
    ],
  },
  {
    // One page for women and men – as in the Polish version (Natalia, 2026-12-09).
    slug: 'androgenetic-alopecia',
    pl: 'lysienie-androgenowe',
    published: true,
    bg: '/assets/images/problems/lysienie-androgenowe-bg.webp',
    cover: '/assets/images/problems/lysienie-androgenowe.webp',
    name: 'Androgenetic alopecia',
    title: 'Androgenetic Alopecia – Symptoms and Diagnosis | Trichologist Kraków',
    description:
      'Androgenetic alopecia (male and female pattern hair loss): symptoms, trichoscopy and how trichological therapy can support dermatological treatment. Consultation at Hair & Hair in Kraków.',
    heading: 'Androgenetic alopecia – symptoms and diagnosis',
    lead: 'Androgenetic alopecia (male or female pattern hair loss) is a chronic, progressive condition in which hair follicles gradually shrink (miniaturize) and hair density falls. It affects both women and men, although it usually looks different in each.',
    sections: [
      {
        html: `<p>Typical signs are gradual thinning, hairs becoming finer, and hair loss in a characteristic pattern.</p>`,
      },
      {
        h: 'How can I help you at HAIR&HAIR?',
        html: `<p>During a <a href="/en/consultations/">trichological consultation</a> I assess the condition of your scalp and hair, perform trichoscopy and look for signs of follicle miniaturization.</p>
<p>Androgenetic alopecia should be diagnosed and treated by a dermatologist. Years of practice have shown me, however, that combining dermatological treatment with well-chosen trichological therapy is worthwhile. Medication is the foundation; trichological care complements it by looking after the scalp and the condition of the hair.</p>
<p>At HAIR&amp;HAIR I believe in a considered, individual approach and in specialists working together.</p>
<p><a href="/en/booking/">Book a trichological consultation at HAIR&amp;HAIR in Kraków →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Does androgenetic alopecia only affect men?',
        a: 'No. It affects both men and women, but it often looks different: men tend to lose hair at the temples and on the crown, while women usually notice thinning on the top of the head and along the parting.',
      },
      {
        q: 'Who treats androgenetic alopecia?',
        a: 'A dermatologist diagnoses and treats it – medication is the foundation. Trichological therapy can complement it by looking after the scalp and the condition of the hair.',
      },
      {
        q: 'When should I book a consultation?',
        a: 'When you notice your hair gradually thinning or getting finer. Trichoscopy shows whether there are signs of follicle miniaturization.',
      },
    ],
  },

  {
    slug: 'itchy-scalp',
    pl: 'swedzaca-skora-glowy',
    published: true,
    bg: '/assets/images/problems/swedzaca-skora-glowy-bg.webp',
    cover: '/assets/images/problems/swedzaca-skora-glowy.webp',
    name: 'Itchy scalp',
    title: 'Itchy Scalp – Causes and Help | Trichologist Kraków',
    description:
      'Itchy scalp: the most common causes of itching and burning, and how a trichologist helps find the cause. Consultation at Hair & Hair in Kraków.',
    heading: 'Itchy scalp – causes and diagnosis',
    lead: 'Itching, burning or an uncomfortable tight feeling on your scalp? Itching is a common complaint and can be the first sign of a scalp problem – even when there is no visible redness or flaking.',
    sections: [
      {
        h: 'What can cause an itchy scalp?',
        html: `<p>There are many possible causes. Itching can go along with:</p>
<ul>
  <li><a href="/en/problems/seborrheic-dermatitis/">seborrheic dermatitis</a> and psoriasis,</li>
  <li><a href="/en/problems/dandruff/">dandruff</a> and excessive flaking,</li>
  <li>irritation or an allergic reaction to hair products,</li>
  <li>a dry scalp,</li>
  <li>some types of hair loss, including conditions that involve inflammation around the hair follicles.</li>
</ul>
<p>That’s why <b>itching isn’t just a hair care issue</b> – it can be a symptom that needs a closer look.</p>`,
      },
      {
        h: 'How can I help you at HAIR&HAIR?',
        html: `<p>During a <a href="/en/consultations/">trichological consultation</a> I take a detailed history, examine your scalp and perform trichoscopy. This lets me see the skin and hair follicles up close and judge whether you need further assessment by a dermatologist.</p>
<p>Based on what I see and your history, I help you choose the right care and explain the next steps.</p>
<p><b>You don’t have to learn to live with an itchy scalp.</b> Finding the cause works better than just soothing the symptoms.</p>
<p><a href="/en/booking/">Book a trichological consultation at HAIR&amp;HAIR in Kraków →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Can an itchy scalp cause hair loss?',
        a: 'Itching on its own doesn’t, but scalp inflammation and frequent scratching can increase shedding – another reason to find and deal with the cause.',
      },
      {
        q: 'Does washing more often help with itching?',
        a: 'It depends on the cause. If your scalp is oily, regular washing helps; if it is dry and irritated, a gentle shampoo and lukewarm water matter more.',
      },
      {
        q: 'Is itching after hair coloring an allergy?',
        a: 'It may be irritation or a contact allergy to an ingredient in the dye. If you notice swelling, weeping or strong burning, see a doctor before you color your hair again.',
      },
    ],
  },

  {
    slug: 'scalp-pain',
    pl: 'bol-skory-glowy',
    published: true,
    bg: '/assets/images/problems/bol-skory-glowy-bg.webp',
    cover: '/assets/images/problems/bol-skory-glowy.webp',
    name: 'Scalp pain',
    heading: 'Scalp pain – what is trichodynia?',
    title: 'Scalp Pain (Trichodynia) – Trichologist Kraków | Hair & Hair',
    description:
      'Pain, burning or tenderness of the scalp with no visible changes? What trichodynia is, what it can occur with and what diagnosis looks like. Trichologist in Kraków.',
    lead: 'Does your scalp hurt even though nothing looks wrong? Tightness, burning, stinging or tenderness to the touch may be a symptom called trichodynia.',
    sections: [
      {
        html: `<p>It may come on when you comb, touch your scalp or move your hair, and sometimes for no obvious reason. Some people describe it as pain at the hair roots or say their scalp feels “sore”.</p>
<p>The causes of trichodynia are not fully understood. It can occur alongside excessive hair loss, <a href="/en/problems/stress-hair-loss/">stress</a> or altered skin sensitivity. Keep in mind, though, that <b>scalp pain can also have other causes and may need further investigation</b>.</p>`,
      },
      {
        h: 'How can I help you at HAIR&HAIR?',
        html: `<p>During a <a href="/en/consultations/">consultation</a> I take a detailed history, examine your scalp and hair and perform trichoscopy. I look at what kind of discomfort you feel and check for any other worrying symptoms.</p>
<p>I help you work out whether you need further assessment by a dermatologist or another doctor, and suggest the next steps.</p>
<p><b>Scalp pain is not something to ignore.</b> If your scalp feels tender, burns or feels tight, find out what may be behind it.</p>
<p><a href="/en/booking/">Book a trichological consultation at HAIR&amp;HAIR in Kraków →</a></p>`,
      },
    ],
    faq: [], // no FAQ – as in the Polish version (waiting for the trichologist to approve questions)
  },

  {
    slug: 'hair-loss-thyroid-pcos',
    pl: 'wypadanie-wlosow-tarczyca-pcos',
    published: true,
    bg: '/assets/images/problems/wypadanie-wlosow-tarczyca-pcos-bg.webp',
    cover: '/assets/images/problems/wypadanie-wlosow-tarczyca-pcos.webp',
    name: 'Hair loss, the thyroid and PCOS',
    title: 'Hair Loss, Thyroid and PCOS – Trichologist Kraków | Hair & Hair',
    description:
      'How thyroid disorders and PCOS affect hair, and how a trichologist assesses hair loss. Hair & Hair clinic in Kraków.',
    lead: 'Excessive hair loss can be linked to hormonal and metabolic disorders. Thyroid disease and polycystic ovary syndrome (PCOS) are two of the causes worth checking.',
    sections: [
      {
        h: 'How does the thyroid affect hair?',
        html: `<p>Both an underactive and an overactive thyroid can disrupt the hair growth cycle. This often shows as <b>increased shedding all over the scalp</b>, with hair in poorer condition and a changed texture. In autoimmune thyroid disease, such as Hashimoto’s, other conditions that often go with it and can affect the hair should also be considered.</p>`,
      },
      {
        h: 'Hair loss and PCOS',
        html: `<p>Polycystic ovary syndrome can be linked to higher androgen levels or to hair follicles that are more sensitive to them. In some women this leads to <b>gradual hair thinning</b>, especially on the top of the head and towards the front. It can look like androgenetic alopecia.</p>`,
      },
      {
        h: 'How can I help you at HAIR&HAIR?',
        html: `<p>During a <a href="/en/consultations/">trichological consultation</a> I take a detailed history, examine your scalp and hair and perform trichoscopy. I also review any blood test results you have and look for anything that may be disrupting the hair growth cycle.</p>
<p>Based on that, I help you work out what needs further testing, choose the right care and plan the next steps. If I suspect a hormonal or thyroid problem, I’ll recommend which doctor to see.</p>
<p><b>Hair loss isn’t always just a scalp problem.</b> It’s worth looking at the bigger picture and finding the cause, rather than treating the symptoms alone.</p>
<p><a href="/en/booking/">Book a trichological consultation at HAIR&amp;HAIR in Kraków →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Will my hair grow back once my thyroid is under control?',
        a: 'Usually yes, but it takes time – improvement typically shows a few months after your levels are back in range. If the shedding doesn’t stop, check whether another cause is also involved.',
      },
      {
        q: 'Does PCOS always cause hair loss?',
        a: 'No. Only some women with PCOS experience hair thinning, and how severe it is varies a lot.',
      },
      {
        q: 'Can a trichologist order hormone tests?',
        a: 'A trichologist can suggest which tests to discuss with your doctor, but hormone testing and treatment are a doctor’s decision.',
      },
    ],
  },

  {
    slug: 'stress-hair-loss',
    pl: 'wypadanie-wlosow-ze-stresu',
    published: true,
    bg: '/assets/images/problems/wypadanie-wlosow-ze-stresu-bg.webp',
    cover: '/assets/images/problems/wypadanie-wlosow-ze-stresu.webp',
    name: 'Hair loss from stress',
    title: 'Hair Loss from Stress – Trichologist Kraków | Hair & Hair',
    description:
      'Hair loss and stress: how chronic stress affects the hair growth cycle and why shedding shows up a few months later. Trichologist in Kraków.',
    heading: 'Hair loss and stress – how chronic stress affects your hair',
    lead: 'For many of us, stress is simply part of everyday life. We rarely stop to think how long-term tension affects the body – including our hair.',
    sections: [
      {
        html: `<p>Severe or chronic stress can disrupt the hair growth cycle. Under stress, the body switches on its stress response, which involves the adrenal glands and the release of cortisol. When this system stays active for a long time, it affects many processes in the body and, in some people, contributes to increased hair loss.</p>
<p>One possible result is <b>telogen effluvium</b>: many hairs enter the resting phase too early and then fall out. The shedding often starts only <b>about 2–3 months after the stressful event</b>, which is why people don’t always link the two.</p>`,
      },
      {
        h: 'How can I help you at HAIR&HAIR?',
        html: `<p>During a <a href="/en/consultations/">consultation</a> I take a detailed history, examine your scalp and hair and perform trichoscopy. I look at the pattern and severity of the shedding, and at anything that may have disrupted the hair growth cycle.</p>
<p>I help assess whether it looks like telogen effluvium and whether further tests are needed. Together we look for the cause, rather than focusing on the shedding alone.</p>
<p><b>Not all hair loss is caused by stress, but chronic tension shouldn’t be taken lightly.</b></p>
<p><a href="/en/booking/">Book a trichological consultation at HAIR&amp;HAIR in Kraków →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Will my hair grow back after stress-related hair loss?',
        a: 'In most cases, yes. Once the trigger is gone, the hair starts to grow back, and density usually returns to normal within several months to a year or more.',
      },
      {
        q: 'How long after stress does hair fall out?',
        a: 'Usually about 2–3 months after a stressful event, an illness or giving birth.',
      },
      {
        q: 'Can I speed up regrowth?',
        a: 'The right care, correcting any deficiencies and trichological treatments all support regrowth – but hair still grows only about 1 cm (0.4 in) a month, so it takes patience.',
      },
    ],
  },

  {
    slug: 'oily-scalp',
    pl: 'przetluszczajaca-sie-skora-glowy',
    published: true,
    bg: '/assets/images/problems/przetluszczajaca-sie-skora-glowy-bg.webp',
    cover: '/assets/images/problems/przetluszczajaca-sie-skora-glowy.webp',
    name: 'Oily scalp',
    title: 'Oily Scalp – Trichologist Kraków | Hair & Hair',
    description:
      'Hair looks greasy just hours after washing? What causes an oily scalp and how to choose the right care. Trichologist in Kraków.',
    heading: 'Oily scalp – causes and care',
    lead: 'Does your hair look greasy just a few hours after washing? An oily scalp is a common problem and can be caused by overactive sebaceous glands.',
    sections: [
      {
        html: `<p>Sebum plays an important protective role – it helps the skin hold on to moisture. Problems start when there is too much of it, or when its production changes for various reasons.</p>
<p>How oily your scalp gets can depend on genetics, hormones, stress and some scalp conditions. Excess sebum can also contribute to problems such as <a href="/en/problems/seborrheic-dermatitis/">seborrheic dermatitis</a>.</p>`,
      },
      {
        h: 'How can I help you at HAIR&HAIR?',
        html: `<p>During a <a href="/en/consultations/">consultation</a> I examine your scalp, perform trichoscopy and go through your current hair care routine. I help pinpoint possible causes of the excess oil and choose the right products and how often to wash.</p>
<p>If I see signs of a problem that needs a dermatologist’s assessment, I’ll recommend seeing a doctor.</p>
<p><b>Washing your hair often is not a mistake.</b> What matters is care that suits your scalp – not trying to force it to produce less sebum.</p>
<p><a href="/en/booking/">Book a trichological consultation at HAIR&amp;HAIR in Kraków →</a></p>`,
      },
    ],
    faq: [
      {
        q: 'Is dry shampoo bad for the scalp?',
        a: 'Not if you use it occasionally. Used every day instead of washing, though, it can clog the follicular openings and irritate the scalp.',
      },
      {
        q: 'Does diet affect an oily scalp?',
        a: 'The effect of diet varies from person to person and is less well studied than the effect of hormones or hair care. A balanced diet won’t hurt, but diet is rarely the only cause.',
      },
      {
        q: 'Does an oily scalp cause hair loss?',
        a: 'Oiliness on its own doesn’t, but the scalp inflammation that can come with it may increase shedding. Trichoscopy helps check for it.',
      },
    ],
  },

];

const visible = items.filter((p) => p.published || DEV);

export default {
  items: visible,
  // Polish slug → English slug, only for pages that are built (used for hreflang and the language switcher)
  byPl: Object.fromEntries(visible.map((p) => [p.pl, p.slug])),
  all: items, // with drafts – for tests only (test/en-content.test.js); templates use items
};
