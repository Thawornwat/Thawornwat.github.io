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
      className="scroll-mt-20 overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-zinc-900 via-zinc-950 to-emerald-950/50 p-6 shadow-xl shadow-black/50 sm:p-10"
    >
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
        <div className="relative shrink-0">
          <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-zinc-900 shadow-lg shadow-emerald-950/60 ring-2 ring-emerald-400/60 sm:h-40 sm:w-40">
            <Image
              src={profile.avatarSrc}
              alt={`รูปโปรไฟล์ของ ${profile.name}`}
              width={160}
              height={160}
              priority
              className="h-full w-full object-cover object-top"
            />
          </div>
          <span className="mt-3 block text-center text-xs font-semibold tracking-wide text-emerald-400">
            ID: {profile.studentId}
          </span>
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/35">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>{profile.year}</span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            {profile.name}
          </h1>

          <p className="mt-2 text-base font-medium text-emerald-400 sm:text-lg">
            {profile.headline}
          </p>

          <dl className="mt-4 grid gap-2 text-sm text-zinc-300 sm:grid-cols-2">
            <div className="rounded-xl bg-zinc-900/90 px-3.5 py-2.5 ring-1 ring-zinc-800">
              <dt className="text-xs font-medium text-zinc-400">คณะ / สถาบัน</dt>
              <dd className="mt-0.5 font-medium text-zinc-100">
                {profile.education.faculty} • {profile.education.institution}
              </dd>
            </div>
            <div className="rounded-xl bg-zinc-900/90 px-3.5 py-2.5 ring-1 ring-zinc-800">
              <dt className="text-xs font-medium text-zinc-400">สาขาวิชา</dt>
              <dd className="mt-0.5 font-medium text-zinc-100">
                {profile.education.major}
              </dd>
            </div>
          </dl>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 md:justify-start">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <span>ความสนใจเฉพาะทาง</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2 md:justify-start">
              {profile.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-emerald-200 ring-1 ring-emerald-500/25"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm shadow-emerald-500/20 transition-colors hover:bg-emerald-400"
            >
              <Mail className="h-4 w-4" />
              ติดต่อฉัน
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/10"
            >
              ดูผลงาน
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
