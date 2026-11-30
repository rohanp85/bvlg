/**
 * Category page content (CMS-managed). Figma "Category page – Gurukul Education / Indian Education"
 * (124:4661), dev notes: "Template for every category inside a knowledge stream. Shows only live
 * content." Categories without an entry here render from their stream/category data alone.
 */
export interface CategoryPageContent {
  lead: string;
  image: string;
  about?: { pull?: string; intro: string; body?: string };
  /** Learning path built on this category ("Shown only if a path exists for this category") */
  pathSlug?: string;
  pathWhy?: string;
}

export const CATEGORY_PAGES: Record<string, CategoryPageContent> = {
  "gurukul-education": {
    lead: "Courses on the many dimensions of Gurukul, Indian education and its methods. The Gurukul education system is the Praana of India.",
    image: "/figma/category-gurukul.png",
    about: {
      pull: "The Gurukul education system is the Praana of India.",
      intro:
        "In this category of Gurukul education, courses will be available on various dimensions of Gurukul, Indian education and its methods. To bring Gurukul education back into the mainstream, it is essential to fully understand it.",
      body: "The main role of Gurukul is to build exemplary characters, essential and active for all systems necessary for society and the world. The shastras of India not only teach learning and practice, but also shape life and behaviour, leading to the development of the mind, intellect and life of the practitioner and the curious. This unique method is the Gurukul education system.",
    },
    pathSlug: "gurukul-education",
    pathWhy:
      "The path puts this category's E-book together with a live workshop, in the order that builds understanding step by step.",
  },

   "ayurveda-subject-education": {
     lead: "Courses on the many dimensions of Ayurveda, its classical texts and methods. Ayurveda education rooted in Shastriya wisdom.",
    image: "/figma/category-gurukul.png",
    about: {
      pull: "Authentic Ayurveda Education Rooted in Shastriya Tradition",
      intro:
        "Ayurvedacharyas make Ayurveda education understandable in today’s context based on authentic texts of Ayurveda.",
      body: "Various curriculum series for studying Ayurveda, as well as independent short courses, are available here following the shastriya methodology of learning and",
    },
    pathSlug: "ayurveda-subject-education",
    pathWhy:
      "The path puts this category's E-book together with a live workshop, in the order that builds understanding step by step.",
  },
  
"vedic-educational-methods": {
  lead: "Explore the many dimensions of Vedic teaching methods, their principles and applications. Discover the traditional methods of teaching and learning rooted in Indian scriptures.",
  image: "/figma/vedic-educational-methods.png",
  about: {
    pull: "Vedic Teaching Methods: The Wisdom of Indian Education",
    intro:
      "There is a method to perform any task, and good results come from doing the work in the right way, with the right method. In our shastras, twenty-six different methods of teaching have been mentioned. This description has also been given in the Upanishads and other Indian scriptures.",
    body: "Among all these methods, the most ideal and excellent method is the ‘Dialogue Method’, in which there is a conversation between the student and the teacher. The Bhagavad Gita is the most effective example of this method called the ‘Samvaad Paddhati’. Through methods like the ‘Dialogue Method’, the ‘Contemplation Method’, the ‘Lecture Method’, etc., many great scholars have been trained in various subjects in India. Introductions to these various Vedic methods and their applications in education will be available in various curricula here.",
  },
  pathSlug: "vedic-educational-methods",
  pathWhy:
    "The path brings together the category's learning resources in a sequence that builds understanding step by step.",
},
"story-telling": {
  lead: "Courses on the many dimensions of storytelling, its traditions and methods. Storytelling is a timeless way of sharing knowledge, wisdom and culture.",
  image: "/figma/story-telling.png",
  about: {
    pull: "Katha Kathan: An Ancient Science of Indian Education",
    intro:
      "Storytelling or Katha Kathan is one of the oldest methods in Indian education and a fully developed science.",
    body: "As per the stage of development of the Panchakosha, there are different ways of storytelling. Storytelling – for children, adults, and the elderly – influences everyone; this is an established truth of Indian psychology. Courses on the science of storytelling, including the art, method, and logic of narration, will be available here.",
  },
  pathSlug: "story-telling",
  pathWhy:
    "The path brings together the category's learning resources in a sequence that builds understanding step by step.",
},


"indian-sports": {
  lead: "Courses on the many dimensions of Indian sports, their traditions and methods. Discover the rich heritage of traditional and regional sports and their role in Bhartiya culture, physical development and the Panchakosha.",
  image: "/figma/indian-sports.png",
  about: {
    pull: "Indian Sports: Connecting the Panchakosha through Play",
    intro:
      "According to Bhartiya belief, sports are neither a means of keeping busy, nor a livelihood, nor a way to pass the time! It transcends all of these.",
    body:
      "Sports have a direct connection with our five sheaths, the panchakosha – maximum with the vital energy sheath (praanmaya kosha) and also with the bliss sheath (aanandmaya kosha). Sports have a structure of some messages and some physical exercise. Indian sports also find a place among the 64 arts. Various Indian sports, including traditional and regional sports, along with their descriptions, methods, etc., will be available here as part of the curriculum.",
  },
},


"astronomy": {
  lead:
    "Courses on the many dimensions of astronomy, its traditions and methods. Explore India's rich heritage of observing the skies, understanding celestial movements and measuring time.",
  image: "/figma/astronomy.png",
  about: {
    pull: "Astronomy: Exploring the Indian Science of the Sky and Time",
    intro:
      "Bhartiya Khagol or Astronomy is not merely the study of planets and stars, but a subtle knowledge tradition for understanding time, motion, direction, and the order of creation.",
    body:
      "Through Vedanga Jyotisha, Siddhanta texts, Panchanga systems, and celestial observations, Bharat developed a distinct perspective for perceiving time and the cosmos. This tradition is not limited to calculations alone, but also explains the relationship of human life with seasons, yajna, samskaras, and nature. This category will feature courses, workshops, and learning resources related to Bhartiya Khagol, Jyotisha, Tithi-vijnana, Panchanga, Nakshatra systems, and allied knowledge traditions.",
  },
  pathSlug: "astronomy",
  pathWhy:
    "The path brings together the category's learning resources in a sequence that builds understanding step by step.",
},


"chhanda-shastra": {
  lead:
    "Courses on the theory and practice of Chhanda Shastra, its texts, meters and methods. Explore the science of rhythm, pronunciation and chanting that preserves Bharat's oral tradition.",
  image: "/figma/chhanda-shastra.png",
  about: {
    pull: "Chhanda Shastra: The Science of Vedic Meter",
    intro:
      "Chhanda is one of the six Vedangas, forming the foundational science of meter in Vedic literature. It governs syllables, rhythm, cadence, and structure—not merely for poetic beauty, but as a tool for memory, mental discipline, and oral transmission of knowledge.",
    body:
      "This category offers courses on the theory and practice of Chhanda Shastra—covering fundamental texts, types of meters, correct pronunciation methods, rhythmic structures, and guided chanting. It also includes practice-based modules on stotras composed in classical meters such as Raghuveera Gadyam, Vishnu Sahasranama, and Ram Raksha Stotra. This training is a step toward reviving Bharat’s oral tradition, scriptural memory systems, and the living vitality of metered expression.",
  },
},




  /**
   * Skills | Craft → Handicraft. Copy from brahmvarchas.org/handicraft (the source paragraph, split
   * between the hero lead and "About this category"; no pull quote exists in the source).
   * Image: the source page's Handicrafts photo, fetched with scripts/fetch-figma-assets.mjs.
   * No learning path exists for this category yet, so that section is not shown.
   */
  handicraft: {
    lead: "Bharat's rich heritage of handicrafts reflects the skill, artistry, and cultural diversity of its regions.",
    image: "/figma/handicraft.png",
    about: {
      intro:
        "From intricate wood carvings and vibrant textiles to exquisite metalwork and pottery, each craft carries a legacy of tradition. This section explores the vast world of Indian handicrafts through insightful knowledge capsules, detailing their history, techniques, and significance.",
      body: "Additionally, you will find a curated selection of handcrafted merchandise made by traditional artisans specially toys, offered through collaboration with our esteemed partners. Discover the beauty, craftsmanship, and stories behind these timeless creations.",
    },
  },
  /**
   * Virtue | Civilisation → Holistic Parenting (वैदिक पेरेंटिंग; "Vedic Parenting" on brahmvarchas.org).
   * Copy from brahmvarchas.org/vedic-parenting, verbatim (no pull quote in the source).
   */
  "holistic-parenting": {
    lead: "Vedic parenting is a blend of sutras or codes created by integrating Bhartiya texts such as the Vedas, Upanishads, Shastras, Ramayana, Mahabharata and also modern psychology, which Pujya Vishwanath Guruji recorded in an experimental & practical form for modern times through years of penance and revision.",
    image: "/figma/vedic-parenting.png",
    about: {
      intro:
        "The all-round Indian knowledge of the upbringing of children from birth to adulthood lies at the core of the ideal family system that has sustained Bhartiya civilization & society for over 10,000 years.",
      body: "Vedic parenting is the science and art of teaching parents to behave appropriately towards their children with proper examples.",
    },
    pathSlug: "holistic-parenting",
  },
  /**
   * Health | Ayurveda → SwasthaVritta. Copy from brahmvarchas.org/swasthavritta, verbatim.
   */
  swasthavritta: {
    lead: "For achieving health and well-being, Ayurveda's concept of 'Swasthavritta' is extremely excellent and effective!",
    image: "/figma/swasthavritta.png",
    about: {
      intro:
        "It is essential for all the body, senses, mind, and intellect to be in a healthy state in order for one to remain healthy. The rules prescribed by Ayurveda for maintaining the health of the body, senses, mind, and intellect, along with their outcomes, are called Swasthavritta.",
      body: "Knowledge capsules related to diet, lifestyle, and various practices for maintaining health will be available here.",
    },
  },
  /**
   * Health | Ayurveda → Garbha Vigyan. Copy from brahmvarchas.org/garbha-vigyan, verbatim except the
   * source typo "childbirt" → "childbirth".
   */
  "garbha-vigyan": {
    lead: "The development of human life occurs in three stages – the first being the prenatal stage, the second childhood, and the third youth. Among these stages, the prenatal stage witnesses the most significant development of a human. Therefore, prenatal care is the most crucial aspect to focus on.",
    image: "/figma/garbha-vigyan.png",
    about: {
      intro:
        "The initiation of a child's unique assimilation begins even before birth. Scientific knowledge, starting from the prenatal stage, including pregnancy in detail and until postnatal care, is succinctly termed as 'Garbha Vigyan.'",
      body: "Garbha Vigyan includes prenatal practices, prenatal care, caution during childbirth and adherence to rules for both the newborn and the mother. Extensive discussions on the subject of Garbha Vigyan have been carried out in Vedic literature and all kinds of texts, especially in Ayurveda, and all solutions are available.",
    },
  },
  /* Scriptures | Texts. Copy from the matching brahmvarchas.org pages, verbatim. */
  "method-of-reading-indian-texts": {
    lead: "The method and system of reading Indian classical (shastriya) texts are specific, and similarly, there is also a method and system of teaching them. In the Indian tradition of knowledge and the unbroken guru-disciple lineage, texts are read under the guidance of the guru, and a worthy disciple is taught. The guru imparts knowledge using a method suitable for the disciple.",
    image: "/figma/method-of-reading-indian-texts.png",
    about: {
      pull: "Comprehensive study will only be complete in the presence and guidance of a qualified guru.",
      intro:
        "Although one can study by oneself, the correct interpretation and complete essence may not be derived. In the absence of a guru, entering into studies becomes increasingly difficult day by day. Consequently, there is significant harm to knowledge today by self-study, due to incomplete or distorted interpretations of texts, and it is also resulting in a misinterpretation of texts, especially the Puranas.",
      body: "An attempt is made here to bring various dimensions of the shastriya and effective method of reading texts, as taught by traditional Acharyas, in the form of courses. These are only meant to bring the curious to the threshold of study.",
    },
  },

"bhagvad-gita": {
  lead: "In the curriculum of this category, there will be courses related to the study of the Bhagvad Gita, its essence, methods of reading and understanding, and its practical application in life.",
  image: "/figma/category-bhagvad-gita.webp",
  about: {
    pull: "Bhagavad Gita: The Eternal Wisdom of Life and Self-Realisation",
    intro:
      "The Bhagvad Gita is the world’s greatest scripture of spiritual wisdom! The Bhagvad Gita is an ideal grantha and it is also the most translated scripture in the world. It provides excellent guidance for understanding the science of teaching, spirituality, philosophy, Ayurveda, understanding the elements of life, and living life.",
    body: "Each of its verses is an experience that should be grasped from a guru to realize oneself. Due to the scarcity of such opportunities in modern times, some aspects of it have been brought to this knowledge portal, so that the seed of curiosity for acquiring the Bhagvad Gita may sprout in the mind of the reader or student. In the curriculum of this category, there will be courses related to the study of the Bhagvad Gita, its essence, methods of reading and understanding, and its practical application in life.",
  },
  pathSlug: "bhagvad-gita",
  pathWhy:
    "Explore the Bhagavad Gita through chapter summaries, accessible explanations and creative learning experiences that connect its wisdom with everyday life.",
},


  ramayan: {
    lead: "Ramayan is not merely a story—it is a profound dimension of Bharatiya culture, dharma, ethics and the path of righteous duty. The life of Shri Ram and each of his decisions offer scripturally-rooted ideals that inspire a model life for society.",
    image: "/figma/category-ramayan.png",
    about: {
      pull: "Ramayan is not a scripture to be merely read— it is our historical memory.",
      intro:
        "This category includes study material and courses exploring various dimensions of the Ramayan its scriptural interpretations, psychological insights into characters, the principles of Ramrajya, and dharmic conduct. Learning resources and training programs will be available on different versions of Ramayan such as the Valmiki Ramayan, Ramcharitmanas, Kamba Ramayan, Sankshipt Ramayan, Raghuveera Gadyam and others.",
      body: "It is a guide to be lived and deeply understood through both devotion and study.",
    },
  },
  "shastra-based-modern-literature": {
    lead: "The presented literature here is based on the major principles and analyses of Indian scriptures.",
    image: "/figma/category-shastra-based-modern-literature.webp",
    about: {
      intro:
        "It presents the classical frameworks of Indian knowledge systems, simplifying the theoretical outlines of creation and human research before you. It delivers practical presentations of scientific, cultural, and physical knowledge of Bharat in the form of modern literature available here as e-books.",
    },
  },
  /* Orbiting Bharat. Copy from the matching brahmvarchas.org pages, verbatim. */
  "india-of-temples": {
    lead: "In this category, one branch will share essays of the ‘Mandiron ka bharat’ from Trushar’s website Bharat-Parikrama, while another branch will present various known and unknown, existing and lost temples, similar to other courses.",
    image: "/figma/india-of-temples.png",
    about: {
      pull: "Temples of Bharat: Living Symbols of Our Civilisation",
      intro:
        "The temples of India are symbols of our civilization’s journey and the pinnacle of our culture. They are living sciences, narrating an incomparable tale through the mediums of art and architecture.",
      body: "In this category, one branch will share essays of the ‘Mandiron ka bharat ‘ from Trushar’s website Bharat-Parikrama, while another branch will present various known and unknown, existing and lost temples, similar to other courses. Most courses and essays here are contributions from citizens of Bharat.",
    },
    pathSlug: "india-of-temples",
  },
  "true-history": {
    lead: "This category features learning units covering different periods of ancient and modern Bharat, knowledge capsules, historical texts, and historical novels based on true events and the lives of great heroes.",
    image: "/figma/true-history.png",
    about: {
      pull: "Yathartha Itihasa: Rediscovering Bharat’s True History Through Authentic Evidence",
      intro:
        "The history or Itihasa of Bharat is a rich and expansive journey spanning millennia—from the Vedic era, ancient Bharat and Bhartiya civilisation to great dynasties, empires, scholars, scientists, acharyas and the heroes of the freedom struggle.",
      body: "The ‘Yathartha Itihasa’ category provides an opportunity to know and understand actual Bhartiya history through authentic sources, historical evidence and Bhartiya knowledge traditions. It presents significant events, personalities and aspects of Bharat’s history, science, culture and national life that help us understand Bharat’s true heritage and legacy. This category features learning units covering different periods of ancient and modern Bharat, knowledge capsules, historical texts, and historical novels based on true events and the lives of great heroes.",
    },
     pathSlug: "true-history",
  pathWhy:
    "Follow the books in sequence to explore different narratives from the freedom struggle and the lives of revolutionaries.",
  },
};
