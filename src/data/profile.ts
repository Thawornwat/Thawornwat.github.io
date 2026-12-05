export interface ProjectItem {
  title: string;
  role: string;
  description: string;
  tags: string[];
  url?: string;
}

export interface SoftSkillItem {
  name: string;
  detail: string;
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
  hardSkills: string[];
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
    githubHandle: string;
  };
  copyrightYear: string;
}

export const profile: ProfileData = {
  name: "ถาวรวัฒน์ ปักษี",
  studentId: "67040249126",
  headline: "นักศึกษาวิทยาการคอมพิวเตอร์ | มุ่งมั่นพัฒนาทักษะด้านอัลกอริทึมและซอฟต์แวร์",
  avatarSrc: "/images/profile.png",
  year: "นักศึกษาชั้นปีที่ 2",
  interests: ["Algorithms", "Software Development", "Data Science", "UI/UX Design"],
  goals: [
    "มุ่งเน้นการเรียนรู้และฝึกฝนการออกแบบและเขียนอัลกอริทึมอย่างเป็นระบบ",
    "พัฒนาทักษะการสร้างเว็บแอปพลิเคชันด้วยเทคโนโลยีสมัยใหม่ เช่น React และ Next.js",
  ],
  hardSkills: ["Python", "HTML", "CSS", "React", "Next.js", "Visual Studio Code"],
  softSkills: [
    {
      name: "การสื่อสาร",
      detail: "สามารถอธิบายและนำเสนอข้อมูลทางเทคนิคที่ซับซ้อนให้เข้าใจได้ง่าย",
    },
    {
      name: "การทำงานเป็นทีม",
      detail: "มีส่วนร่วมในการระดมความคิด แก้ปัญหา และสร้างบรรยากาศการทำงานร่วมกันที่ดี",
    },
  ],
  projects: [
    {
      title: "[ชื่อโปรเจกต์/ผลงานชิ้นที่ 1]",
      role: "[ระบุบทบาทของคุณในโปรเจกต์]",
      description: "[คำอธิบายสั้นๆ ว่าโปรเจกต์นี้เกี่ยวกับอะไร และใช้ทักษะหรือเครื่องมือใดบ้าง]",
      tags: ["HTML", "CSS", "Python"],
    },
    {
      title: "[ชื่อโปรเจกต์/ผลงานชิ้นที่ 2]",
      role: "[ระบุบทบาทของคุณในโปรเจกต์]",
      description: "[เพิ่มรายละเอียดผลงานชิ้นที่ 2 ของคุณใน src/data/profile.ts]",
      tags: ["React", "Next.js"],
    },
  ],
  education: {
    degree: "วิทยาศาสตรบัณฑิต (กำลังศึกษา)",
    institution: "มหาวิทยาลัยราชภัฏอุดรธานี",
    faculty: "คณะวิทยาศาสตร์",
    major: "สาขาวิชาวิทยาการคอมพิวเตอร์",
    gpa: "[ระบุเกรดเฉลี่ยใน src/data/profile.ts]",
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
    githubUrl: "https://github.com/MB260ZX",
    githubHandle: "MB260ZX",
  },
  copyrightYear: "2567–2569",
};
