export type Locale = "th" | "en";

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  description: string;
  tags: string[];
  url?: string;
  imageSrc?: string;
  highlights: string[];
  architecture: {
    frontend: string;
    database: string;
  };
  sqlPreview: string;
}

export interface HardSkillGroup {
  category: string;
  items: string[];
}

export interface SoftSkillItem {
  name: string;
  detail?: string;
}

export interface ActivityItem {
  title: string;
  period?: string;
  detail?: string;
}

export interface ProfileData {
  name: string;
  studentId: string;
  headline: string;
  typingRoles: string[];
  avatarSrc: string;
  year: string;
  interests: string[];
  goals: string[];
  hardSkillGroups: HardSkillGroup[];
  softSkills: SoftSkillItem[];
  projects: ProjectItem[];
  education: {
    degree: string;
    institution: string;
    faculty: string;
    major: string;
    gpa?: string;
  };
  activities: ActivityItem[];
  contact: {
    email: string;
    phone: string;
    githubUrl: string;
    githubLabel: string;
    instagramUrl: string;
    instagramHandle: string;
    facebookUrl: string;
    facebookLabel: string;
  };
  copyrightYear: string;
}

export interface UIStrings {
  nav: {
    introduction: string;
    goals: string;
    skills: string;
    portfolio: string;
    education: string;
    activities: string;
    contact: string;
  };
  hero: {
    facultyLabel: string;
    majorLabel: string;
    interestsTitle: string;
    contactCta: string;
    portfolioCta: string;
    rolePrefix: string;
  };
  terminal: {
    title: string;
    subtitle: string;
    placeholder: string;
    hint: string;
    welcome: string;
    unknownPrefix: string;
  };
  sections: {
    goalsTitle: string;
    skillsTitle: string;
    hardSkillsTitle: string;
    hardSkillsHint: string;
    softSkillsTitle: string;
    portfolioTitle: string;
    educationTitle: string;
    activitiesTitle: string;
    contactTitle: string;
  };
  project: {
    roleLabel: string;
    viewDetails: string;
    visitSite: string;
    close: string;
    overview: string;
    highlights: string;
    architecture: string;
    frontendLabel: string;
    databaseLabel: string;
    tabOverview: string;
    tabDatabase: string;
  };
  educationLabels: {
    institution: string;
    faculty: string;
    major: string;
    gpa: string;
  };
  contactLabels: {
    email: string;
    phone: string;
    copy: string;
    copied: string;
    toastPrefix: string;
  };
  backToTop: string;
}

const SHARED_CONTACT = {
  email: "67040249126@udru.ac.th",
  phone: "0929897843",
  githubUrl: "https://github.com/Thawornwat",
  githubLabel: "Thawornwat",
  instagramUrl: "https://www.instagram.com/antoinenue/",
  instagramHandle: "@antoinenue",
  facebookUrl: "https://www.facebook.com/thawornwat.paksee/",
  facebookLabel: "Thawornwat Paksee",
};

const SHARED_SQL_PREVIEW = `CREATE TABLE handhelds (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  model_name  VARCHAR(120) NOT NULL,
  brand       VARCHAR(60)  NOT NULL,
  cpu_gpu     VARCHAR(100) NOT NULL,
  ram_storage VARCHAR(80)  NOT NULL,
  price_thb   DECIMAL(10,2) NOT NULL,
  stock_qty   INT DEFAULT 0
);

CREATE TABLE orders (
  order_id    INT PRIMARY KEY AUTO_INCREMENT,
  handheld_id INT REFERENCES handhelds(id),
  buyer_name  VARCHAR(120) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  status      VARCHAR(30) DEFAULT 'pending',
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`;

