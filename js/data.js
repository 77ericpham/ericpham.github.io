/**
 * ============================================================
 *  SITE CONTENT — edit this file only.
 *  Source: CV_Pham_Xuan_Tri.pdf + LinkedIn (linkedin.com/in/erictrip)
 * ============================================================
 */
window.SITE_DATA = {
  // ---- Basic info ----
  name: "Pham Xuan Tri",
  initials: "PT",
  greeting: "Hello, I'm",
  headline: "AI Researcher · Computer Science Lecturer",
  tagline: "Passionate about AI research, particularly in Computer Vision and Explainable AI. I also teach and mentor the next generation of computer scientists.",
  location: "Ho Chi Minh City, Vietnam",
  avatar: "assets/avatar.jpg",

  // ---- Social / contact links ----
  links: {
    linkedin: "https://www.linkedin.com/in/erictrip/",
    github: "https://github.com/Pxtri2156",
    email: "pxtri2156@gmail.com",
    scholar: "https://scholar.google.com/citations?hl=vi&user=dL8qSl4AAAAJ",
    website: "",
    twitter: ""
  },

  // ---- About section ----
  about: [
    "I'm an AI Researcher at AI-Lab, Saigon International University (SIU), and a Lecturer in the Faculty of Computer Science & Engineering at SIU. My research centers on Computer Vision and Explainable AI, with a particular interest in explainable models grounded in structure learning theory.",
    "I build multimodal information processing systems — virtual assistants and large-scale video retrieval systems — and study multimodal data integration for single-cell analysis. My work has been published at ISICT, MAPR and VLSP, and I co-authored several textbooks on Python programming and K-12 AI education.",
    "In the classroom I teach Basic Programming, Data Structures & Algorithms, Artificial Intelligence, MLOps and Deep Learning, supervise undergraduate theses, and mentor student teams in competitions such as AI Challenge (AIC) and VLSP."
  ],
  stats: [
    { value: "5+",  label: "Years in AI research" },
    { value: "10",  label: "Scientific publications" },
    { value: "3",   label: "Co-authored books" },
    { value: "5",   label: "Courses taught" }
  ],

  // ---- Experience (most recent first) ----
  experience: [
    {
      role: "Lecturer",
      company: "Faculty of Computer Science & Engineering, Saigon International University (SIU)",
      type: "Full-time",
      location: "Ho Chi Minh City, Vietnam",
      period: "Sep 2024 – Present",
      description: "",
      bullets: [
        "Teach Basic Programming, Data Structures & Algorithms, Artificial Intelligence, Machine Learning Operations (MLOps), and Deep Learning.",
        "Supervise undergraduate theses, guide scientific research activities, and mentor students in competitions (AI Challenge, VLSP, etc.).",
        "Invited lecturer at Nguyen Tat Thanh University.",
        "Organized and delivered technology workshops for K-12 students at Asian International School."
      ],
      tags: ["Teaching", "Mentoring", "Deep Learning", "MLOps", "Algorithms"]
    },
    {
      role: "AI Researcher",
      company: "AI-Lab, Saigon International University (SIU)",
      type: "Full-time",
      location: "Ho Chi Minh City, Vietnam",
      period: "May 2022 – Present",
      description: "",
      bullets: [
        "Conduct research and develop explainable AI models grounded in structure learning theory.",
        "Developed multimodal information processing systems, including virtual assistants and video event retrieval systems.",
        "Study multimodal data integration methods for single-cell analysis."
      ],
      tags: ["Explainable AI", "Computer Vision", "Multimodal", "Video Retrieval", "Vision-Language Models"]
    },
    {
      role: "Research Assistant",
      company: "AIClub, University of Information Technology (UIT) – VNU-HCM",
      type: "Part-time",
      location: "Ho Chi Minh City, Vietnam",
      period: "Mar 2020 – Mar 2022",
      description: "",
      bullets: [
        "Conducted research on mathematical formula detection, infographic visual question answering, and scene text recognition."
      ],
      tags: ["Object Detection", "Visual QA", "Scene Text Recognition", "OCR"]
    }
  ],

  // ---- Skills grouped by category ----
  skills: [
    { group: "Research areas", icon: "★", items: ["Computer Vision", "Explainable AI", "Multimodal Learning", "Vision-Language Models", "Video Event Retrieval", "Speech Emotion Recognition", "Single-cell Data Integration"] },
    { group: "AI / ML stack", icon: "⚙", items: ["Python", "PyTorch", "Deep Learning", "Machine Learning", "MLOps", "Large Language Models", "Information Retrieval"] },
    { group: "Teaching", icon: "◎", items: ["Basic Programming", "Data Structures & Algorithms", "Artificial Intelligence", "MLOps", "Deep Learning", "Thesis Supervision", "Competition Mentoring"] },
    { group: "Soft skills", icon: "✦", items: ["Scientific Writing", "Public Speaking", "Mentoring", "Workshop Facilitation", "Team Collaboration"] }
  ],

  // ---- Publications (most recent first) ----
  publications: [
    { title: "DFAT: Dual-stage Fusion of Acoustic and Text Feature for Speech Emotion Recognition", venue: "Proceedings of the 11th International Workshop on Vietnamese Language and Speech Processing (VLSP)", year: "2025", url: "https://aclanthology.org/2025.vlsp-1.6/" },
    { title: "A Video Retrieval System with Advanced Temporal Algorithm and Vision Language Models Integration", venue: "International Symposium on Information and Communication Technology (SoICT)", year: "2025", url: "" },
    { title: "TARS: Temporal Alignment Retrieval System for Efficient Multi-Segment Video Event Retrieval", venue: "International Symposium on Information and Communication Technology (SoICT)", year: "2025", url: "" },
    { title: "Cross Segment Coherence Scorer: A Training-Free Temporal Framework for Multimodal Video Retrieval", venue: "International Symposium on Information and Communication Technology (SoICT)", year: "2025", url: "" },
    { title: "VizQuest: Enhanced Video Event Retrieval Using Fusion and Temporal Modeling", venue: "International Symposium on Information and Communication Technology (SoICT), pp. 155–166", year: "2025", url: "https://link.springer.com/chapter/10.1007/978-981-96-4291-5_13" },
    { title: "An Optimized and Interactive Video Event Retrieval System with an Improved Temporal Algorithm", venue: "International Symposium on Information and Communication Technology (SoICT), pp. 106–120", year: "2024", url: "https://link.springer.com/chapter/10.1007/978-981-96-4291-5_9" },
    { title: "Enhanced Video Event Retrieval through Adaptive Multi-Model Fusion with Large Language Models", venue: "International Symposium on Information and Communication Technology (SoICT), pp. 68–79", year: "2024", url: "https://link.springer.com/chapter/10.1007/978-981-96-4291-5_6" },
    { title: "An Interactive System for Multimedia Retrieval in Video Collection with Temporal Integration", venue: "Proceedings of the 12th International Symposium on Information and Communication Technology (SoICT)", year: "2023", url: "https://dl.acm.org/doi/abs/10.1145/3628797.3629019" },
    { title: "A Comparative Study of Computational Methods for Multimodal Single-Cell Data Integration", venue: "International Conference on Multimedia Analysis and Pattern Recognition (MAPR)", year: "2023", url: "https://ieeexplore.ieee.org/abstract/document/10289050" },
    { title: "A Robust Framework for Mathematical Formula Detection", venue: "International Conference on Multimedia Analysis and Pattern Recognition (MAPR)", year: "2021", url: "https://ieeexplore.ieee.org/document/9585197" }
  ],

  // ---- Books ----
  books: [
    { title: "Python Programming", authors: "T. Q. Huy, H. N. Tin, P. X. Tri, et al.", publisher: "Vietnam National University Press, Hanoi", year: "2025" },
    { title: "AI K1–12 Book Series", authors: "H. V. Kiem, H. N. Tin, P. X. Tri, et al.", publisher: "Ho Chi Minh City University of Education Publishing House", year: "2025" },
    { title: "Informatics 10 – Computer Science Orientation (Specialized Study Topics), Creative Horizons series", authors: "H. V. Kiem, H. N. Tin, T. L. H. Binh, T. H. Duong, T. N. Y. Nhi, V. N. H. Son, P. X. Tri", publisher: "Vietnam Education Publishing House, Hanoi", year: "2024" }
  ],

  // ---- Projects / systems (derived from research work) ----
  projects: [
    {
      name: "Interactive Video Event Retrieval System",
      description: "A large-scale multimodal video retrieval system combining vision-language models, LLM-based multi-model fusion and temporal alignment algorithms (TARS, Cross Segment Coherence Scorer). Developed across multiple AI Challenge seasons and published at SoICT 2023–2025.",
      tags: ["Vision-Language Models", "LLMs", "Temporal Modeling", "Information Retrieval"],
      links: { live: "", code: "" }
    },
    {
      name: "DFAT – Speech Emotion Recognition",
      description: "Dual-stage fusion of acoustic and textual features for speech emotion recognition, presented at VLSP 2025.",
      tags: ["Speech", "Multimodal Fusion", "Deep Learning"],
      links: { live: "", code: "" }
    },
    {
      name: "Multimodal Single-Cell Data Integration",
      description: "Comparative study of computational methods for integrating multimodal single-cell data, bridging AI and bioinformatics (MAPR 2023).",
      tags: ["Bioinformatics", "Multimodal Learning"],
      links: { live: "", code: "" }
    },
    {
      name: "Mathematical Formula Detection",
      description: "A robust detection framework for locating mathematical formulas in document images, developed at AIClub-UIT and published at MAPR 2021.",
      tags: ["Computer Vision", "Object Detection", "Document AI"],
      links: { live: "", code: "" }
    }
  ],

  // ---- Education ----
  education: [
    {
      school: "Saigon International University (SIU)",
      degree: "Master of Computer Science",
      period: "Sep 2022 – Jan 2025",
      note: "Ho Chi Minh City, Vietnam"
    },
    {
      school: "University of Information Technology (UIT) – VNU-HCM",
      degree: "Honors Bachelor of Computer Science",
      period: "Aug 2018 – Mar 2022",
      note: "Ho Chi Minh City, Vietnam"
    }
  ],

  // ---- Certifications ----
  certifications: [],

  contactBlurb: "I'm open to research collaborations, speaking and teaching opportunities, and conversations about Computer Vision, Explainable AI and multimodal systems."
};
