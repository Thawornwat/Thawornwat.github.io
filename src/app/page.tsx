import type { ReactNode } from "react";
import {
  Award,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  FolderGit2,
  Globe,
  GraduationCap,
  Mail,
  Phone,
  Rocket,
  Smartphone,
  Users,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { SectionCard } from "@/components/SectionCard";
import { profile } from "@/data/profile";

function getSkillGroupIcon(category: string): ReactNode {
  if (category.includes("Database")) return <Database className="h-4 w-4" />;
  if (category.includes("เว็บไซต์")) return <Globe className="h-4 w-4" />;
  if (category.includes("Mobile")) return <Smartphone className="h-4 w-4" />;
  return <Code2 className="h-4 w-4" />;
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.01-.02-1.98-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46H16.7V5a22.5 22.5 0 0 0-2.46-.13c-2.44 0-4.11 1.49-4.11 4.22V11H7.4v3h2.73v8h3.37Z" />
    </svg>
  );
}

interface ContactCardItem {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  icon: ReactNode;
}

export default function HomePage() {
  const contactItems: ContactCardItem[] = [
    {
      label: "Email",
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      icon: <Mail className="h-5 w-5" />,
    },
    {
      label: "เบอร์โทรศัพท์",
      value: profile.contact.phone,
      href: `tel:${profile.contact.phone}`,
      icon: <Phone className="h-5 w-5" />,
    },
    {
      label: "GitHub",
      value: profile.contact.githubLabel,
      href: profile.contact.githubUrl,
      external: true,
      icon: <GitHubIcon />,
    },
    {
      label: "Instagram",
      value: profile.contact.instagramHandle,
      href: profile.contact.instagramUrl,
      external: true,
      icon: <InstagramIcon />,
    },
    {
      label: "Facebook",
      value: profile.contact.facebookLabel,
      href: profile.contact.facebookUrl,
      external: true,
      icon: <FacebookIcon />,
    },
  ];

  return (
    <div className="relative flex min-h-screen flex-col bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.12),_transparent_60%)]">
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
                className="flex items-start gap-3 rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-4 py-3 text-sm leading-relaxed text-zinc-200 sm:text-base"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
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
          <div className="space-y-8">
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
                <Code2 className="h-4 w-4" />
                ทักษะเชิงเทคนิค (Hard Skills)
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {profile.hardSkillGroups.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4"
                  >
                    <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-100">
                      <span className="text-emerald-400">
                        {getSkillGroupIcon(group.category)}
                      </span>
                      <span>{group.category}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30 sm:text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
                <Users className="h-4 w-4" />
                ทักษะด้านบุคคล (Soft Skills)
              </h3>
              <ul className="grid gap-3 sm:grid-cols-3">
                {profile.softSkills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <div>
                      <p className="text-sm font-semibold text-zinc-100">{skill.name}</p>
                      {skill.detail && (
                        <p className="mt-1 text-xs text-zinc-400">{skill.detail}</p>
                      )}
                    </div>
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
          <div
            className={
              profile.projects.length === 1
                ? "grid grid-cols-1 gap-4"
                : "grid gap-4 md:grid-cols-2"
            }
          >
            {profile.projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-xl border border-emerald-500/20 bg-zinc-950/75 p-5 transition-colors hover:border-emerald-400/45"
              >
                <div>
                  <h3 className="text-lg font-bold text-zinc-50">{project.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-emerald-400">
                    บทบาท: {project.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/25"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:underline"
                    >
                      ดูผลงาน
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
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
            <div className="space-y-2.5 text-sm text-zinc-300">
              <h3 className="text-base font-bold text-zinc-50">
                {profile.education.degree}
              </h3>
              <p>
                <span className="font-semibold text-zinc-100">สถาบัน:</span>{" "}
                {profile.education.institution}
              </p>
              <p>
                <span className="font-semibold text-zinc-100">คณะ:</span>{" "}
                {profile.education.faculty}
              </p>
              <p>
                <span className="font-semibold text-zinc-100">สาขา:</span>{" "}
                {profile.education.major}
              </p>
              {profile.education.gpa && (
                <p className="pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                    เกรดเฉลี่ย (GPA): {profile.education.gpa}
                  </span>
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
                  className="rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3 text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-zinc-100">
                      {activity.title}
                    </span>
                    {activity.period && (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30">
                        {activity.period}
                      </span>
                    )}
                  </div>
                  {activity.detail && (
                    <p className="mt-1 text-zinc-400">{activity.detail}</p>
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
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/75 p-4 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/10"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-400">{item.label}</p>
                  <p className="break-all text-sm font-semibold text-zinc-100">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </SectionCard>
      </main>

      <footer className="border-t border-emerald-500/20 bg-zinc-950 py-6 text-center text-xs text-zinc-400">
        &copy; {profile.copyrightYear} {profile.name}. All rights reserved.
      </footer>
    </div>
  );
}
