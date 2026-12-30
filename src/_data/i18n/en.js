export default {
  locale: 'en',
  langName: 'English',

  // Meta
  siteTitle: 'Hair & Hair - Trichologist Krakow | Trichology Clinic',
  siteDescription:
    'Trichology clinic Hair & Hair in Krakow, Poland. Consultations with trichoscopy, trichological treatments, scalp and hair care for hair loss, dandruff and scalp irritation.',
  // Under Construction Banner
  underConstruction: {
    title: '🚧 Under Construction',
    message: 'We are working on a new version of the website. More content coming soon!',
  },
  // Navigation
  promoBar: 'Valentine’s Day gift vouchers – PDF by email in minutes',

  // Adresy stron, których szablony są wspólne dla PL i EN (problemy, artykuły)
  paths: { home: '/en/', problems: '/en/problems/', articles: '/en/articles/' },

  nav: {
    home: 'About me',
    trichology: 'Trichology',
    consultations: 'Consultations',
    treatments: 'Treatments',
    online: 'Online Consultations',
    headSpa: 'Head SPA',
    training: 'Training',
    contact: 'Contact',
    booking: 'Booking',
    shop: 'Shop',
    materials: 'Materials',
    vouchers: 'Gift vouchers',
    trainings: 'Training',
    problems: 'Scalp & hair problems',
    pricing: 'Pricing',
  },

  // Header
  header: {
    bookNow: 'Book Now',
  },

  // Problem pages (src/_data/problemsEn.js)
  problems: {
    title: 'Scalp and Hair Problems – Trichologist Kraków | Hair & Hair',
    description:
      'Hair loss, dandruff, seborrheic dermatitis – causes, symptoms and how a trichologist can help. Hair & Hair trichology clinic in Kraków.',
    h1: 'Scalp & hair problems',
    tagline: 'What clients come to me with',
    heading: 'Do you recognize your problem?',
    intro: 'I describe the most common problems my clients come to me with. If you notice similar symptoms – book a consultation and together we will find the cause.',
    more: 'Read more',
    faq: 'Frequently asked questions',
    related: 'Other problems',
    disclaimer: 'This content is for information only and does not replace medical advice.',
    breadcrumb: {
      home: 'Home',
      current: 'Scalp & hair problems',
    },
  },

  // "What science says" articles (src/_data/articlesEn.js)
  articles: {
    title: 'What Science Says – Articles on Hair and Scalp | Hair & Hair',
    description:
      'Scientific research on hair and scalp translated into plain language and practical advice. Written by trichologist Natalia Kuklińska from Kraków.',
    h1: 'What science says',
    tagline: 'Knowledge, not promises',
    heading: 'Hair research in plain language',
    intro: 'I read scientific publications and turn them into practical advice. No myths, no marketing promises.',
    more: 'Read the article',
    author: 'Author',
    authorRole: 'trichologist, founder of the Hair & Hair clinic',
    sources: 'Sources',
    breadcrumb: 'What science says',
    related: 'Read also',
    all: 'All articles',
  },

  // Footer
  footer: {
    address: 'Address',
    contact: 'Contact',
    links: 'Links',
    pricing: 'Pricing',
    faq: 'FAQ',
    privacy: 'Privacy Policy',
    terms: 'Terms',
    cookieSettings: 'Cookie settings',
    copyright: '© Copyright',
  },

  // Cookie Banner
  cookieBanner: {
    title: 'We use cookies',
    text: 'We use cookies to improve the website, measure traffic and check how well our Google ads work. We do not use them to personalize ads. You can accept them or keep only essential ones.',
    accept: 'Accept',
    reject: 'Reject',
    privacy: 'Privacy Policy',
  },

  // Contact Page
  contact: {
    title: 'Contact – Trichologist Kraków | Hair & Hair',
    h1: 'Contact',
    subtitle: 'Schedule Your Consultation',
    description:
      'Contact the Hair & Hair trichology clinic in Krakow. Address, phone, email and contact form. Book a consultation, treatment or Head SPA.',
    imageAlt: 'Hair & Hair clinic in Krakow',
    breadcrumb: {
      home: 'Home',
      current: 'Contact',
    },
    reachout: {
      tagline: 'Let’s Talk',
      title: 'Choose the easiest way to reach us',
     description:
        'I am happy to answer questions about consultations, treatments, and available dates. Write an email, call, or reach out via social media.',
      point1: 'Email or phone contact - whichever you prefer.',
      point2: 'I am active on Facebook and Instagram.',
      point3: 'I respond as quickly and clearly as possible.',
      cta: 'Book Now',
    },
    locations: {
      tagline: 'Locations',
      title: 'My Trichology Clinic',
    },
    form: {
      tagline: 'Contact us',
      title: 'Send a Message',
      description: 'Interested in our spa services? We want your spa experience to be a memorable one.',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone',
      subject: 'Subject',
      message: 'Write a Message',
      submit: 'Send a message',
    },
  },

  // Booking Page
  booking: {
    title: 'Book a Trichologist in Kraków | Hair & Hair',
    h1: 'Book a visit',
    subtitle: 'Schedule Your Trichology Consultation',
    description:
      'Book a trichology appointment in Krakow. Choose a consultation, treatment or Head SPA and reserve your time online.',
    breadcrumb: {
      home: 'Home',
      current: 'Booking',
    },
  },

  // Training Page
  training: {
    title: 'Training – Hair & Hair Trichology Clinic',
    subtitle: 'Schedule Your Trichology Training',
    description:
      'Book a trichology training in Krakow.',
    breadcrumb: {
      home: 'Home',
      current: 'Training',
    },
  },

  // FAQ Page
  faqPage: {
    title: 'FAQ – Trichologist Kraków | Hair & Hair',
    h1: 'Frequently asked questions',
    subtitle: 'Frequently asked questions',
    heading: 'FAQ – your questions answered',
    description: 'Here are answers to the most common questions about consultations and trichological treatments.',
    breadcrumb: {
      home: 'Home',
      current: 'FAQ',
    },
    // Questions from Search Console (NFZ, "is a trichologist a doctor", prices). {c0}/{c1}/{c2} – prices from services.js (filled in by faq.njk).
    general: {
      q1: 'Is a trichologist a doctor?',
      a1: 'No. A trichologist specializes in scalp and hair health but is not a medical doctor – I don’t make medical diagnoses or prescribe medication. I graduated from Jagiellonian University Medical College in Kraków, where I defended a diploma thesis in trichology. During a consultation I assess your scalp and hair, look for possible causes of the problem and choose the right care and treatments. When medication or further medical tests are needed, I recommend seeing a dermatologist or another doctor – I work together with a dermatologist.',
      q2: 'Is a trichology consultation covered by the NFZ (Polish public health insurance)?',
      a2: 'No. Trichology consultations and treatments are not covered by the NFZ – HAIR & HAIR is a private clinic. Under the NFZ you can see a dermatologist (you need a referral from your GP). A trichology consultation complements dermatological treatment well by helping you choose the right care and supporting treatments.',
      q3: 'How much does a trichology consultation with trichoscopy cost?',
      a3: 'A trichology consultation with trichoscopy takes about 60 minutes and costs {c0}. A follow-up consultation costs {c1}, and an online consultation {c2}. Current prices for all services are in the <a href="/en/pricing/">price list</a>.',
    },
    sections: {
      general: 'Trichologist and your visit',
      treatments: 'Trichological treatments',
      consultations: 'Trichological consultations',
      consultationsOnline: 'Online consultations',
      headSpa: 'Head SPA',
    },
  },

   // Treatments Page
  treatments: {
    title: 'Trichological Treatments Kraków | Hair & Hair',
    h1: 'Trichological treatments',
    subtitle: 'Schedule Your Trichology Consultation',
    description:
      'Trichological treatments in Krakow: cleansing, therapy and prevention for the scalp. See indications, effects and book your treatment.',
    breadcrumb: {
      home: 'Home',
      current: 'Treatments',
    },
    imageAlt: 'Trichological treatment at Hair & Hair clinic',
    data: {
      title: 'Trichological treatment – healthy scalp and strong hair',
      subtitle: 'Trichological',
      description: "Trichological treatments are <b>individually tailored therapies</b> aimed at improving scalp condition and supporting proper hair growth. Depending on the current needs of the scalp and hair, a treatment may be <b>cleansing, therapeutic, or preventive.</b><br><br>Treatments are suitable for people with scalp problems as well as hair loss, weakened and thinning hair. They are also a great choice for anyone who wants to take conscious care of their scalp and hair.<br><br>Because trichological problems vary so much, <b>the type of treatment and the products used are matched to each client's individual needs.</b>",
      sections: {
        recommended: {
          title: 'Trichological treatments are recommended for:',
          list: {
            point1: 'hair loss and alopecia',
            point2: 'weakened or slowed hair growth',
            point3: 'excessive scalp oiliness',
            point4: 'dry and oily dandruff',
            point5: 'itching, burning, and inflammation',
            point6: 'disrupted scalp microbiome',
            point7: 'dryness and a weakened hydrolipid barrier',
            point8: 'scalp psoriasis (supportive therapy)',
            point9: 'seborrheic dermatitis of the scalp',
            point10: 'prevention and improvement of scalp condition and hair follicles',
          },
        },
        effects: {
          title: 'Effects of treatments:',
          list: {
            point1: 'thorough cleansing of the scalp',
            point2: 'improved microcirculation and skin oxygenation',
            point3: 'better nourishment of hair follicles',
            point4: 'regulation of sebaceous gland activity',
            point5: 'soothing irritation and inflammation',
            point6: 'improved scalp comfort',
            point7: 'creating optimal conditions for healthy hair growth',
            point8: 'stronger hair',
            point9: 'thicker hair',
          },
        },
        keyInfo: {
          title: 'Key information:',
          list: {
            point1: 'suitable at any time of the year',
            point2: 'no recovery time required',
            point3: 'individual contraindications are always excluded',
          },
        },
      },
    },
    beforeAfter: {
      title: 'Before and After',
      subtitle: 'See the results of my treatments',
      beforeAlt: 'Scalp before treatment',
      afterAlt: 'Scalp after treatment',
    },
    faq: {
      q1: 'Is a trichological/oxygen infusion treatment painful?',
      a1: 'No, the treatments are non-invasive and painless.',
      q2: 'Do I need a consultation before a treatment?',
      a2: 'Not always. Treatments can be performed without a prior consultation, but for complex issues I recommend a consultation.',
      q3: 'How many treatments are needed?',
      a3: 'The number of treatments depends on the issue and is selected individually. I usually recommend 4–6 treatments spaced 2–4 weeks apart, followed by home care and optional maintenance treatments every few months.',
      q4: 'Does microneedling mesotherapy require a prior consultation?',
      a4: 'Yes. Before microneedling mesotherapy I always rule out individual contraindications.',
    },
    faqCta: {
      subtitle: 'Have questions?',
      title: 'See the treatment FAQ',
      text: 'Find answers to the most common questions about trichological treatments.',
      link: 'Go to FAQ',
    },
  },

  // Consultations Page
  consultations: {
    title: 'Trichological Consultation Kraków – Trichoscopy | Hair & Hair',
    h1: 'Trichological consultation',
    subtitle: 'Schedule Your Trichology Consultation',
    description:
      'Trichological consultation with trichoscopy in Krakow. Detailed scalp and hair diagnosis and an individual therapy plan.',
    breadcrumb: {
      home: 'Home',
      current: 'Consultations',
    },
    imageAlt: 'Trichology consultation at Hair & Hair clinic',
    data: {
      title: 'First step to a healthy scalp and hair',
      subtitle: 'Trichological Consultation',
      description: "A trichological consultation is a 60-minute, calm meeting during which I attentively examine the scalp and hair. A key element of the visit is a <b>conversation and detailed interview</b> that allows me to understand your needs and possible causes of problems.<br><br> During the consultation, I perform a <b>trichoscopic examination</b> – a specialized assessment of the scalp and hair. Trichoscopy, combined with the interview, forms the basis of trichological diagnostics and allows planning further actions.<br><br>Trichoscopy allows:",
      list: {
        point1: 'to assess the condition and type of scalp',
        point2: 'to check the condition of hair follicles and hair',
        point3: 'to notice changes not visible to the naked eye',
        point4: 'to help find the cause of the problem, not just its symptoms',
      },
      descriptionCd: "Each client receives an <b>individual Trichoplan</b> after the visit – clear, tailored recommendations for the beginning, including home care, supplement recommendations, and next steps in working towards a healthy scalp and hair, such as treatment and dietary recommendations. <br><br> See you at the consultation!",
    },
    faq: {
      q1: 'How long does a trichology consultation take?',
      a1: 'The consultation takes about 60 minutes.',
      q2: 'What is trichoscopy?',
      a2: 'It is a specialized examination of the scalp and hair under magnification that supports diagnosis.',
      q3: 'What do I receive after the consultation?',
      a3: 'You will receive a Trichoplan — individual care recommendations, supplement guidance, and treatment recommendations.',
      q4: 'How should I prepare for the consultation?',
      a4: 'Before the visit, prepare information about your current care routine, any health issues, and supplements or medications you take. For 24 hours before the consultation, avoid washing your hair, styling products, scalp peeling, and hairdresser treatments so the scalp can be assessed in its natural state.',
      q5: 'Can I dye my hair before the visit?',
      a5: 'I recommend avoiding hair coloring for 2 weeks before the consultation so the scalp is in its natural state. If you dye your hair regularly, let me know when booking and I will adjust the preparation guidance.',
    },
    faqCta: {
      subtitle: 'Have questions?',
      title: 'See the consultation FAQ',
      text: 'Check answers to the most common questions about trichology consultations.',
      link: 'Go to FAQ',
    },
  },

  // Consultations Page
  consultationsOnline: {
    title: 'Online Trichological Consultation | Hair & Hair',
    h1: 'Online trichological consultation',
    subtitle: 'Schedule Your Online Trichology Consultation',
    description:
      'Online trichology consultation: interview, symptom analysis and home-care plan without travel. Support for clients in Poland and abroad.',
    breadcrumb: {
      home: 'Home',
      current: 'Online Consultations',
    },
    imageAlt: 'Online trichology consultation',
    data: {
      title: 'Professional help – regardless of location',
      subtitle: 'ONLINE TRICHOLOGICAL CONSULTATION',
      description: "The online trichological consultation was created in response to real market needs and clients who do not always have the opportunity for a personal visit to the clinic.<br><br> Scalp and hair problems affect people regardless of their place of residence. Thanks to the online formula, we are <b>not limited to one location</b>, offering professional trichological support also to those who live far away, stay abroad, or appreciate the convenience of consultations from home. <br><br> During the online consultation, a detailed trichological interview is conducted, an analysis of reported symptoms and photographic documentation. This allows for a thorough examination of the problem and planning further actions.<br><br> The online consultation enables:",
      list: {
        point1: 'discussion of scalp and hair problems without the need to travel',
        point2: 'analysis of symptoms',
        point3: 'assessment of current care and used cosmetics',
        point4: 'selection of individual home care and trichological preparations',
        point5: 'establishment of a therapy plan and next steps',
      },
      descriptionCd: "Although the online consultation does not replace the trichoscopic examination, in many cases it constitutes an effective <b>first stage of trichological work</b> — especially for care-related problems or as a continuation of therapy.<br><br> Before every online consultation, the client receives an e-mail with documentation to complete before the appointment, so that we can make the most of our time together.<br><br> Each client receives an individual recommendation plan after the consultation, tailored to the needs of the scalp, lifestyle, and care possibilities.<br><br> Online consultations combine a modern form of contact with reliable trichological knowledge — available without geographical barriers, in a comfortable and safe format.",
    },
    faq: {
      q1: 'Does an online consultation replace an in-clinic visit?',
      a1: 'No, but it can be a sufficient first step in working on the problem.',
      q2: 'How should I prepare for an online consultation?',
      a2: 'Fill out the form you receive and take photos according to the provided instructions.',
      q3: 'Will I receive a care plan?',
      a3: 'Yes, you will receive individualized recommendations after the consultation.',
    },
    faqCta: {
      subtitle: 'Have questions?',
      title: 'See the online consultation FAQ',
      text: 'Answers to the most common questions about online consultations.',
      link: 'Go to FAQ',
    },
  },

  // Head Spa Page
  headSpa: {
    title: 'Head SPA Kraków – Trichological Ritual | Hair & Hair',
    h1: 'Head SPA',
    subtitle: 'Schedule Your Trichology Consultation',
    description:
      'Head SPA in Krakow: a relaxing ritual and scalp therapy based on trichology. For a healthy scalp and stronger hair.',
    breadcrumb: {
      home: 'Home',
      current: 'Head SPA',
    },
    imageAlt: 'Head SPA treatment at Hair & Hair clinic',
    data: {
      title: 'Head Spa Krakow – a scalp and hair care ritual',
      subtitle: 'Trichological',
      description: "<b>Head Spa at HAIR&HAIR</b> is more than a relaxing head massage. It is <b>my own signature care ritual</b>, combining soothing spa techniques with trichological knowledge and an individual approach to the needs of the scalp and hair.<br><br>I begin every treatment by getting to know the needs of the scalp and assessing its current condition. On that basis I choose the right products, manual techniques and stages of the ritual. This way Head Spa is not a random set of steps, but <b>a consciously planned care experience</b>.",
      listTitle: 'What does the Head Spa ritual include?',
      listIntro: 'Depending on the chosen option, the treatment may include:',
      list: {
        point1: 'thorough cleansing of the scalp from excess sebum and impurities,',
        point2: 'individually selected care products,',
        point3: 'manual techniques and scalp massage,',
        point4: 'hair care tailored to its needs,',
        point5: 'relaxing stages using Head Spa devices and accessories.',
      },
      whyTitle: 'Why Head Spa at HAIR&HAIR?',
      why: "In my work I combine trichological experience with a love of care rituals. I don't see the scalp merely as the place where hair grows – it deserves the same conscious, well-chosen care as the skin of the face.<br><br>That is why I tailor every ritual individually, taking into account the needs of the scalp, the condition of the hair and the expectations of the person having the treatment.<br><br><b>Head Spa is time for your scalp, your hair and you.</b> A blend of mindful care, relaxation and a moment to slow down.",
    },
    faq: {
      q1: 'How is Head SPA different from a classic massage?',
      a1: 'It is a ritual that combines relaxation with scalp and hair therapy using individually selected trichological products.',
      q2: 'Who is Head SPA for?',
      a2: 'Primarily for people who want to combine deep relaxation with improving scalp and hair condition.',
      q3: 'Can I do Head SPA if I have scalp problems?',
      a3: 'Yes. Before each Head SPA treatment, the trichologist assesses the scalp and selects the right products and techniques.',
    },
    faqCta: {
      subtitle: 'Have questions?',
      title: 'See the Head SPA FAQ',
      text: 'The most common questions about the Head SPA ritual.',
      link: 'Go to FAQ',
    },
  },

  // Pricing Page
  guides: {
    title: 'PDF materials – trichologist guides | Hair & Hair',
    description: 'Downloadable trichology guides: hair and scalp care at home. Pay by card or BLIK and get the file right after purchase.',
    breadcrumb: {
      home: 'Home',
      current: 'Materials',
    },
    tagline: 'PDF materials',
    heading: 'Trichologist know-how to download',
    intro: 'Buy online, pay by card or BLIK and download the PDF right away.',
    buy: 'Buy',
    soon: 'Coming soon',
    empty: 'Guides will be available here soon.',
    priceSuffix: 'PLN',
    more: "See what's inside",
    contents: "What's inside",
  },

  // Shop (src/_data/shop.js)
  shop: {
    title: 'Shop – gift vouchers and training | Hair & Hair',
    description: 'Hair & Hair trichology clinic shop: gift vouchers for consultations, treatments and Head Spa, and trichology training.',
    h1: 'Shop',
    tagline: 'Hair & Hair shop',
    heading: 'What you can buy',
    enter: 'Go',
    tiles: {
      materials: 'PDF guides with a trichologist\'s know-how – pay online and download the file right away.',
      vouchers: 'A gift for someone close: a voucher for a consultation, treatment, Head SPA or any amount.',
      trainings: 'Trichology training for cosmetologists, hairdressers and anyone who wants to grow in the field.',
    },
    vouchers: {
      title: 'Gift voucher & gift card – Head SPA, trichologist Kraków | Hair & Hair',
      description: 'Gift voucher (gift card) for Head SPA with a scalp massage, a treatment or a trichology consultation in Kraków. PDF with your message by email in minutes.',
      promoNote: 'For Valentine’s Day: the PDF voucher with your message arrives by email within minutes – even on 14 February. For a paper voucher by parcel locker, order by 8 February.',
      howTitle: 'How to buy a voucher?',
      step1: 'Put your voucher together in the builder below: choose services or any amount, add the recipient and a message, pick the format (PDF, collect at the clinic or parcel locker).',
      step2: 'Click “Order and pay” – pay securely by BLIK, card, Apple Pay or Google Pay.',
      step3: 'Once the payment is received, you automatically get an email with the unique voucher number and a link to download the PDF – ready to print or forward.',
      step2Email: 'Click “Order voucher” – an email with your order will open. Send it and we will reply with bank transfer details.',
      step3Email: 'Once the payment is received, we send the voucher with its unique number: a PDF by email, for pickup at the clinic or by InPost Paczkomat.',
      step4: 'The recipient books a visit via Booksy or by phone, giving the voucher number.',
      info: 'The voucher is valid for {months} from the date of issue and can be used at the Hair & Hair clinic in Kraków.',
      builder: {
        tagline: 'Voucher builder',
        title: 'Create your voucher',
        modeItems: 'For services',
        modeAmount: 'For an amount',
        amount: 'Other amount (min. {min} PLN)',
        to: 'For (optional)',
        toHint: 'e.g. Anna',
        from: 'From (optional)',
        message: 'Message (optional)',
        zoom: 'Enlarge',
        zoomClose: 'Close preview',
        previewNote: 'Preview – you will receive the valid, numbered voucher once the order is paid.',
        total: 'Total',
        errorEmpty: 'Choose at least one service.',
        errorAmount: 'The minimum voucher amount is {min} PLN.',
        order: 'Order and pay',
        orderEmail: 'Order voucher',
        redirecting: 'Redirecting to payment…',
        errorPay: 'Could not start the payment. Please try again in a moment or contact us.',
        step1: 'Voucher type',
        modeItemsHint: 'Choose specific services from the price list',
        modeAmountHint: 'The recipient chooses the services',
        step2Items: 'Choose services',
        step2Amount: 'Choose an amount',
        step3: 'Personalise',
        add: 'Add',
        added: 'Added',
        remove: 'Remove',
        fromHint: 'e.g. Kate',
        messageHint: 'e.g. Happy birthday! Take care of yourself.',
        yourVoucher: 'Your voucher',
        seeVoucher: 'Preview and order',
        step4: 'Voucher format',
        deliveryPdf: 'PDF by email',
        deliveryPdfHint: 'A voucher to print or forward',
        deliveryPaper: 'PDF + collect at the clinic',
        deliveryPaperHint: 'Printed voucher in gift packaging to collect at ul. Ruczaj 17A · free',
        deliveryLocker: 'PDF + InPost Paczkomat',
        deliveryLockerPromo: 'We can’t guarantee delivery before Valentine’s Day.',
        deliveryLockerHint: 'Printed voucher in gift packaging (free), shipped within 2 business days · +{price} zł',
        pickupNote: 'After placing the order, please contact the clinic to arrange when to collect the voucher:',
        pickupNoteOr: ' or',
        locker: 'Parcel locker',
        lockerHint: 'Postal code (e.g. 30-409) or locker code',
        lockerSearch: 'Search',
        lockerNone: 'No parcel locker found – check the postal code or locker code.',
        lockerFail: 'Could not reach InPost – please try again in a moment.',
        recipientIntro: 'Parcel recipient details – required by InPost. The parcel can be collected by the buyer or straight away by the person receiving the gift.',
        recipientName: 'Recipient’s full name',
        recipientNameHint: 'e.g. Anna Kowalska',
        recipientEmail: 'Recipient’s e-mail',
        recipientEmailHint: 'e.g. anna@example.com',
        phone: 'Recipient’s phone number',
        phoneHint: 'e.g. 600 100 200',
        phoneHelp: 'InPost will send the pickup code to this number and e-mail.',
        errorLocker: 'Choose the parcel locker we should send the voucher to.',
        errorRecipientName: 'Enter the parcel recipient’s first and last name.',
        errorRecipientEmail: 'Enter a valid e-mail address for the parcel recipient.',
        errorPhone: 'Enter a Polish mobile number (9 digits) – InPost will send the pickup code to it.',
      },
    },
  },

  vouchersVoucher: {
    title: 'Your voucher',
    lead: 'Download the PDF voucher – print it or forward it.',
    loading: 'Loading the voucher…',
    download: 'Download PDF',
    generating: 'Preparing the PDF…',
    note: 'When booking and at the visit, just give the voucher number – we check it in our register.',
    notFound: 'Voucher not found. Check that the link from the email is complete or contact us:',
    fail: 'Could not load the voucher – please try again in a moment.',
    pdfFail: 'Could not prepare the PDF – please try again or use another browser.',
    used: 'This voucher has already been used.',
    expired: 'This voucher has expired.',
  },

  vouchersThanks: {
    title: 'Thank you for your order!',
    heading: 'Payment received',
    lead: 'Within a few minutes we will email the voucher number and a link to download the PDF to the address given at checkout.',
    paper: 'Chose a printed voucher? The same email explains how to collect it at the clinic or where it will be shipped.',
    help: 'No email? Check your spam folder or contact us:',
    back: 'Back to the home page',
  },

  guidesThanks: {
    title: 'Thank you for your purchase!',
    lead: 'Your guide:',
    download: 'Download PDF',
    save: 'Save the file on your device. You can open this link again at any time.',
    help: 'Trouble downloading? Email us:',
  },

  privacy: {
    title: 'Privacy and cookie policy | Hair & Hair',
    description: 'Privacy and cookie policy of the Hair & Hair clinic: who processes your data, why and for how long, your rights and the cookies used on the website.',
    breadcrumb: {
      home: 'Home',
      current: 'Privacy Policy',
    },
  },
  terms: {
    title: 'Shop Terms | Hair & Hair',
    description: 'Hair & Hair shop terms: buying PDF guides and gift vouchers, payments, voucher validity, withdrawal and complaints.',
    breadcrumb: {
      home: 'Home',
      current: 'Terms',
    },
  },

  pricing: {
    title: 'Pricing – Trichologist Kraków | Hair & Hair',
    h1: 'Pricing',
    subtitle: 'Schedule Your Trichology Consultation',
    description:
      'Price list for consultations, treatments and Head SPA at Hair & Hair. Check starter packages and current service rates.',
    breadcrumb: {
      home: 'Home',
      current: 'Pricing',
    },
    bookNow: 'Book Now',
    pricingConsultations: {
      title: 'Consultations',
      a: 'Trichological consultation + trichoscopy',
      b: 'Follow-up consultation',
      c: 'Online trichological consultation',
      d: 'Online follow-up consultation',
    },
    pricingTreatments: {
      title: 'Trichology Therapy',
      a: 'Trichological treatment - individual therapy',
      b: 'Oxygen infusion - individual therapy',
      c: 'Trichological treatment + Oxygen infusion',
      d: 'Microneedling mesotherapy',
    },
    headSPA: {
      title: 'Head SPA',
      a: 'Head Spa TRICHOLOGY TREATMENT',
      b: 'Head Spa PERFECT SKIN&HAIR',
      c: 'Head Spa BASIC',
      d: 'Head Spa MEN',
    },
    hairShaft: {
      title: 'Hair shaft care treatments',
      short: 'Hair care',
      a: 'Hair reconstruction BASIC',
      b: 'Hair reconstruction PREMIUM',
      c: 'Hair reconstruction + trichology treatment',
      d: 'Smoothing spa hair treatment',
    },
    startingPacks: {
      title: 'Packages',
      subtitle: 'Starter packages',
      description: 'Recommended for those starting trichological therapy',
      cta: 'Book Now',
      separately: 'Separately',
      save: 'you save',
      package1: {
        name: 'Consultation with trichoscopy + trichological treatment',
        option1: 'interview + trichoscopy',
        option2: 'scalp and hair condition analysis',
        option3: 'individually prepared TRICHOPLAN',
        option4: 'trichological treatment',
        option5: 'clear recommendations to start',
      },
      package2: {
        name: 'Consultation with trichoscopy + oxygen infusion',
        option1: 'interview + trichoscopy',
        option2: 'scalp and hair condition analysis',
        option3: 'individually prepared TRICHOPLAN',
        option4: 'oxygen infusion treatment',
        option5: 'clear recommendations to start',
      },
      package3: {
        name: 'Consultation with trichoscopy + combined treatment',
        option1: 'interview + trichoscopy',
        option2: 'scalp and hair condition analysis',
        option3: 'individually prepared TRICHOPLAN',
        option4: 'expanded trichological treatment',
        option5: 'clear recommendations to start',
      },
      package4: {
        name: 'Consultation with trichoscopy + Head Spa BASIC',
        option1: 'interview + trichoscopy',
        option2: 'scalp and hair condition analysis',
        option3: 'individually prepared TRICHOPLAN',
        option4: 'Head Spa BASIC ritual',
        option5: 'clear recommendations to start',
      },
    },
    variablePrice: 'price varies',
    voucher: {
      subtitle: 'Gift Voucher',
      title: 'Give Your Loved Ones a Unique Gift',
      description: 'Looking for a gift for someone close? Give a gift voucher for a Head SPA ritual with a scalp massage, a scalp treatment or a trichology consultation at the Hair & Hair clinic in Kraków. Choose services or any amount and add your own message. A gift for her or him – a moment to relax and care for the scalp and hair.',
      imageAlt: 'Hair & Hair gift voucher',
      cta: 'Order Voucher',
      email: {
        subject: 'Inquiry about Hair & Hair Gift Voucher',
        body: 'Hello,\n\nI would like to order a gift voucher for trichological services at the Hair & Hair clinic. Please provide information about available options, prices, and how to redeem the voucher.\n\nThank you in advance for your help.\n\nBest regards,\n[Your name]',
      },
    },
  },

  priceBox: {
    title: 'Price',
    fullPricing: 'See full pricing',
  },

  reviewsBar: {
    count: 'reviews',
  },

  // Quick booking block under the page header (src/_includes/quick-book.njk)
  quickBook: {
    booksy: 'Book on Booksy',
    call: 'Call',
    from: 'from',
  },

  // Home Page
  home: {
    title: 'Trichologist Krakow – scalp & hair diagnostics and care | Hair & Hair',
    description:
      'Trichology clinic in Krakow (Ruczaj). Consultations with trichoscopy, treatments for hair loss, dandruff and oily scalp, Head SPA. Book your visit.',
    h1: 'Trichologist in Krakow – Hair & Hair',
    slider: {
      promo: {
        subtitle: 'Valentine’s gift vouchers',
        title: 'For Valentine’s Day <br>give a moment of calm',
        button: 'Choose a voucher',
      },
      slide1: {
        subtitle: 'Welcome to Hair & Hair',
        title: 'Open the Door to Healthy <br> and Beautiful Hair',
        button: 'Consultation',
      },
      slide2: {
        subtitle: 'More than just care',
        title: 'Discover the Secret of Healthy <br> Scalp and Strong Hair',
        button: 'Treatments',
      },
      slide3: {
        subtitle: 'DISCOVER THE POWER OF HEAD SPA',
        title: 'Harmony for Your Scalp and Hair',
        button: 'Head SPA',
      },
    },
    intro: {
      tagline: 'Get to know me',
      title: 'Healthy scalp and hair. Calm, conscious approach to therapy.',
      imageAlt: 'Natalia Kuklińska - Trichologist, founder of Hair & Hair',
      text: 'My name is <b>Natalia Kuklińska</b>. I am an experienced trichologist who performs my work with passion. <br>I am a graduate of the <b>Collegium Medicum of the Jagiellonian University</b> in Krakow, where I defended my diploma thesis in trichology. <br><br>For {years} years I have been running my own trichological space <b>HAIR & HAIR</b>, where I solve hair and scalp problems. <br><br>At <b>HAIR & HAIR</b>, I focus on the causes of scalp and hair problems, combining precise diagnostics with tailored therapy and an individual approach.',
      points: {
        lecturer: 'Academic lecturer',
        headSpaEducator: 'Head Spa Trichology educator',
        collaboration: 'Cooperation with dermatologist and other specialists',
      },
      button: 'More',
    },
    counter: {
      experience: 'Years of experience',
    },
    process: {
      tagline: '3 steps',
      title: 'How does it work?',
      step1: {
        title: 'Thorough diagnosis of the problem',
        text: 'I conduct a detailed interview and trichoscopic examination to accurately assess the condition of the scalp and hair and select appropriate solutions.',
        imageAlt: 'Trichology diagnosis',
      },
      step2: {
        title: 'I create an individual trichological therapy plan',
        text: 'Personalized therapy tailored to your needs, lifestyle and real possibilities.',
        imageAlt: 'Individual trichological therapy plan',
      },
      step3: {
        title: 'I monitor effects and support you in the process',
        text: 'I monitor progress, adjust therapy and ensure lasting results.',
        imageAlt: 'Therapy progress monitoring',
      },
    },
    testimonials: {
      tagline: 'Customer Reviews',
      title: 'Trust that I build with results',
      text: 'The trust of my clients is the best confirmation of the quality of my work and the individual approach to each therapy.',
      client: 'Client',
      clientFemale: 'Client',
      review1:
        'Bardzo polecam Panią Natalię. W prosty sposób wyjaśniła, co może być przyczyną moich dolegliwości włosowych. Dokładnie zostało przeprowadzone badanie skóry głowy. Jestem bardzo zadowolona z wizyty.',
      review2:
        'Zabieg head&spa przeszedł moje oczekiwania! Cudowny relaks, dokładność w masowaniu i dbałość o każdy szczegół! Polecam gorąco!',
      review3:
        'Rewelacja, jestem bardzo zadowolony z wizyt. Efekty niemal natychmiastowe. Bardzo dobra komunikacja. Dziękuję!',
      review4: 'Amazing experience! The Head Spa felt so well.',
      review5:
        'Bardzo kompetentna Pani. Wiedza na wysokim poziomie i wykorzystanie jej w praktyce daje niesamowite efekty. Polecam każdemu :)',
      review6:
        'Polecam, wizyta komfortowa, Pani Natalia bardzo konkretna i wyczerpująco wyjaśniła problem i plan leczenia.',
      review7:
        'Trafna diagnoza. Skuteczne wskazówki dotyczące postępowania przyniosły zamierzone efekty. Polecam.',
    },
    instagram: {
      title: 'Follow me on Instagram',
    },
    cta: {
      title: 'The place where your Trichological Therapy begins',
      button: 'Book an appointment',
    },
  },

  // 404 Page
  notFound: {
    title: 'Page Not Found - 404',
    heading: '404',
    subtitle: 'Page Not Found',
    text: 'Sorry, the page you are trying to visit does not exist or has been moved.',
    homeButton: 'Back to Home',
    contactButton: 'Contact Us',
  },

  // Common
  common: {
    address: 'ul. Ruczaj 17A, premises B',
    city: 'Krakow',
    postalCode: '30-409',
  },
};