export const profiles: Record<Locale, ProfileData> = {
  th: {
    name: "ถาวรวัฒน์ ปักษี",
    studentId: "67040249126",
    headline: "นักศึกษาวิทยาการคอมพิวเตอร์",
    typingRoles: [
      "Web Developer (Angular / React / Next.js)",
      "Mobile App Developer (Android Studio)",
      "Database & Dashboard Management",
      "Problem Solver & Fast Learner",
    ],
    avatarSrc: "/images/profile.jpg",
    year: "นักศึกษาชั้นปีที่ 3",
    interests: [
      "Web Development",
      "Mobile App (Android)",
      "Database & Dashboard",
      "Algorithms",
    ],
    goals: [
      "มีความสามารถในการเรียนรู้เทคโนโลยีใหม่ และปรับตัวเข้ากับการเปลี่ยนแปลงของเทคโนโลยีได้ดี",
      "มีทักษะการวิเคราะห์และแก้ไขปัญหาทางเทคนิคได้อย่างรวดเร็วและเป็นระบบ",
    ],
    hardSkillGroups: [
      {
        category: "การเขียนภาษาคอมพิวเตอร์",
        items: ["Python", "TypeScript", "C++", "PHP", "C"],
      },
      {
        category: "Database & Dashboard",
        items: ["SQL", "การจัดการ Database", "การจัดการ Dashboard"],
      },
      {
        category: "การเขียนเว็บไซต์ & Framework",
        items: ["HTML", "CSS", "JavaScript", "Angular", "React", "Next.js"],
      },
      {
        category: "Mobile Application",
        items: ["Android Studio"],
      },
    ],
    softSkills: [
      { name: "การบริหารเวลาและการประเมินงาน" },
      { name: "ความยืดหยุ่นและการเรียนรู้อย่างต่อเนื่อง" },
      { name: "ความเห็นอกเห็นใจผู้อื่น" },
    ],
    projects: [
      {
        id: "pc-handheld-store",
        title: "CYBERDECK — เว็บไซต์ซื้อขาย PC Handheld",
        role: "ผู้พัฒนาเว็บแอปพลิเคชันและฐานข้อมูล",
        description:
          "แพลตฟอร์มเว็บ CYBERDECK สำหรับซื้อขายเครื่อง PC Handheld Gaming และอุปกรณ์เสริม พัฒนาส่วนหน้าด้วย TypeScript, Angular, React, Next.js และ CSS พร้อมระบบจัดเก็บและจัดการข้อมูลด้วย SQL",
        tags: ["TypeScript", "Angular", "React", "Next.js", "CSS", "SQL"],
        url: "https://cyberdeck-navy.vercel.app/",
        imageSrc: "/images/cyberdeck-preview.png",
        highlights: [
          "แสดงรายการเครื่อง PC Handheld พร้อมข้อมูลสเปก ราคา และดีลลดราคาประจำวัน",
          "มีระบบค้นหา เลือกซื้อตามแบรนด์ และเปรียบเทียบสเปกเครื่องแบบครบครัน",
          "พัฒนา Component ด้วย TypeScript ร่วมกับ Angular, React และ Next.js",
          "จัดโครงสร้างฐานข้อมูลสินค้าและรายการสั่งซื้ออย่างเป็นระบบด้วย SQL",
        ],
        architecture: {
          frontend: "TypeScript, Angular, React, Next.js, CSS",
          database: "SQL (Relational Schema & Inventory Queries)",
        },
        sqlPreview: SHARED_SQL_PREVIEW,
      },
    ],
    education: {
      degree: "วิทยาศาสตรบัณฑิต (กำลังศึกษา)",
      institution: "มหาวิทยาลัยราชภัฏอุดรธานี",
      faculty: "คณะวิทยาศาสตร์",
      major: "สาขาวิชาวิทยาการคอมพิวเตอร์",
      gpa: "3.02",
    },
    activities: [
      {
        title: "นักกีฬาบาสเกตบอลวังแดง",
        period: "ปี 2566",
        detail: "ตัวแทนร่วมแข่งขันกีฬา เสริมสร้างวินัยและการทำงานเป็นทีม",
      },
    ],
    contact: SHARED_CONTACT,
    copyrightYear: "2567–2569",
  },
  en: {
    name: "Thawornwat Paksee",
    studentId: "67040249126",
    headline: "Computer Science Student",
    typingRoles: [
      "Web Developer (Angular / React / Next.js)",
      "Mobile App Developer (Android Studio)",
      "Database & Dashboard Management",
      "Systematic Technical Problem Solver",
    ],
    avatarSrc: "/images/profile.jpg",
    year: "3rd-Year Undergraduate",
    interests: [
      "Web Development",
      "Mobile App (Android)",
      "Database & Dashboard",
      "Algorithms",
    ],
    goals: [
      "Continuously learn emerging technologies and adapt smoothly to rapid industry changes.",
      "Analyze and resolve technical challenges quickly with a systematic engineering mindset.",
    ],
    hardSkillGroups: [
      {
        category: "Programming Languages",
        items: ["Python", "TypeScript", "C++", "PHP", "C"],
      },
      {
        category: "Database & Dashboard",
        items: ["SQL", "Database Management", "Dashboard Management"],
      },
      {
        category: "Web & Frameworks",
        items: ["HTML", "CSS", "JavaScript", "Angular", "React", "Next.js"],
      },
      {
        category: "Mobile Application",
        items: ["Android Studio"],
      },
    ],
    softSkills: [
      { name: "Time Management & Task Estimation" },
      { name: "Adaptability & Continuous Learning" },
      { name: "Empathy & Team Collaboration" },
    ],
    projects: [
      {
        id: "pc-handheld-store",
        title: "CYBERDECK — PC Handheld Marketplace",
        role: "Web Application & Database Developer",
        description:
          "CYBERDECK e-commerce platform for PC Handheld Gaming devices and accessories, built with TypeScript, Angular, React, Next.js, and CSS, backed by SQL data storage.",
        tags: ["TypeScript", "Angular", "React", "Next.js", "CSS", "SQL"],
        url: "https://cyberdeck-navy.vercel.app/",
        imageSrc: "/images/cyberdeck-preview.png",
        highlights: [
          "Product showcase with PC Handheld specs, pricing, and daily deals.",
          "Brand filtering, search, and side-by-side spec comparison.",
          "Modular TypeScript UI built across Angular, React, Next.js, and CSS.",
          "Structured SQL tables managing handheld inventory and purchase orders.",
        ],
        architecture: {
          frontend: "TypeScript, Angular, React, Next.js, CSS",
          database: "SQL (Relational Schema & Inventory Queries)",
        },
        sqlPreview: SHARED_SQL_PREVIEW,
      },
    ],
    education: {
      degree: "Bachelor of Science (In Progress)",
      institution: "Udon Thani Rajabhat University",
      faculty: "Faculty of Science",
      major: "Computer Science",
      gpa: "3.02",
    },
    activities: [
      {
        title: "Wangdaeng Basketball Athlete",
        period: "2023 (B.E. 2566)",
        detail: "Represented the team in competitions, building discipline and teamwork.",
      },
    ],
    contact: SHARED_CONTACT,
    copyrightYear: "2024–2026",
  },
};

