/* ============================================================
   ALL SITE CONTENT LIVES HERE. Edit this file only.
   - A link left as "" is hidden automatically.
   - Images: replace the sample file in /assets with your own
     (keep the same file name), or change the path below.
   ============================================================ */
window.SITE = {
  name: "Khushi Soni",
  first: "Khushi",
  last: "Soni",
  initials: "KS",
  title: "IT student · AI/ML developer",
  location: "Ahmedabad, India",
  pitch: "IT student building <strong>AI-powered applications</strong> with RAG, NLP and recommendation systems.",
  email: "khushisoni2526@gmail.com",

  /* ---- YOUR LINKS: paste them between the quotes ---- */
  github: "https://github.com/Khushi-Soni-25",    // e.g. "https://github.com/your-username"
  linkedin: "https://www.linkedin.com/in/khushi-soni-ks",  // e.g. "https://www.linkedin.com/in/your-id"
  resume: "assets/khushi-soni-resume.pdf",

  /* ---- PROFILE PHOTO (sample: replace assets/profile-sample.svg, 4:5, 800x1000 or bigger) ---- */
  photo: "assets/profile-sample.png",
  photoCaption: "Khushi Soni",

  about: [
    "I'm an Information Technology student at Ahmedabad Institute of Technology with hands-on experience in AI/ML, Natural Language Processing and software development.",
    "I build AI-powered applications using Python, RAG, FastAPI, Flask and recommendation systems. Most recently I worked as an AI/ML Developer at KULM India Solutions, where I built a Lawyer AI chatbot, and I'm exploring Artificial Intelligence and Machine Learning.",
    "I enjoy turning data and language models into practical, efficient tools, and I work best when analysing a problem carefully and collaborating on the solution."
  ],

  skills: [
    { group: "Languages and web technologies", items: [["Python", "python"], ["PHP", "php"], ["JavaScript", "javascript"], ["HTML", "html5"], ["CSS", "css3"]] },
    { group: "AI / ML", items: [["Machine Learning"], ["Prompt Engineering"], ["NLP"], ["Recommendation Systems"], ["RAG"]] },
    { group: "Frameworks", items: [["Flask", "flask"], ["FastAPI", "fastapi"], ["Streamlit", "streamlit"], ["LangChain"]] },
    { group: "Libraries", items: [["Pandas", "pandas"], ["NumPy", "numpy"], ["Scikit-learn", "scikitlearn"], ["Matplotlib", "matplotlib"], ["Seaborn"], ["OpenCV", "opencv"]] },
    { group: "Databases", items: [["MySQL", "mysql"], ["MongoDB", "mongodb"]] },
    { group: "Tools & Platforms", items: [["Git", "git"], ["GitHub", "github"], ["VS Code", "vscode"], ["MS Office"]] }
  ],

  experience: [
    {
      id: "vault", role: "AI & Prompt Engineering Intern", org: "Vault of Codes", year: "2026",
      when: "Jun 2026 – Jul 2026", where: "Remote",
      summary: "Learning how to get useful work out of large language models.",
      bullets: [
        "Gained practical knowledge of Artificial Intelligence, Generative AI and Prompt Engineering through structured learning and hands-on exercises.",
        "Explored LLM-based applications, prompt design techniques, response generation, summarization and AI-assisted content creation."
      ],
      stack: ["Generative AI", "Prompt Engineering", "LLMs"]
    },
    {
      id: "kulm", role: "AI/ML Developer", org: "KULM India Solutions Pvt. Ltd.", year: "2026",
      when: "Feb 2026 – May 2026", where: "Ahmedabad, Gujarat",
      summary: "Built a legal-query chatbot, from NLP pipeline to backend.",
      bullets: [
        "Developed a Lawyer AI chatbot, handling AI-based legal query processing, NLP, RAG implementation and intent classification using Python and FastAPI.",
        "Worked on backend development, MongoDB integration and data retrieval using FastAPI."
      ],
      stack: ["Python", "FastAPI", "RAG", "NLP", "MongoDB"]
    },
    {
      id: "webify", role: "Web Development Intern", org: "Webify Company", year: "2023",
      when: "Jul 2023 – Aug 2023", where: "Ahmedabad, Gujarat",
      summary: "First professional web project: a demo e-commerce site.",
      bullets: [
        "Developed BS EngiTech, a demo e-commerce website showcasing engineering materials and related product information.",
        "Gained hands-on experience in HTML, CSS, JavaScript, PHP, MongoDB and responsive web development."
      ],
      stack: ["HTML", "CSS", "JavaScript", "PHP", "MongoDB"]
    }
  ],

  /* ---- PROJECTS ----
     demo = your deployed/live URL, repo = your GitHub repo URL (leave "" to hide the button).
     shots = up to any number of screenshots (sample files are in assets/projects). */
  projects: [
    
{
  slug: "projectpilot-ai",
  num: "01",
  year: "2026",
  type: "Product",
  title: "ProjectPilot AI",
  tagline: "AI-Powered Project Recommendation System",

  blurb: "An intelligent project recommendation platform that helps students discover suitable projects based on their skills, interests, preferred domains, and available development time.",

  badge: "",

  bullets: [
    "Problem Statement: Students often struggle to identify relevant project ideas that align with their technical skills, interests, experience levels, and available development time.",

    "Proposed Solution: Developed an AI/ML-powered recommendation platform that analyzes user preferences and suggests personalized project ideas with relevance scores and implementation guidance.",

    "Implementation: Processed 3,300+ project records across 22 domains using Python, Pandas, NumPy, and Scikit-learn. Implemented TF-IDF vectorization and cosine similarity to generate ranked, personalized recommendations.",

    "Key Features: Provides project match scores, required technical skills, technology recommendations, relevant datasets, APIs, libraries, learning resources, and structured project development roadmaps."
  ],

  stack: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "TF-IDF",
    "Cosine Similarity",
    "NLP",
    "FastAPI",
    "MongoDB"
  ],

  demo: "https://pilotai-platform.vercel.app/",

  repo: "https://github.com/Khushi-Soni-25/Project-Pilot-AI.git",

  shots: [
    "assets/projects/P1.jpeg",
    "assets/projects/P2.png",
    "assets/projects/P3.png",
    "assets/projects/P4.png",
    "assets/projects/P5.png",
    "assets/projects/P6.png",
    "assets/projects/P7.png",
    "assets/projects/P8.png"
  ]
},

    
{
  slug: "scholar-bridge",
  num: "02",
  year: "2026",
  type: "AI / ML",
  title: "Scholar Bridge",
  tagline: "AI-Powered Scholarship Recommendation Engine",

  blurb: "An intelligent scholarship recommendation platform that helps students discover suitable financial aid opportunities through personalized eligibility assessment and hybrid AI-based recommendations.",

  badge: "Ongoing",

  bullets: [
    "Problem Statement: Students often struggle to find suitable scholarships due to complex eligibility criteria, scattered information, and difficulty identifying opportunities that match their academic profiles.",

    "Proposed Solution: Developing an AI-powered scholarship recommendation platform that analyzes students' academic profiles, financial backgrounds, and eligibility requirements to suggest relevant scholarship opportunities.",

    "Implementation: Developed the backend using Python and FastAPI with MongoDB for data management. Implemented rule-based eligibility matching, Random Forest machine learning, and NLP-based similarity analysis to evaluate and rank scholarship opportunities.",

    "Key Features: Personalized scholarship recommendations, eligibility-based filtering, hybrid recommendation ranking, academic profile matching, and transparent eligibility explanations to help students understand why they qualify for specific scholarships."
  ],

  stack: [
    "Python",
    "FastAPI",
    "MongoDB",
    "Random Forest",
    "Machine Learning",
    "NLP",
    "Rule-Based Matching"
  ],

  demo: "https://scholar-bridge-aicw.vercel.app/",

  repo: "https://github.com/Khushi-Soni-25/Scholar-Bridge.git",

  shots: [
    "assets/projects/S1.png",
    "assets/projects/S2.png",
    "assets/projects/S3.png",
    "assets/projects/S4.png",
    "assets/projects/S5.png",
    "assets/projects/S6.png",
    "assets/projects/S7.png"
  ]
},


{
  slug: "voltrent",
  num: "03",
  year: "Ongoing",
  type: "Product",
  title: "VoltRent",
  tagline: "AI-Powered EV Battery Rental & Delivery System",

  blurb: "An EV battery rental and emergency delivery platform connecting electric vehicle users, battery dealers, and delivery services through an integrated rental ecosystem.",

  badge: "",

  bullets: [
    "Problem Statement: EV users may face battery shortages, charging delays, and limited access to replacement batteries, particularly during unexpected situations and long-distance travel.",

    "Proposed Solution: Developing VoltRent, an integrated EV battery rental and emergency delivery platform that connects users with battery dealers and delivery services for convenient battery access.",

    "Implementation: Developed the platform using PHP, Python, and MySQL, integrating AI/ML modules for battery health assessment, demand prediction, and intelligent battery and dealer recommendations.",

    "Key Features: EV battery rental management, dealer connectivity, emergency battery delivery, battery health assessment, demand forecasting, and intelligent battery/dealer recommendations."
  ],

  stack: [
    "PHP",
    "Python",
    "MySQL",
    "Machine Learning",
    "AI/ML"
  ],

  demo: "https://rent-a-volt.vercel.app/",

  repo: "https://github.com/Khushi-Soni-25/VoltRent.git",

  shots: [
    "assets/projects/EV.jpeg",
    "assets/projects/E1.png",
    "assets/projects/E2.png",
    "assets/projects/E3.png",
    "assets/projects/E4.png",
    "assets/projects/E5.png",
    "assets/projects/E6.png",
    "assets/projects/E7.png",
    "assets/projects/E8.png",
    "assets/projects/E9.png",
    "assets/projects/E10.png",
    "assets/projects/E11.png"
  ]
},

{
  slug: "lawyer-ai",
  num: "04",
  year: "2026",
  type: "System",
  title: "Lawyer AI",
  tagline: "AI-Powered Legal Assistance Platform",

  blurb: "An AI-powered legal assistance platform that provides context-aware responses through document analysis and retrieval-augmented generation (RAG).",

  badge: "",

  bullets: [
    "Problem Statement: Understanding legal information and finding relevant answers from lengthy legal documents can be difficult and time-consuming for users without legal expertise.",

    "Proposed Solution: Developed an AI-powered legal assistance platform that enables users to interact with legal information through conversational chat and document-based queries, providing responses grounded in available legal sources.",

    "Implementation: Built a full-stack backend using Python, FastAPI, and MongoDB with LLM API integration. Implemented PDF/text extraction, OCR fallback for scanned documents, and RAG-based retrieval for context-aware legal responses.",

    "Key Features: User authentication, multi-turn conversational chat, legal document uploads, password reset, chat history, PDF/text extraction, OCR fallback, and retrieval-based legal question answering."
  ],

  stack: [
    "Python",
    "FastAPI",
    "MongoDB",
    "RAG",
    "NLP",
    "OCR",
    "LLM Integration"
  ],

  demo: "",

  repo: "https://github.com/Khushi-Soni-25/Lawyer_AI.git",

  shots: [
    "assets/projects/Lawyer_AI.png"
  ]
},

{
  slug: "bs-engitech",
  num: "05",
  year: "2023",
  type: "Product",
  title: "BS EngiTech Store",
  tagline: "Full-Stack Engineering Parts E-Commerce Platform",

  blurb: "A full-stack e-commerce platform for precision engineering parts, featuring product discovery, dynamic pricing, secure cart management, and server-side order processing.",

  badge: "",

  bullets: [
    "Problem Statement: Purchasing precision engineering components often involves limited online product discovery, manual quotation requests, and complex bulk-pricing calculations, making the buying process less efficient.",

    "Proposed Solution: Developed a dedicated e-commerce platform that simplifies engineering parts purchasing through an organized product catalogue, advanced search and filtering, persistent cart management, checkout, and custom quotation requests.",

    "Implementation: Built using HTML, CSS, JavaScript, PHP, and MongoDB. Implemented server-side bulk-quantity discounts, GST and delivery-charge calculations, transactional order placement, and stock locking to ensure reliable pricing and inventory management.",

    "Key Features: 21 products across 6 categories, product search, filtering, sorting, detailed product pages, persistent shopping cart, checkout, custom quote requests, bulk discounts, GST calculation, delivery charges, and secure stock management."
  ],

  stack: [
    "HTML",
    "CSS",
    "JavaScript",
    "PHP",
    "MongoDB"
  ],

  demo: "https://bsengitech.vercel.app/",

  repo: "https://github.com/Khushi-Soni-25/BS-EngiTech.git",

  shots: [
    "assets/projects/BS.png",
    "assets/projects/B1.png",
    "assets/projects/B2.png",
    "assets/projects/B3.png",
    "assets/projects/B4.png",
    "assets/projects/B5.png",
    "assets/projects/B6.png",
    "assets/projects/B7.png",
    "assets/projects/B8.png"
  ]
},
  ],


  /* ---- HACKATHONS & COMPETITIONS ----
     Add certificate images inside assets/hackathons/
     Details can be filled in later. */

  /* ---- HACKATHONS & COMPETITIONS ---- */

  hackathons: [
    {
      id: "adobe-university-hackathon",
      slug: "adobe-university-hackathon",
      title: "Adobe University Hackathon",
      year: "2026",
      organizer: "Adobe",
      description: "Participated in the Adobe University Hackathon hosted on Unstop.",
      img: "assets/hackathons/adobe-university-hackathon.jpeg",
      certificate: "assets/hackathons/adobe-university-hackathon.jpeg",

      details: [
        ["Organizer", "Adobe"],
        ["Platform", "Unstop"],
        ["Date", "9 August 2026"],
        ["Recognition", "Certificate of Participation"]
      ],

      project: "",
      problem: "",
      projectDescription: "",
      role: "",
      team: [],
      stack: [],
      repo: "",
      photos: []
    },

    {
      id: "gdg-solution-challenge",
      slug: "gdg-solution-challenge",
      title: "GDG on Campus Solution Challenge",
      year: "2025",
      organizer: "Google Developer Groups on Campus",
      description: "Participated in the GDG on Campus Solution Challenge powered by Hack2skill.",
      img: "assets/hackathons/gdg-solution-challenge.jpeg",
      certificate: "assets/hackathons/gdg-solution-challenge.jpeg",

      details: [
        ["Presented by", "Google Developer Groups on Campus"],
        ["Powered by", "Hack2skill"],
        ["Recognition", "Certificate of Participation"],
        ["Certificate ID", "2025h2s01GSC-PI4049"]
      ],

      project: "",
      problem: "",
      projectDescription: "",
      role: "",
      team: [],
      stack: [],
      repo: "",
      photos: []
    },

    {
      id: "smart-india-hackathon",
      slug: "smart-india-hackathon",
      title: "Smart India Hackathon",
      year: "2024",
      organizer: "Ahmedabad Institute of Technology",
      description: "Participated in the Smart India Hackathon internal event at Ahmedabad Institute of Technology.",
      img: "assets/hackathons/sih-internal.jpeg",
      certificate: "assets/hackathons/sih-internal.jpeg",

      details: [
        ["Organizer", "Ahmedabad Institute of Technology"],
        ["Date", "14 September 2024"],
        ["Location", "Ahmedabad, Gujarat, India"],
        ["Recognition", "Certificate of Participation"]
      ],

      project: "",
      problem: "",
      projectDescription: "",
      role: "",
      team: [],
      stack: [],
      repo: "",
      photos: []
    }
  ],

  /* ---- EDUCATION (plain list, no images) ---- */
  education: [
    { title: "B.E. Information Technology", place: "Ahmedabad Institute of Technology · GTU", meta: "7th semester · SPI 8.09 · CPI 7.32 · Ongoing" },
    { title: "Diploma in Information Technology", place: "Government Polytechnic, Ahmedabad · GTU", meta: "SPI 7.82 · CPI 8.70 · 2024" },
    { title: "Secondary School Certificate (SSC)", place: "Shree Muktajivan High School · GSEB", meta: "86.75% · 95.96 percentile · 2020" }
  ],

  /* ---- AWARDS & ACHIEVEMENTS ----
     To add one, copy a { ... }, block and paste it below.
     img = photo/certificate image (sample files in assets/awards), link = optional URL, note = optional description. */
  awards: [
    {
      title: "Rajya Puraskar (Governor Award)", place: "Bharat Scouts & Guides", meta: "",
      note: "Conferred by Hon'ble Governor of Gujarat Shri Acharya Devvrat Ji, in recognition of leadership, community service and active participation.",
      img: "assets/awards/BSG.jpeg", link: ""
    },
    {
      title: "NCC 'C' Certificate, A Grade", place: "Army Wing · 1 Gujarat Girls Battalion NCC", meta: "",
      note: "Earned through Army Wing training, demonstrating leadership, discipline and teamwork.",
      img: "assets/awards/NCC.jpeg", link: ""
    },
    {
      title: "Civil Defence Basic Training", place: "Government of Gujarat", meta: "",
      note: "",
      img: "assets/awards/CD_Certy.jpeg", link: ""
    },
    {
      title: "Water Conservation article", place: "U-Report India (UNICEF) · Mission LIFE", meta: "",
      note: "Authored an article published on the official UNICEF U-Report India website.",
      img: "assets/awards/Article.png", link: ""
    }
  ],

  /* ---- CERTIFICATIONS ----
     To add one, copy a { ... }, block and paste it below.
     img and link are optional (delete the line or leave "" to hide). */
  certifications: [
    { title: "AI Career for Women (AICW)", place: "Microsoft", meta: "Ongoing", link: "", img: "" },
    { title: "Industry-Led Minor/Honors Course in AI/ML", place: "Infosys Springboard · G.T.U.", meta: "Ongoing", link: "", img: "" },
    { title: "Learning Microsoft 365 Copilot for Work", place: "LinkedIn Learning", meta: "", link: "", img: "assets/certifications/linkedin.png" },
    { title: "Introduction to Generative AI", place: "Google Cloud via Coursera", meta: "", link: "", img: "assets/certifications/intro_gen-ai.png" },
    { title: "Course on Create Machine Learning Models", place: "Microsoft", meta: "", link: "", img: "assets/certifications/create-ml-models.png" },
    { title: "Introduction to Large Language Models", place: "IBM Skillsbuild", meta: "", link: "", img: "assets/certifications/llms.jpeg" },
    { title: "Explore Machine Learning using Python", place: "Infosys Springboard", meta: "", link: "", img: "assets/certifications/ml-python.png" },
    { title: "Course on Digital Productivity", place: "NIIT Foundation and UNICEF", meta: "", link: "", img: "assets/certifications/image2.png" },
    { title: "Workshop on Virtual Labs", place: "Virtual Labs", meta: "", link: "", img: "assets/certifications/certificate.png" },
    { title: "Course on  AI concepts", place: "Microsoft", meta: "", link: "", img: "assets/certifications/image.png" },
    { title: "Course on Enterprise Data Science", place: "IBM Skillsbuild", meta: "", link: "", img: "assets/certifications/enterprise-ds.jpeg" },
    { title: "Introduction to NLP", place: "Infosys Springboard", meta: "", link: "", img: "assets/certifications/image1.png" },
    { title: "Webinar on Ethical Hacking", place: "TOPS Technologies", meta: "", link: "", img: "assets/certifications/ethical-hacking.jpg" },
    { title: "Course on AI applications and agents on Azure", place: "Microsoft", meta: "", link: "", img: "assets/certifications/ai-applications-and-agents-on-azure.png" },
    { title: "Workshop on Advance Python", place: "InfoLabz", meta: "", link: "", img: "assets/certifications/infolabz.jpg" },
    { title: "Webinar on Graphic Design", place: "TOPS Technologies", meta: "", link: "", img: "assets/certifications/graphics.jpg" },
    { title: "AIML Premiure Certification", place: "Infosys Springboard", meta: "", link: "", img: "assets/certifications/aiml.png" },
    
  ],

  /* ---- VOLUNTEER EXPERIENCE (shown on volunteer.html) ----
     img is optional. Copy a { ... }, block to add more. */
  volunteer: [
    {
      role: "Technical Coordinator", org: "The GEG Global Foundation", when: "Jun 2026 – Present", where: "Remote",
      bullets: ["Provide technical assistance, address basic technical queries, and manage website content updates to support smooth digital operations."],
      img: ""
    },
    {
      role: "Social Media Champion Team Member", org: "U-Report India – UNICEF", when: "Apr 2023 – Sep 2023", where: "Remote",
      bullets: ["Created impactful digital content for U-Report India and authored a Water Conservation article published on the official UNICEF U-Report India website under the Mission LIFE."],
      img: ""
    },
    {
      role: "Ranger – Governor Award Recipient", org: "Bharat Scouts & Guides (BSG)", when: "Jan 2023 – Present", where: "Ahmedabad, Gujarat",
      bullets: ["Received the Rajya Puraskar, conferred by Hon'ble Governor of Gujarat Shri Acharya Devvrat Ji, in recognition of leadership, community service and active participation."],
      img: ""
    },
    {
      role: "Lance Corporal – Army Wing", org: "National Cadet Corps (NCC)", when: "2021 – 2024", where: "Ahmedabad, Gujarat",
      bullets: ["Earned the NCC 'C' Certificate with an A Grade through Army Wing training, demonstrating leadership, discipline and teamwork."],
      img: ""
    }
  ],

  
