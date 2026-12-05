import {
  Award,
  Code2,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
  Phone,
  Rocket,
  Users,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { SectionCard } from "@/components/SectionCard";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar brandName={profile.name} />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
        <HeroSection profile={profile} />

        <SectionCard
          id="goals"
          title="เป้าหมาย"
          subtitle="Goals"
          icon={<Rocket className="h-5 w-5" />}
        >
          <ul className="space-y-3">
            {profile.goals.map((goal) => (
              <li
                key={goal}
                className="flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700 sm:text-base"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard
          id="skills"
          title="ทักษะ"
          subtitle="Skills"
          icon={<Code2 className="h-5 w-5" />}
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
                <Code2 className="h-4 w-4" />
                ทักษะเชิงเทคนิค (Hard Skills)
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.hardSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl bg-blue-50/80 px-3.5 py-2 text-sm font-medium text-blue-800 ring-1 ring-blue-200/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
                <Users className="h-4 w-4" />
                ทักษะด้านบุคคล (Soft Skills)
              </h3>
              <ul className="space-y-3">
                {profile.softSkills.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5"
                  >
                    <p className="text-sm font-semibold text-slate-900">{skill.name}</p>
                    <p className="mt-1 text-sm text-slate-600">{skill.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          id="portfolio"
          title="ผลงานที่ผ่านมา"
          subtitle="Portfolio / Projects"
          icon={<FolderGit2 className="h-5 w-5" />}
        >
          <div className="grid gap-4 md:grid-cols-2">
            {profile.projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/60 p-5 transition-colors hover:border-blue-200 hover:bg-white"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{project.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-blue-600">
                    บทบาท: {project.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white px-2 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                    >
                      ดูผลงาน
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs font-medium text-slate-400">
                      กำลังอัปเดตลิงก์
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </SectionCard>

        <div className="grid gap-6 md:grid-cols-2">
          <SectionCard
            id="education"
            title="การศึกษา"
            subtitle="Education"
            icon={<GraduationCap className="h-5 w-5" />}
          >
            <div className="space-y-2 text-sm text-slate-600">
              <h3 className="text-base font-bold text-slate-900">
                {profile.education.degree}
              </h3>
              <p>
                <span className="font-semibold text-slate-800">สถาบัน:</span>{" "}
                {profile.education.institution}
              </p>
              <p>
                <span className="font-semibold text-slate-800">คณะ:</span>{" "}
                {profile.education.faculty}
              </p>
              <p>
                <span className="font-semibold text-slate-800">สาขา:</span>{" "}
                {profile.education.major}
              </p>
              {profile.education.gpa && (
                <p>
                  <span className="font-semibold text-slate-800">เกรดเฉลี่ย:</span>{" "}
                  {profile.education.gpa}
                </p>
              )}
            </div>
          </SectionCard>

          <SectionCard
            id="activities"
            title="กิจกรรมและผลงานอื่นๆ"
            subtitle="Activities & Honors"
            icon={<Award className="h-5 w-5" />}
          >
            <ul className="space-y-3">
              {profile.activities.map((activity) => (
                <li
                  key={activity.title}
                  className="rounded-xl bg-slate-50 px-4 py-3 text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">
                      {activity.title}
                    </span>
                    {activity.period && (
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                        {activity.period}
                      </span>
                    )}
                  </div>
                  {activity.detail && (
                    <p className="mt-1 text-slate-600">{activity.detail}</p>
                  )}
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>

        <SectionCard
          id="contact"
          title="ติดต่อ"
          subtitle="Contact"
          icon={<Mail className="h-5 w-5" />}
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <a
              href={`mailto:${profile.contact.email}`}
              className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-xs">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Email</p>
                <p className="truncate text-sm font-semibold text-slate-900">
                  {profile.contact.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${profile.contact.phone}`}
              className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-xs">
                <Phone className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">เบอร์โทรศัพท์</p>
                <p className="text-sm font-semibold text-slate-900">
                  {profile.contact.phone}
                </p>
              </div>
            </a>

            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-xs">
                <FolderGit2 className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">GitHub</p>
                <p className="truncate text-sm font-semibold text-slate-900">
                  @{profile.contact.githubHandle}
                </p>
              </div>
            </a>
          </div>
        </SectionCard>
      </main>

      <footer className="border-t border-slate-200/80 bg-white py-6 text-center text-xs text-slate-500">
        &copy; {profile.copyrightYear} {profile.name}. All rights reserved.
      </footer>
    </div>
  );
}
