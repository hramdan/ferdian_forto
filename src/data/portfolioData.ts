export interface ExperienceAttachment {
  id: string;
  title: string;
  type: "pdf" | "image";
  url: string;
  tag: string;
  caption?: string;
  date?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  badge: string;
  logoUrl?: string;
  secondaryLogoUrl?: string;
  themeColor: string; // 'blue' | 'yellow' | 'red' | 'indigo' | 'emerald'
  highlights: string[];
  scope: string;
  tag: string;
  metrics?: { label: string; value: string }[];
  starburstText: string;
  starburstSubtext: string;
  barcode: string;
  evidence?: ExperienceAttachment[];
}

export interface LeadershipPhoto {
  url: string;
  caption?: string;
}

export interface Leadership {
  role: string;
  organization: string;
  period: string;
  description: string;
  impactBadge: string;
  starburstText: string;
  starburstSubtext: string;
  barcode: string;
  photos?: LeadershipPhoto[];
}

export interface PublicationAttachment {
  id: string;
  title: string;
  type: "pdf" | "video";
  url: string;
  posterUrl?: string;
  tag: string;
}

export interface Publication {
  title: string;
  publisher: string;
  year: string;
  category: string;
  description: string;
  starburstText: string;
  starburstSubtext: string;
  barcode: string;
  attachments?: PublicationAttachment[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  type: string;
  badgeIcon: string;
  starburstText: string;
  starburstSubtext: string;
  description: string;
  pdfUrl?: string;
}

export interface AwardAttachment {
  id: string;
  title: string;
  type: "image" | "pdf";
  url: string;
}

export interface AwardItem {
  title: string;
  organization: string;
  year: string;
  category: string;
  highlight: string;
  attachments?: AwardAttachment[];
}

export const portfolioData = {
  profile: {
    name: "Ferdian Trikusuma",
    nickname: "Ferdian",
    tagline: "PR & Corporate Communication Specialist",
    bio: "Early-career professional with a background in Business Administration from Universitas Brawijaya with experience in corporate communication, protocols, media relations, partnership development, journalism, business project management, corporate social responsib ility (CSR), and community empowerment. Passionate about building impactful collaborations, developing sustainable CSR initiatives, empowering communities, and creating meaningful communication strategies.Possesses 2 years of experience in corporate communication and public relations, experience in partnership and collaboration development, and experience in business development, project management, and community-based empowerment programs.",
    gpa: "3.79",
    experienceYears: "2+ YRS",
    university: "Universitas Brawijaya",
    degree: "Business Administration (GPA 3.79)",
    graduationPeriod: "Aug 2023 - Mar 2026",
    status: "Open for Strategic PR & Corp Comms Roles",
    location: "Depok, Indonesia",
    socials: {
      email: "ferdiantrikusuma002@gmail.com",
      linkedin: "https://www.linkedin.com/in/ferdian-trikusuma-824484289/",
      instagram: "https://instagram.com/ferdiantrikusuma",
      whatsapp: "https://wa.me/628887178973",
      whatsappRaw: "08887178973",
    },
    relevantCourses: [
      "Entrepreneurship",
      "Digital Public Relations",
      "Social Media Marketing",
      "Business Communication",
      "Integrated Marketing Communications",
      "Digital Business Startup",
      "Business Law",
      "Customer Relationship Management",
      "Business Creativity & Innovation",
      "Creative Design",
      "MICE Management",
      "Industrial Relations",
      "Data Visualization",
      "Business Statistics",
    ],
  },
  stats: [
    { label: "PR & Corp Comms", value: "2+ Yrs", icon: "badge" },
    { label: "GPA Cum Laude", value: "3.79", icon: "school" },
    { label: "Strategic Partnerships", value: "100+", icon: "handshake" },
    { label: "IG Engagement Surge", value: "+60%", icon: "trending_up" },
    { label: "Articles Published", value: "300+", icon: "article" },
    { label: "Competition Awards", value: "25+", icon: "award" },
  ],
  experiences: [
    {
      company: "PT Infomedia Nusantara (Telkom Group)",
      role: "Corporate Communication",
      period: "Sep 2026 - Present",
      badge: "TELKOM GROUP",
      logoUrl: "/logos/infomedia.png",
      themeColor: "blue",
      tag: "BOD Protocol & Media Relations",
      scope: "Scope: BOD Protocol Execution & Media Intel",
      starburstText: "TELKOM",
      starburstSubtext: "GROUP",
      barcode: "INFOMEDIA-2026",
      highlights: [
        "In Corporate Communications, I spearheaded the end-to-end execution and photography documentation for corporate events and official Board of Directors' agendas, ensuring seamless protocol standards. Beyond event management, I led social media content strategy for @livinginfomedia, curated internal corporate news to strengthen employee alignment, and handled daily media monitoring alongside media relations to safeguard brand reputation and external visibility.",
      ],
      evidence: [
        {
          id: "info-1",
          title: "Analisis Socmed Audit Infomedia",
          type: "pdf",
          url: "/evidence/infomedia/analisis-socmed-audit.pdf",
          tag: "Social Media Audit Report",
          caption: "Comprehensive performance audit report analyzing @livinginfomedia social channels, content engagement, and digital corporate communication strategy.",
          date: "Nov 2026",
        },
        {
          id: "info-2",
          title: "Media Monitoring Infomedia 2026",
          type: "pdf",
          url: "/evidence/infomedia/media-monitoring-infomedia.pdf",
          tag: "Corporate Media Intelligence",
          caption: "Daily media monitoring intel and sentiment analysis tracking public perceptions, Telkom Group news, and proactive crisis prevention.",
          date: "Oct 2026",
        },
        {
          id: "info-3",
          title: "I-Magz November Edition",
          type: "image",
          url: "/evidence/infomedia/i-magz-november.png",
          tag: "Internal Magazine",
          caption: "Official internal corporate magazine cover and editorial spread covering Infomedia employee excellence and corporate culture.",
          date: "Nov 2026",
        },
        {
          id: "info-4",
          title: "I-Magz Oktober Edition",
          type: "image",
          url: "/evidence/infomedia/i-magz-oktober.png",
          tag: "Internal Magazine",
          caption: "Corporate communications newsletter layout and strategic announcements for Infomedia corporate workforce.",
          date: "Oct 2026",
        },
      ],
    },
    {
      company: "PT Kusut Jadi Runtut (Runtut Media)",
      role: "Strategic Digital Communication",
      period: "Mar 2026 - Jul 2026",
      badge: "RUNTUT MEDIA",
      logoUrl: "/logos/runtut.png",
      themeColor: "yellow",
      tag: "Audience Growth & Partnerships",
      scope: "Scale: 120 Cities across 15 Provinces",
      starburstText: "+60%",
      starburstSubtext: "ENGAGEMENT",
      barcode: "RUNTUT-300ART",
      metrics: [
        { label: "IG Engagement Surge", value: "+60%" },
        { label: "Territory Reach", value: "120 Cities / 15 Prov." },
      ],
      highlights: [
        "As Strategic Digital Communication at Runtut Media, I drove brand visibility and audience growth through impactful digital storytelling—sparking a 60% surge in Instagram engagement and expanding website readership across 15 provinces and 120 cities/regencies. I also built 100+ strategic partnerships with universities, organizations, and communities, while streamlining end-to-end editorial coordination to successfully publish 300+ community service and KKN articles.",
      ],
      evidence: [],
    },
    {
      company: "PT Kereta Cepat Indonesia China (KCIC Whoosh)",
      role: "Corporate Communication",
      period: "Sep 2025 - Des 2025",
      badge: "WHOOSH EXPRESS",
      logoUrl: "/logos/whoosh.png",
      secondaryLogoUrl: "/logos/kcic.png",
      themeColor: "red",
      tag: "Sentiment Analysis & Protocol",
      scope: "Scope: Real-Time Sentiment & Stakeholder Visits",
      starburstText: "350",
      starburstSubtext: "KM/H WHOOSH",
      barcode: "KCIC-WHOOSH-001",
      highlights: [
        "Driving data-informed communication strategies, I conducted daily media monitoring and public sentiment analysis to support proactive issue management. Beyond insights, I produced digital campaign materials across official channels and served as an event photographer—documenting major corporate functions and high-level visits from government representatives and key stakeholders.",
      ],
      evidence: [
        {
          id: "kcic-1",
          title: "Official KCIC Internship Certificate",
          type: "image",
          url: "/evidence/kcic/sertifikat-magang-kcic.jpg",
          tag: "Verified Certificate",
          caption: "Certified Corporate Communications internship completion issued by PT Kereta Cepat Indonesia China (KCIC Whoosh).",
          date: "Dec 2025",
        },
        {
          id: "kcic-2",
          title: "Event Photography & Protocol Field Coverage (1)",
          type: "image",
          url: "/evidence/kcic/portofolio-kcic-1.jpg",
          tag: "VIP Protocol & Photojournalism",
          caption: "Stationary photojournalism and executive protocol management during high-speed railway operation events.",
          date: "Nov 2025",
        },
        {
          id: "kcic-3",
          title: "Stakeholder Delegation & Station Hub Coverage (2)",
          type: "image",
          url: "/evidence/kcic/portofolio-kcic-2.jpg",
          tag: "VIP Protocol & Photojournalism",
          caption: "High-level delegation documentation and corporate communications protocol execution across Whoosh stations.",
          date: "Oct 2025",
        },
        {
          id: "kcic-4",
          title: "Media Production & Digital Assets (3)",
          type: "image",
          url: "/evidence/kcic/portofolio-kcic-3.jpg",
          tag: "Media Production",
          caption: "Visual campaign collateral and brand asset production for Whoosh digital media channels.",
          date: "Oct 2025",
        },
      ],
    },
    {
      company: "Universitas Brawijaya",
      role: "Public Relations",
      period: "Mar 2025 - Mar 2026",
      badge: "BRAWIJAYA PR",
      logoUrl: "/logos/humas-ub.png",
      themeColor: "indigo",
      tag: "100+ News Articles & Media Delegations",
      scope: "Scope: Official Campus PR & National Awards",
      starburstText: "100+",
      starburstSubtext: "NEWS ARTICLES",
      barcode: "UB-PR-NEWS-100",
      highlights: [
        "Amplifying institutional visibility across digital platforms, I authored and published 100+ news articles—producing up to 2 stories per day covering university milestones, academic achievements, and student initiatives. Alongside serving as a campus event photographer, I represented the institution as a delegate at the CNN Indonesia Awards 2026 and supported the execution of official university agendas in Jakarta to strengthen public engagement.",
      ],
      evidence: [
        {
          id: "ub-1",
          title: "Press Doorstop Session with University Leadership",
          type: "image",
          url: "/evidence/humas-ub/door-stop-jurnalis-1.jpg",
          tag: "Media Relations",
          caption: "Coordinating media doorstop interviews and official statements between institutional leadership and accredited journalists.",
          date: "Jan 2026",
        },
        {
          id: "ub-2",
          title: "Journalist Delegation & Media Coordination",
          type: "image",
          url: "/evidence/humas-ub/door-stop-jurnalis-2.jpg",
          tag: "Press Relations",
          caption: "Direct media assistance and broadcast press conferences on Universitas Brawijaya strategic milestones.",
          date: "Nov 2025",
        },
        {
          id: "ub-3",
          title: "Official Campus Journalism & Media Release",
          type: "image",
          url: "/evidence/humas-ub/liputan-humas-ub.jpg",
          tag: "News Journalism",
          caption: "Live field reporting and publication of daily campus achievements across Universitas Brawijaya official portal.",
          date: "Aug 2025",
        },
        {
          id: "ub-4",
          title: "Journalism & Executive Protocol Workshop RSUB",
          type: "image",
          url: "/evidence/humas-ub/foto-training-rsub.jpg",
          tag: "Training Workshop",
          caption: "Delivering public relations and hospital protocol communications training at Rumah Sakit Universitas Brawijaya.",
          date: "Sep 2025",
        },
      ],
    },
    {
      company: "PT Startoops Edupreneur Indonesia",
      role: "Strategic Partnership",
      period: "Aug 2023 - Mar 2025",
      badge: "STARTOOPS",
      logoUrl: "/logos/startoops.png",
      themeColor: "emerald",
      tag: "1,050+ Applicants & Kemendikbud",
      scope: "Scope: Youth Ecosystem & BIM Mentoring",
      starburstText: "1,050+",
      starburstSubtext: "APPLICANTS",
      barcode: "STARTOOPS-BIM-3",
      highlights: [
        "Bridging multi-sector collaborations to drive youth and educational initiatives, I established partnerships with more than 100 communities, campuses, and companies. This ecosystem powered our Internship Batch 4 recruitment campaign to reach 1,050+ applicants across Indonesia, alongside my role as a program facilitator in partnership with Kemendikbudristek to mentor scholars under Beasiswa Indonesia Maju (BIM) Batch 3.",
      ],
      evidence: [],
    },
  ] as Experience[],
  leadership: [
    {
      role: "Leader - Komunitas Narasi Jawa Timur",
      organization: "Narasi.tv (Najwa Shihab)",
      period: "May 2023 - Dec 2025",
      impactBadge: "50+ UGC Creators & 85+ Communities",
      starburstText: "NARASI",
      starburstSubtext: "TV JATIM",
      barcode: "NARASI-JATIM-85",
      description:
        "I spearheaded regional event execution, community partnerships, and regional representation for Narasi TV across East Java. My experience includes managing flagship events such as Generasi Happy Hutchison 3 Indonesia x Narasi.tv (2023) and Generasi Campus Grab x Narasi.tv in Malang (2024) and Surabaya (2025), alongside leading 50+ local content creators as UGC Lead. As PIC of Community Hub Malang, I also built and managed collaborations with 85+ communities to strengthen local engagement, before representing Komunitas Narasi Jawa Timur at Belajaraya Semua Murid Semua Guru (2026).",
      photos: [
        { url: "/evidence/community/narasi/narasi-1.jpg", caption: "Komunitas Narasi Jawa Timur Field Documentation (1)" },
        { url: "/evidence/community/narasi/narasi-2.jpg", caption: "Komunitas Narasi Jawa Timur Field Documentation (2)" },
        { url: "/evidence/community/narasi/narasi-3.jpg", caption: "Komunitas Narasi Jawa Timur Field Documentation (3)" },
        { url: "/evidence/community/narasi/narasi-4.jpg", caption: "Komunitas Narasi Jawa Timur Field Documentation (4)" },
        { url: "/evidence/community/narasi/narasi-5.jpg", caption: "Komunitas Narasi Jawa Timur Field Documentation (5)" },
        { url: "/evidence/community/narasi/narasi-6.jpg", caption: "Komunitas Narasi Jawa Timur Field Documentation (6)" },
        { url: "/evidence/community/narasi/narasi-7.jpg", caption: "Komunitas Narasi Jawa Timur Field Documentation (7)" },
        { url: "/evidence/community/narasi/narasi-8.jpg", caption: "Komunitas Narasi Jawa Timur Field Documentation (8)" },
        { url: "/evidence/community/narasi/narasi-9.jpg", caption: "Komunitas Narasi Jawa Timur Field Documentation (9)" },
        { url: "/evidence/community/narasi/narasi-10.jpg", caption: "Komunitas Narasi Jawa Timur Field Documentation (10)" },
        { url: "/evidence/community/narasi/narasi-11.jpg", caption: "Komunitas Narasi Jawa Timur Field Documentation (11)" },
      ],
    },
    {
      role: "Project Officer - Networking Department",
      organization: "UKM Mahasiswa Wirausaha Universitas Brawijaya",
      period: "Jan 2024 - Des 2024",
      impactBadge: "50+ Investors & 30+ Incubators",
      starburstText: "INVEST",
      starburstSubtext: "INCUBATOR",
      barcode: "MW-INVEST-50",
      description:
        "Led the Investor and Business Incubator Connection program as Project Officer—bridging strategic access between 50+ investors and 30+ business incubators to empower emerging entrepreneurs.",
      photos: [
        { url: "/evidence/community/networking/networking-1.jpg", caption: "Networking Department Investor & Incubator Connection (1)" },
        { url: "/evidence/community/networking/networking-2.jpg", caption: "Networking Department Investor & Incubator Connection (2)" },
      ],
    },
    {
      role: "Vice Project Officer Funding",
      organization: "Brawijaya Entrepreneur Festival 2024",
      period: "2024",
      impactBadge: "IDR 90M+ Raised & 32+ Brand Partners",
      starburstText: "90M+",
      starburstSubtext: "SPONSORSHIP",
      barcode: "BEF-2024-FUND",
      description:
        "Led the funding strategy as Vice Project Officer for the Brawijaya Entrepreneur Festival—successfully raising over IDR 90 million in sponsorships and building strategic partnerships with more than 32 brands and institutions. ",
      photos: [
        { url: "/evidence/community/bef/bef-1.jpg", caption: "Brawijaya Entrepreneur Festival 2024 Sponsorship & Funding Team" },
      ],
    },
  ] as Leadership[],
  publications: [
    {
      title: "Implementation of PT Wiramuda Karyausaha Indonesia's CSR Program 'Starpreneur EduSchool'",
      publisher: "Youth Empowerment & Corporate Social Impact Study",
      year: "2025",
      category: "CSR Case Study",
      starburstText: "CSR",
      starburstSubtext: "EDUSCHOOL",
      barcode: "CSR-WIRAMUDA-01",
      description:
        "Focusing on youth empowerment and corporate social impact, this study examines the implementation of PT Wiramuda Karyausaha Indonesia’s flagship CSR initiative, Starpreneur EduSchool. The research evaluates how structured entrepreneurial education and mentorship programs influence mindset shifts and spark business interest among high school students, demonstrating the vital role of corporate-school partnerships in nurturing future young entrepreneurs.",
      attachments: [
        {
          id: "csr-thesis-1",
          title: "Tugas Akhir Ferdian Trikusuma (Final)",
          type: "pdf",
          url: "/evidence/csr/tugas-akhir-ferdian-final.pdf",
          tag: "Final Research & CSR Thesis",
        },
      ],
    },
    {
      title: "Sagantara: An RPG-Based Learning Medium for Indonesian History",
      publisher: "Gamified Educational Media Project",
      year: "2024",
      category: "Gamified EdTech",
      starburstText: "RPG",
      starburstSubtext: "HISTORY",
      barcode: "SAGANTARA-RPG-02",
      description:
        "Sagantara is an interactive Role-Playing Game (RPG) designed to transform Indonesian history education into an engaging, story-driven adventure for students. Combining historical accuracy with gamified mechanics, this project addresses low student engagement in traditional history lessons by allowing learners to explore Nusantara’s heritage firsthand—successfully implemented across schools in East Java to foster cultural literacy and active learning.",
      attachments: [
        {
          id: "sagantara-video-1",
          title: "Sagantara Gameplay Preview",
          type: "video",
          url: "/evidence/sagantara/video-gameplay.mp4",
          posterUrl: "/evidence/sagantara/video-poster.jpg",
          tag: "RPG Gameplay Recording",
        },
        {
          id: "sagantara-pdf-1",
          title: "Storyboard Sagantara",
          type: "pdf",
          url: "/evidence/sagantara/storyboard-sagantara.pdf",
          tag: "Game Design Storyboard",
        },
      ],
    },
    {
      title: "Doomscrolling and Digital Social Interaction: Exploring Gen Z's e-WOM on Instagram @folkative",
      publisher: "Digital Media & Brand Communication Research",
      year: "2025",
      category: "Research Paper",
      starburstText: "GEN-Z",
      starburstSubtext: "FOLKATIVE",
      barcode: "EWOM-FOLKATIVE-03",
      description:
        "This research investigates the behavioral link between doomscrolling habits and electronic Word-of-Mouth (e-WOM) engagement among Gen Z on Instagram, using @folkative as a case study. By examining how young audiences consume, process, and react to fast-paced digital news, this study uncovers the psychological and social triggers that turn passive scrolling into active online discussions—offering actionable insights for digital media and brand communication strategies.",
    },
    {
      title: "Evaluation of PT Duta Merpati Indonesia's CSR Program Using Creating Shared Value (CSV) Framework",
      publisher: "Sustainable Business & Social Impact Review",
      year: "2025",
      category: "CSV Framework",
      starburstText: "CSV",
      starburstSubtext: "FRAMEWORK",
      barcode: "CSV-MERPATI-04",
      description:
        "This study evaluates the effectiveness and long-term impact of PT Duta Merpati Indonesia’s Corporate Social Responsibility (CSR) initiatives through the lens of the Creating Shared Value (CSV) framework. Moving beyond traditional philanthropic metrics, the analysis assesses how well the company aligns social empowerment with sustainable business growth, providing strategic recommendations to maximize both community welfare and corporate value.",
    },
  ] as Publication[],
  certifications: [
    {
      title: "Certified BNSP Digital Marketing",
      issuer: "LSP DIKTEKINDO - Badan Nasional Sertifikasi Profesi (BNSP)",
      date: "2024",
      credentialId: "BNSP-DM-DIKTEK",
      type: "National Competency License",
      badgeIcon: "star",
      starburstText: "BNSP",
      starburstSubtext: "DIGITAL MKT",
      description:
        "National professional competency certification under BNSP standards covering digital marketing strategy, corporate branding, content optimization, and performance campaign analysis.",
      pdfUrl: "/evidence/certifications/bnsp-digital-marketing.pdf",
    },
    {
      title: "Microsoft Office Desktop Application",
      issuer: "Microsoft Learning Partner",
      date: "2023",
      credentialId: "MSFT-OFFICE-UB",
      type: "Executive Productivity",
      badgeIcon: "workspace_premium",
      starburstText: "MSFT",
      starburstSubtext: "DESKTOP PRO",
      description:
        "Official technical proficiency certification in Word, Excel, and PowerPoint for structured analytical data reporting, corporate executive documentation, and boardroom presentations.",
      pdfUrl: "/evidence/certifications/microsoft-office-desktop.pdf",
    },
    {
      title: "AI Ignition Training",
      issuer: "Google.org & Asian Development Bank (ADB)",
      date: "2024",
      credentialId: "GOOGLE-ADB-AI",
      type: "AI & Workflow Optimization",
      badgeIcon: "analytics",
      starburstText: "GOOGLE",
      starburstSubtext: "ADB AI",
      description:
        "2-month intensive AI residency with Google.org and the Asian Development Bank covering foundational machine intelligence, practical generative AI deployment, and strategic workflow automation.",
      pdfUrl: "/evidence/certifications/ai-ignition-training.pdf",
    },
  ] as Certification[],
  awards: [
    {
      title: "Top 10 The Most Outstanding Student LLDikti VII (East Java) Diploma",
      organization: "LLDikti Wilayah VII Jawa Timur",
      year: "2025",
      category: "Regional Mawapres",
      highlight: "Recognized among the Top 10 Outstanding Students in the Vocational Category across East Java Province.",
      attachments: [
        {
          id: "pilmapres-wilayah-foto",
          title: "Dokumentasi Pilmapres Wilayah LLDikti VII",
          type: "image",
          url: "/evidence/awards/pilmapres-wilayah/foto-pilmapres-wilayah.jpg",
        },
        {
          id: "pilmapres-wilayah-surat",
          title: "Surat Pengantar Delegasi Universitas Brawijaya 2025",
          type: "pdf",
          url: "/evidence/awards/pilmapres-wilayah/surat-delegasi-pilmapres-wilayah.pdf",
        },
      ],
    },
    {
      title: "The Most Outstanding Student Diploma Program Universitas Brawijaya",
      organization: "Universitas Brawijaya",
      year: "2025",
      category: "University Mawapres",
      highlight: "1st Place Winner (Mawapres) Diploma Program Universitas Brawijaya 2025 across all vocational disciplines.",
      attachments: [
        {
          id: "pilmapres-ub-foto",
          title: "Foto Juara Pilmapres UB 2025",
          type: "image",
          url: "/evidence/awards/pilmapres-ub/foto-juara-pilmapres-ub.jpg",
        },
        {
          id: "pilmapres-ub-cert-img",
          title: "Sertifikat Pilmapres UB Ferdian Trikusuma",
          type: "image",
          url: "/evidence/awards/pilmapres-ub/sertifikat-pilmapres-ub.jpg",
        },
        {
          id: "pilmapres-ub-cert-pdf",
          title: "Sertifikat Resmi Pilmapres UB (PDF)",
          type: "pdf",
          url: "/evidence/awards/pilmapres-ub/sertifikat-pilmapres-ub.pdf",
        },
      ],
    },
    {
      title: "Top 5 Olimpiade Vokasi Indonesia (OLIVIA)",
      organization: "Forum Pendidikan Tinggi Vokasi Indonesia (FPTVI)",
      year: "2024",
      category: "National Competition",
      highlight: "Top 5 Finalist in National Innovation Competition among vocational universities across Indonesia.",
      attachments: [
        {
          id: "olivia-2024-pdf",
          title: "Sertifikat Juara OLIVIA 2024",
          type: "pdf",
          url: "/evidence/awards/olivia-2024/sertifikat-juara-olivia-2024.pdf",
        },
      ],
    },
    {
      title: "25+ National & International Business Plan Awards",
      organization: "Various National & International Universities / Institutions",
      year: "2023 - 2025",
      category: "Innovation & Business",
      highlight: "Secured over 25 championship trophies and top honors in collegiate business planning and innovation contests.",
      attachments: [
        {
          id: "bpc-expose-tourism",
          title: "Juara 2 International Expose Tourism 2024",
          type: "image",
          url: "/evidence/awards/lomba-bpc/juara-2-expose-tourism-2024.png",
        },
        {
          id: "bpc-nbpc-uinsa",
          title: "Juara 2 NBPC UINSA",
          type: "image",
          url: "/evidence/awards/lomba-bpc/juara-2-nbpc-uinsa.jpg",
        },
        {
          id: "bpc-juara-1",
          title: "Juara 1 Business Plan Competition",
          type: "pdf",
          url: "/evidence/awards/lomba-bpc/juara-1-bpc.pdf",
        },
        {
          id: "bpc-aeconfest",
          title: "Juara 1 Business Plan Competition AECONFEST",
          type: "pdf",
          url: "/evidence/awards/lomba-bpc/juara-1-bpc-aeconfest.pdf",
        },
      ],
    },
    {
      title: "IDR 75+ Million Secured in Business Funding",
      organization: "Competitions, Grants, and Innovation Programs",
      year: "2023 - 2025",
      category: "Grants & Funding",
      highlight: "Raised and attracted over IDR 75 Million in venture grants and competition prize funding for enterprise projects.",
    },
    {
      title: "Judge in 10+ National Business Competitions",
      organization: "National Business Plan & Business Model Canvas (BMC) Events",
      year: "2024 - 2025",
      category: "Jury & Adjudication",
      highlight: "Invited as an official jury member and pitch adjudicator in 10+ national BMC and business plan competitions.",
      attachments: [
        {
          id: "juri-siplation",
          title: "Sertifikat Juri SIPLATION",
          type: "pdf",
          url: "/evidence/awards/juri-bpc/sertifikat-juri-siplation.pdf",
        },
        {
          id: "juri-ugm",
          title: "Sertifikat Juri UGM",
          type: "pdf",
          url: "/evidence/awards/juri-bpc/sertifikat-juri-ugm.pdf",
        },
      ],
    },
    {
      title: "Speaker at 15+ Seminars & Workshops",
      organization: "National Universities, Youth Hubs & Webinars",
      year: "2023 - 2025",
      category: "Public Speaking",
      highlight: "Delivered keynote addresses and training sessions across 15+ university forums, youth webinars, and business workshops.",
    },
  ] as AwardItem[],
  skillRows: {
    strategy: [
      { letter: "C", name: "Corporate Communications", tag: "Reputation Guard", color: "bg-red-500", shadowColor: "#991B1B" },
      { letter: "P", name: "Public Relations", tag: "Strategic Engagement", color: "bg-yellow-400", shadowColor: "#854D0E" },
      { letter: "B", name: "BOD Protocol Management", tag: "VIP Executive Agendas", color: "bg-sky-400", shadowColor: "#0369A1" },
      { letter: "S", name: "Stakeholder Relations", tag: "Cross-Sector Alliances", color: "bg-amber-400", shadowColor: "#B45309" },
      { letter: "C", name: "CSR & ESG Initiatives", tag: "Sustainable Value", color: "bg-emerald-500", shadowColor: "#047857" },
      { letter: "E", name: "Community Empowerment", tag: "Grassroots Impact", color: "bg-indigo-500", shadowColor: "#4338CA" },
    ],
    execution: [
      { letter: "N", name: "News Writing & Journalism", tag: "100+ Published Articles", color: "bg-emerald-500", shadowColor: "#047857" },
      { letter: "M", name: "Media Relations & Briefings", tag: "National Media Tier 1", color: "bg-indigo-500", shadowColor: "#3730A3" },
      { letter: "B", name: "Brand & Content Strategy", tag: "@livinginfomedia", color: "bg-rose-500", shadowColor: "#9F1239" },
      { letter: "P", name: "Partnership Management", tag: "100+ Strategic MoUs", color: "bg-teal-500", shadowColor: "#0F766E" },
      { letter: "E", name: "Event & MICE Management", tag: "Large-Scale Flagship", color: "bg-blue-500", shadowColor: "#1D4ED8" },
      { letter: "P", name: "Photography & Videography", tag: "Official Protocol Capture", color: "bg-orange-500", shadowColor: "#C2410C" },
    ],
    media: [
      { letter: "S", name: "Sentiment Analysis", tag: "Real-Time 24/7 Monitoring", color: "bg-blue-500", shadowColor: "#1E40AF" },
      { letter: "D", name: "Digital Campaign Strategy", tag: "+60% Engagement Surge", color: "bg-amber-500", shadowColor: "#92400E" },
      { letter: "P", name: "Public Speaking", tag: "15+ Seminars & Webinars", color: "bg-cyan-500", shadowColor: "#0E7490" },
      { letter: "N", name: "High-Stake Negotiation", tag: "Multi-Sector Deals", color: "bg-purple-500", shadowColor: "#6B21A8" },
      { letter: "B", name: "Business Project Management", tag: "Agile Development", color: "bg-red-500", shadowColor: "#991B1B" },
      { letter: "D", name: "Data Visualization & Metrics", tag: "Insight-Driven Decisions", color: "bg-lime-500", shadowColor: "#4D7C0F" },
    ],
  },
  quotes: {
    woody: [
      "Reach for the corporate sky! You've got a friend in PR!",
      "There's a snake in my boot... but not in our media strategy!",
      "Someone's poisoned the waterhole! Time for proactive crisis communications!",
      "Yee-haw! That's 100+ partnerships signed and delivered across 15 provinces!",
    ],
    buzz: [
      "To infinity and corporate visibility beyond!",
      "Buzz Lightyear at your PR service! Star Command confirms +60% engagement surge!",
      "Laser calibrated: Media sentiment analysis scoring positive across all sectors!",
      "This isn't just flying, it's public relations with style!",
    ],
  },
};
