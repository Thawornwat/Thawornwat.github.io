export interface ProjectItem {
  title: string;
  role: string;
  description: string;
  tags: string[];
  url?: string;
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

export const profile: ProfileData = {
  name: "ถาวรวัฒน์ ปักษี",
  studentId: "67040249126",
  headline: "นักศึกษาวิทยาการคอมพิวเตอร์ | Software, Web & Mobile Development",
  avatarSrc: "/images/profile.jpg",
  year: "นักศึกษาชั้นปีที่ 3",
  interests: ["Web Development", "Mobile App (Android)", "Database & Dashboard", "Algorithms"],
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
    {
      name: "การบริหารเวลาและการประเมินงาน",
    },
    {
      name: "ความยืดหยุ่นและการเรียนรู้อย่างต่อเนื่อง",
    },
    {
      name: "ความเห็นอกเห็นใจผู้อื่น",
    },
  ],
  projects: [
    {
      title: "เว็บไซต์ซื้อขาย PC Handheld",
      role: "ผู้พัฒนาเว็บแอปพลิเคชันและฐานข้อมูล",
      description:
        "แพลตฟอร์มเว็บสำหรับการซื้อขายเครื่อง PC Handheld พัฒนาส่วนหน้าด้วย TypeScript, Angular, React, Next.js และ CSS พร้อมระบบจัดเก็บและจัดการข้อมูลด้วย SQL",
      tags: ["TypeScript", "Angular", "React", "Next.js", "CSS", "SQL"],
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
  contact: {
    email: "67040249126@udru.ac.th",
    phone: "0929897843",
    githubUrl: "https://github.com/Thawornwat",
    githubLabel: "Thawornwat",
    instagramUrl: "https://www.instagram.com/antoinenue/",
    instagramHandle: "@antoinenue",
    facebookUrl: "https://www.facebook.com/thawornwat.paksee/",
    facebookLabel: "Thawornwat Paksee",
  },
  copyrightYear: "2567–2569",
};
