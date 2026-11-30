/**
 * About Us content (Figma "About Us – v6 (final)" 124:1671). Static CMS content; team and
 * collaborators are CMS lists. Lines marked as placeholders in Figma ("[What they bring…]",
 * "to be provided", "Add from the investor deck") are open items and are not rendered.
 */
export const ABOUT = {
  hero: {
    eyebrow: "About Brahm Varchas",
    title: "Translate Knowledge.",
    accent: "Transform Society.",
    lead: "Knowledge is not just to be known, but to be lived. When wisdom is trapped in texts, it is history; when it is applied to life, it is evolution.",
    artwork: "/figma/about-guru-parampara.png",
    artworkAlt: "The Guru Parampara: Sadashiva, Adi Shankaracharya and the Acharyas",
    caption: "वन्दे गुरु परम्पराम्",
  },
  who: {
    eyebrow: "Who we are",
    title: "A knowledge portal for Bharat's living knowledge",
    intro:
      "Brahm Varchas brings knowledge-rich e-learning rooted in the Indian Knowledge Systems to today's learners, helping people rediscover purpose and balance by harmonising timeless teaching with contemporary solutions.",
    body: "Our work spans education, health, civilisation, texts and skills. It is designed so that learners don't just gather information, but build character and capability they carry into family, work and society.",
    collage: [
      { src: "/figma/about-collage-1.png", tag: "Why were stories told at bedtime?" },
      { src: "/figma/about-collage-2.png", tag: "Why haldi in warm milk?" },
      { src: "/figma/gurukul-education-full.webp", tag: "Why learn under a tree?" },
    ],
    facts: [
      { value: "6", label: "Knowledge streams" },
      { value: "EN · ", valueHi: "हिन्दी", label: "Bilingual learning" },
      { value: "Gurukul", label: "Governed content & pedagogy" },
      { value: "India + World", label: "Learners across geographies" },
    ],
  },
  why: {
    eyebrow: "Why we exist",
    title: "The gap we set out to close",
    lead: "Brahm Varchas brings this living knowledge back: explained, structured and taught in your language.",
    source: {
      eyebrow: "The source",
      title: "Shastra & Parampara",
      items: ["Primary texts and shastras", "Living traditions and practice", "Gurus and Acharyas"],
    },
    bridgeLabel: "Translated with care, under guidance",
    learner: {
      eyebrow: "The learner",
      title: "Today's learner",
      items: ["Clear, structured courses", "In English and Hindi", "Applied to modern life"],
    },
    principles: [
      {
        title: "Guided by tradition",
        text: "Rooted in Paramparik Āchārya guidance, with Gurukula pedagogy and Ayurveda guided by Guruvarya Pt. Vishwanath Datar Shastri ji and Sanskruti Arya Gurukulam.",
        badge: { label: "Pujya Guruvarya", name: "Pt. Vishwanath Datar Shastri ji", emblem: "गुरु", image: "/figma/pt-vishwanath-datar-shastri.webp", },
      },
      {
        title: "Classicality preserved",
        text: "We adapt only the form of presentation. The original subject and its principles are never diluted or changed.",
      },
      {
        title: "Made understandable",
        text: "Knowledge is structured into learning paths, so today's society can understand it and apply it.",
      },
    ],
  },
  how: {
    eyebrow: "How we translate",
    title: "Follow one verse from a 1,500-year-old text to your tomorrow morning.",
    lead: "This is what “Translate Knowledge, Transform Society” looks like in practice.",
    source: { verse: ["प्रसन्नात्मेन्द्रियमना: ", " स्वस्थ इत्याभिधीयते"], cite: " ~ सुश्रुत संहिता, सूत्रस्थान १५/४१ " },
    meaning: {
      quote: "“The one who is happy at the level of soul, senses and mind is called healthy.”",
      note: "Translated and explained by scholars, with the context it came from.",
    },
    lesson: { slug: "swasthavritta-ebook", image: "/figma/about-lessons.png" },
    life: {
      title: "Tomorrow morning:",
      items: [
        { text: "Wake before sunrise", done: true },
        { text: "Warm water on waking", done: true },
        { text: "Clean the tongue", done: false },
        { text: "20 minutes of movement", done: false },
      ],
    },
    cta: "Try the Swasthavritta course",
    note: "Every Brahm Varchas course follows this same path: source → meaning → lesson → life.",
  },
  serve: {
    eyebrow: "Who we serve",
    title: "For every Jigyasu",
    titleHi: "जिज्ञासु",
    lead: "Learners aged 15 to 75, in India and around the world, and the institutions that shape them.",
    audiences: [
      { title: "Students", text: "Roots, focus and character alongside formal education.", dot: "ochre" },
      { title: "Women", text: "Wellness, Garbha Vigyan and Rajaswala Paricharya for every stage of life.", dot: "green" },
      { title: "Urban parents", text: "Holistic Parenting for raising grounded, confident children.", dot: "ochre" },
      { title: "Teachers", text: "Deepen your IKS knowledge and bring it into the classroom.", dot: "green" },
      { title: "Knowledge seekers", text: "Explore Bharat's texts, sciences and traditions in depth.", dot: "ochre" },
    ] as Array<{ title: string; text: string; dot: "ochre" | "green" }>,
    institutions: {
      eyebrow: "For institutions",
      title: "Schools, universities & organisations",
      text: "Rajaswala Paricharya (RP) workshops for schools, colleges and organisations.",
      cta: "Partner with us",
    },
  },
  people: {
    eyebrow: "Who's behind this",
    title: "The people and partners behind Brahm Varchas",
    team: {
      eyebrow: "Our team",
      title: "The people behind Brahm Varchas",
      text: "Educators, technologists and custodians of tradition, working together to carry Bharat's knowledge into everyday life.",
      // Order as set by the client. Photos and one-liners are open items.
      members: [
  {
    name: "Anshu Dubey",
    role: "Founder & President – Brahm Varchas",
    desc: "Leads institutional vision, curriculum design, IKS learning frameworks, and course authorship.",
    photo: "/figma/team-anshu-dubey.png"
  },
  {
    name: "Chaitrali Badhan",
    role: "Co-founder & Director – Brahm Varchas Shiksha Private Limited",
    desc: "Leads training programs & workshops, outreach, and operations, backed by HR and soft-skills expertise.",
    photo: "/figma/chaitrali.png"
  },
  {
    name: "Neha Biyani",
    role: "Director – Learning Technology and Digital Platforms",
    desc: "Oversees technology strategy, LMS operations, and digital course development and instructional design.",
    photo: "/figma/neha.png"
  },
  {
    name: "Jaya Dange",
    role: "Social Media and Rajaswala Paricharya Workshops",
    desc: "Oversees Rajaswala Paricharya workshop operations and social media communications, content, and campaigns.",
    photo: "/figma/jaya.png"
  },
  {
    name: "Sumeet Biyani",
    role: "Advisor – Knowledge systems and collaborations",
    desc: "Guides knowledge portal architecture, core-team development, and institutional collaborations.",
    photo: "/figma/sumit.png"
  },
  {
    name: "Sumedha Dua",
    role: "Legal Advisor & Counsel",
    desc: "Provides legal counsel, institutional guidance, and philanthropic support.",
    photo: "/figma/sumedha.png"
  },
  {
    name: "Abhishek Katiyar",
    role: "Partner – Technology Development, The Web Concepts",
    desc: "Provides website development, maintenance, course-release and digital presence for Brahm Varchas.",
    photo: "/figma/abhishek.png"
  },
] as Array<{ name: string; role: string; desc: string; photo?: string; line?: string }>,
     
memory: [
  {
    name: "Gauri",
    desc: "Shaped Brahm Varchas’s visual identity through original illustrations and contributed to its instructional design.",
    photo: "/figma/gauri.png"
  },
  {
    name: "Trushar",
    desc: "Ideator and visionary behind Bharat Parikrama knowledge. Contributor of Itihaas and Sthapatya knowledge.",
    photo: "/figma/trushar.png"
  }
] as Array<{
  name: string;
  desc: string;
  photo?: string;
}>,


    },

kutumb: {
  eyebrow: "Our extended Kutumb",
  title: "Our Collaborations",
  text: "The institutions we collaborate with, each a keeper of a living tradition.",

  collaborators: [
    {
      name: "Truly Tribal",
      text: "Handcrafted educational toys and traditional games",
      logo: "/figma/truly-logo-1.png",
    },
    {
      name: "Shastra Krida",
      text: "Bhartiya astronomy and timekeeping products; shastric board games",
      logo: "/figma/shastra-logo-2.png",
    },
    {
      name: "Bhogya Sociocultural Platform",
      text: "Taking flagship programs to Indian diaspora in Germany",
      logo: "/figma/bhogya-logo-3.png",
    },
  ] as Array<{
    name: string;
    initials?: string;
    text?: string;
    url?: string;
    logo?: string;
  }>,
},

  },
  beliefs: {
    eyebrow: "What we believe",
    title: "What we believe, and where we stand.",
    // Expanded texts are an open item; items expand only once they are supplied.
    items: [
      {
  title: "Vision",
  text: "We envision an India with a young population that is not just literate, but educated and knowledgeable.\nIndia’s unique development will emerge from its rich, scientific and virtue-led knowledge traditions."
},
      {
        title: "Pursuit",
        text: "To contribute to the development of a parallel mainstream education ecosystem rooted in the Vedic methodology of education, by translating the timeless principles and knowledge frameworks into structured and accessible learning systems for contemporary society.",
      },
      {
        title: "Our theory of change",
        text: "Translate knowledge, Transform Society",
      },
      {
        title: "Where Brahm Varchas stands in the IKS ecosystem",
        text: "Strategically mapped within the knowledge landscape, with ongoing institutional collaborations for outreach and dissemination.",
      },
    ] as Array<{ title: string; text: string; more?: string }>,
    closingHi: "सह नौ ब्रह्मवर्चसम्",
    closing: "Let us grow in knowledge, together.",
  },
  curious: {
    eyebrow: "Curious yet?",
    title: "Bharat asked big questions and found remarkable answers.",
    lead: "Tap a card. Each answer is the first page of a course.",
    cards: [
      {
        question: "Can a sundial tell time to within seconds?",
        answer:
          "Yes. The giant Samrat Yantra at Jaipur's Jantar Mantar, built in the 1700s, is often cited as accurate to about two seconds.",
        image: "/figma/about-curious-1.png",
        link: { label: "Explore Orbiting Bharat", href: "/knowledge-streams/orbiting-bharat" },
      },
      {
        question: "Can a child begin learning before birth?",
        image: "/figma/about-curiouss-2.webp",
        link: { label: "Read Vedic Garbha Vigyan (Encyclopedia)", href: "/courses/garbha-vigyan-encyclopedia-hindi" },
      },
      {
        question: "How many arts was a well-rounded person expected to master?",
        image: "/figma/about-curious-3.png",
        link: { label: "Explore Skills | Craft", href: "/knowledge-streams/skills-craft" },
      },
    ] as Array<{ question: string; answer?: string; image: string; link: { label: string; href: string } }>,
  },
  video: {
    eyebrow: "Watch our story",
    title: "Why Bharat's knowledge needs a bridge",
    lead: "A short film on the guru shishya parampara, what was lost, and how Brahm Varchas brings it back.",
    poster: "/figma/about-video-poster.png",
    captionHi: "वन्दे गुरु परम्पराम्",
    meta: "about 3 minutes  ·  English & Hindi",
    /** Video file (MP4) and captions (VTT) — not supplied yet ("Video coming soon"). */
    src: undefined as string | undefined,
    captions: undefined as string | undefined,
  },
};
