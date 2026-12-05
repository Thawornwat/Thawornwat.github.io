import Image from "next/image";
import { GraduationCap, Mail, Sparkles } from "lucide-react";
import type { ProfileData } from "@/data/profile";

interface HeroSectionProps {
  profile: ProfileData;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      id="introduction"
      className="scroll-mt-20 overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white via-white to-blue-50/70 p-6 shadow-sm sm:p-10"
    >
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
        <div className="relative shrink-0">
          <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-white shadow-lg ring-2 ring-blue-500/30 sm:h-40 sm:w-40">
            <Image
              src={profile.avatarSrc}
              alt={`รูปโปรไฟล์ของ ${profile.name}`}
              width={160}
              height={160}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <span className="mt-3 block text-center text-xs font-semibold tracking-wide text-blue-700">
            ID: {profile.studentId}
          </span>
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200/70">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>{profile.year}</span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {profile.name}
          </h1>

          <p className="mt-2 text-base font-medium text-blue-600 sm:text-lg">
            {profile.headline}
          </p>

          <dl className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50/90 px-3.5 py-2.5 ring-1 ring-slate-200/60">
              <dt className="text-xs font-medium text-slate-400">คณะ / สถาบัน</dt>
              <dd className="mt-0.5 font-medium text-slate-800">
                {profile.education.faculty} • {profile.education.institution}
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50/90 px-3.5 py-2.5 ring-1 ring-slate-200/60">
              <dt className="text-xs font-medium text-slate-400">สาขาวิชา</dt>
              <dd className="mt-0.5 font-medium text-slate-800">
                {profile.education.major}
              </dd>
            </div>
          </dl>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 md:justify-start">
              <Sparkles className="h-3.5 w-3.5 text-blue-500" />
              <span>ความสนใจเฉพาะทาง</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2 md:justify-start">
              {profile.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-xs ring-1 ring-slate-200"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              <Mail className="h-4 w-4" />
              ติดต่อฉัน
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50"
            >
              ดูผลงาน
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