export const uiStrings: Record<Locale, UIStrings> = {
  th: {
    nav: {
      introduction: "แนะนำตัว",
      goals: "เป้าหมาย",
      skills: "ทักษะ",
      portfolio: "ผลงาน",
      education: "การศึกษา",
      activities: "กิจกรรม",
      contact: "ติดต่อ",
    },
    hero: {
      facultyLabel: "คณะ / สถาบัน",
      majorLabel: "สาขาวิชา",
      interestsTitle: "ความสนใจเฉพาะทาง",
      contactCta: "ติดต่อฉัน",
      portfolioCta: "ดูผลงาน",
      rolePrefix: "สายงาน:",
    },
    terminal: {
      title: "Interactive Terminal",
      subtitle: "กดเลือกคำสั่ง หรือพิมพ์คำสั่งแล้วกด Enter",
      placeholder: "พิมพ์คำสั่ง เช่น whoami, skills, project, gpa, help...",
      hint: "คำสั่งที่ใช้ได้: whoami, skills, project, gpa, contact, clear",
      welcome: "ยินดีต้อนรับ! ลองกดคำสั่งด้านบนหรือพิมพ์ `help` เพื่อดูข้อมูลโปรไฟล์แบบเทอร์มินัล",
      unknownPrefix: "ไม่พบคำสั่ง",
    },
    sections: {
      goalsTitle: "เป้าหมาย",
      skillsTitle: "ทักษะ",
      hardSkillsTitle: "ทักษะเชิงเทคนิค (Hard Skills)",
      hardSkillsHint: "คลิกที่ทักษะเพื่อดูไอคอนลอย",
      softSkillsTitle: "ทักษะด้านบุคคล (Soft Skills)",
      portfolioTitle: "ผลงานที่ผ่านมา",
      educationTitle: "การศึกษา",
      activitiesTitle: "กิจกรรมและผลงานอื่นๆ",
      contactTitle: "ติดต่อ",
    },
    project: {
      roleLabel: "บทบาท:",
      viewDetails: "ดูรายละเอียดโปรเจกต์",
      visitSite: "เปิดเว็บไซต์จริง",
      close: "ปิดหน้าต่าง",
      overview: "ภาพรวมโปรเจกต์",
      highlights: "ฟีเจอร์และความสามารถหลัก",
      architecture: "โครงสร้างและเทคโนโลยี",
      frontendLabel: "Frontend Stack",
      databaseLabel: "Database",
      tabOverview: "ภาพรวม & ฟีเจอร์",
      tabDatabase: "ตัวอย่างโครงสร้าง SQL",
    },
    educationLabels: {
      institution: "สถาบัน:",
      faculty: "คณะ:",
      major: "สาขา:",
      gpa: "เกรดเฉลี่ย (GPA):",
    },
    contactLabels: {
      email: "Email",
      phone: "เบอร์โทรศัพท์",
      copy: "คัดลอก",
      copied: "คัดลอกแล้ว",
      toastPrefix: "คัดลอกเรียบร้อย:",
    },
    backToTop: "กลับขึ้นด้านบน",
  },
  en: {
    nav: {
      introduction: "About",
      goals: "Goals",
      skills: "Skills",
      portfolio: "Projects",
      education: "Education",
      activities: "Activities",
      contact: "Contact",
    },
    hero: {
      facultyLabel: "Faculty / University",
      majorLabel: "Major",
      interestsTitle: "Specializations",
      contactCta: "Contact Me",
      portfolioCta: "View Projects",
      rolePrefix: "Focus:",
    },
    terminal: {
      title: "Interactive Terminal",
      subtitle: "Click a command chip or type a command and press Enter",
      placeholder: "Type a command: whoami, skills, project, gpa, help...",
      hint: "Available commands: whoami, skills, project, gpa, contact, clear",
      welcome: "Welcome! Click any command above or type `help` to explore my profile.",
      unknownPrefix: "Command not found",
    },
    sections: {
      goalsTitle: "Goals",
      skillsTitle: "Skills",
      hardSkillsTitle: "Technical Skills (Hard Skills)",
      hardSkillsHint: "Click any skill to pop floating icons",
      softSkillsTitle: "Soft Skills",
      portfolioTitle: "Portfolio / Projects",
      educationTitle: "Education",
      activitiesTitle: "Activities & Honors",
      contactTitle: "Contact",
    },
    project: {
      roleLabel: "Role:",
      viewDetails: "Inspect Project Details",
      visitSite: "Visit Live Site",
      close: "Close modal",
      overview: "Project Overview",
      highlights: "Key Features",
      architecture: "Architecture & Tech Stack",
      frontendLabel: "Frontend Stack",
      databaseLabel: "Database",
      tabOverview: "Overview & Features",
      tabDatabase: "SQL Schema Preview",
    },
    educationLabels: {
      institution: "Institution:",
      faculty: "Faculty:",
      major: "Major:",
      gpa: "GPA:",
    },
    contactLabels: {
      email: "Email",
      phone: "Phone",
      copy: "Copy",
      copied: "Copied",
      toastPrefix: "Copied to clipboard:",
    },
    backToTop: "Back to top",
  },
};