volunteerCertificates: [
  {
    title: "1000 Jal Champions",
    organization: "",
    year: "",
    img: "assets/volunteer/1000-jal-champions.jpg"
  },
  {
    title: "Why Water quality matters",
    organization: "",
    year: "",
    img: "assets/volunteer/image2.png"
  },
  {
    title: "How to Prevent E-Waste",
    organization: "",
    year: "",
    img: "assets/volunteer/image1.png"
  },
  {
    title: "Rangoli Making Competition",
    organization: "",
    year: "",
    img: "assets/volunteer/certificate.jpg"
  },
  {
    title: "Digital Productivity",
    organization: "",
    year: "",
    img: "assets/volunteer/image.png"
  },
  {
    title: "Civil Defence Certificate",
    organization: "Civil Defence",
    year: "",
    img: "assets/volunteer/civil-defence-certificate.jpg"
  },
  {
    title: "Elocution Competition",
    organization: "",
    year: "",
    img: "assets/volunteer/elocution-competition.jpg"
  },
  {
    title: "G3Q Quiz",
    organization: "",
    year: "",
    img: "assets/volunteer/g3q-quiz.jpg"
  },
  {
    title: "GEG Volunteer",
    organization: "GEG Global Foundation",
    year: "",
    img: "assets/volunteer/geg-volunteer.jpg"
  },
  {
    title: "My Bharat Certificate",
    organization: "My Bharat",
    year: "",
    img: "assets/volunteer/my-bharat-certificate.png"
  },
  {
    title: "NCC B Certificate",
    organization: "National Cadet Corps",
    year: "",
    img: "assets/volunteer/ncc-b-certificate.jpg"
  },
  {
    title: "NCC C Certificate",
    organization: "National Cadet Corps",
    year: "",
    img: "assets/volunteer/ncc-c-certificate.jpg"
  },
  {
    title: "NCC CATC Camp Certificate",
    organization: "National Cadet Corps",
    year: "",
    img: "assets/volunteer/ncc-catc-camp-certificate-khushi.jpg"
  },
  {
    title: "Puneet Sankalp Pledge",
    organization: "",
    year: "",
    img: "assets/volunteer/puneet-sankalp-pledge.jpeg"
  },
  {
    title: "Rashtra Bhasha Hindi Certificate",
    organization: "",
    year: "",
    img: "assets/volunteer/rashtra-bhasha-hindi-certificate.jpg"
  },
  {
    title: "Sanskrit Bhasha Certificate",
    organization: "",
    year: "",
    img: "assets/volunteer/sanskrit-bhasha-certificate.jpg"
  },
  {
    title: "Stepathon Cancer Awareness",
    organization: "",
    year: "",
    img: "assets/volunteer/stepathon-cancer-awareness.jpg"
  },
  {
    title: "Surya Namaskar Challenge",
    organization: "",
    year: "",
    img: "assets/volunteer/surya-namaskar-challenge.jpg"
  },
  {
    title: "Swachch Bharat Mission Urban",
    organization: "Government of Gujarat",
    year: "2024",
    img: "assets/volunteer/Swachchata_grahi.jpg"
  },
  {
    title: "UNICEF Most Valuable U-Reporter",
    organization: "UNICEF U-Report",
    year: "",
    img: "assets/volunteer/unicef.jpg"
  },
  {
    title: "Science Exhibition Certificate",
    organization: "Gujarat University",
    year: "",
    img: "assets/volunteer/science-exhibition-certificate.jpg"
  }
],
};
