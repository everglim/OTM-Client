
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  GraduationCap,
  Search,
  Sparkles,
  Play,
} from "lucide-react";

const learningPoints = [
  "Learn from independent educators",
  "Explore courses that fit your goals",
  "Build skills at your own pace",
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F7F8F5]">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[#EAF5ED] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -left-40 -z-10 h-[480px] w-[480px] rounded-full bg-[#EFF3E9] blur-3xl"
      />

      <div className="mx-auto grid max-w-[1280px] items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-10 lg:pb-28 lg:pt-24">
        {/* Left content */}
        <div className="relative z-10 max-w-[640px]">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#DDE9DD] bg-white/80 px-4 py-2 text-[12px] font-semibold tracking-wide text-[#39834B] shadow-sm">
            <Sparkles size={14} />
            A new way to learn and grow
          </div>

          <h1 className="max-w-[650px] text-[42px] font-semibold leading-[1.12] tracking-[-2.2px] text-[#1A1D1C] sm:text-[54px] sm:leading-[1.1] sm:tracking-[-2.8px] lg:text-[64px]">
            Find your way to
            <span className="relative mx-2 inline-block whitespace-nowrap text-[#2AAF50]">
              grow.
              <svg
                aria-hidden="true"
                viewBox="0 0 190 12"
                fill="none"
                className="absolute -bottom-2 left-0 w-full"
              >
                <path
                  d="M3 8.5C49 2 130 1 187 6"
                  stroke="#2AAF50"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <br className="hidden sm:block" />
            Learn from people
            <br className="hidden sm:block" />
            who know their craft.
          </h1>

          <p className="mt-7 max-w-[510px] text-[16px] leading-8 text-[#68716B] sm:text-[17px]">
            Discover knowledgeable teachers, explore practical courses, and
            build skills that move you forward. Your next learning experience
            starts here.
          </p>

          {/* Course search */}
          <form
            action="/courses"
            method="GET"
            role="search"
            className="mt-9 flex w-full max-w-[540px] items-center gap-2 rounded-2xl border border-[#E2E8E1] bg-white p-2 shadow-[0_12px_40px_rgba(26,29,28,0.06)] transition-shadow focus-within:shadow-[0_12px_40px_rgba(42,175,80,0.12)]"
          >
            <Search
              size={20}
              className="ml-3 shrink-0 text-[#929B94]"
            />

            <input
              type="search"
              name="q"
              placeholder="What do you want to learn?"
              aria-label="Search courses"
              className="h-11 min-w-0 flex-1 bg-transparent text-[14px] text-[#1A1D1C] outline-none placeholder:text-[#929B94] sm:text-[15px]"
            />

            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2AAF50] px-4 text-[13px] font-semibold text-white transition-all hover:bg-[#249646] sm:px-5 sm:text-[14px]"
            >
              Search
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Learning benefits */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {learningPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2 text-[12px] font-medium text-[#68716B]"
              >
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#E3F3E7]">
                  <Check size={11} className="text-[#249646]" />
                </span>
                {point}
              </div>
            ))}
          </div>

          {/* Teacher link */}
          <div className="mt-9 flex items-center gap-2 text-[13px] text-[#68716B]">
            Are you a teacher?
            <Link
              href="/teach"
              className="inline-flex items-center gap-1 font-semibold text-[#249646] transition-colors hover:text-[#1A7135]"
            >
              Start teaching
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* Right visual */}
        <div className="relative mx-auto w-full max-w-[520px] lg:ml-auto">
          {/* Decorative shapes */}
          <div
            aria-hidden="true"
            className="absolute -right-3 top-8 h-24 w-24 rounded-[28px] bg-[#DDF0E1] rotate-12"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-4 h-28 w-28 rounded-full border-[18px] border-[#E7F2E8]"
          />

          {/* Main visual panel */}
          <div className="relative rounded-[30px] border border-[#E5EAE4] bg-white p-4 shadow-[0_30px_80px_rgba(26,29,28,0.09)] sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#929B94]">
                  Your learning space
                </p>
                <h2 className="mt-1 text-[20px] font-semibold tracking-tight text-[#1A1D1C]">
                  Make progress, your way.
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EAF5ED] text-[#249646]">
                <GraduationCap size={21} />
              </div>
            </div>

            {/* Featured learning card */}
            <div className="relative mt-6 overflow-hidden rounded-[22px] bg-[#1A3023] p-6 text-white sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-16 h-52 w-52 rounded-full border-[34px] border-white/[0.06]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-20 right-16 h-44 w-44 rounded-full bg-[#2AAF50]/20 blur-2xl"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#B8E6C2]">
                  <Sparkles size={12} />
                  Learn something new
                </span>

                <div className="mt-9 max-w-[270px]">
                  <p className="text-[12px] font-medium text-white/55">
                    Knowledge opens doors.
                  </p>
                  <h3 className="mt-2 text-[29px] font-semibold leading-[1.15] tracking-tight sm:text-[34px]">
                    Every skill
                    <br />
                    starts somewhere.
                  </h3>
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-white/75">
                    <BookOpen size={15} />
                    Explore your potential
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2AAF50] text-white shadow-lg shadow-black/10">
                    <Play size={17} fill="currentColor" />
                  </div>
                </div>
              </div>
            </div>

            {/* Learning paths */}
            <div className="mt-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-[#1A1D1C]">
                  Explore learning paths
                </h3>
                <span className="text-[11px] text-[#929B94]">
                  Find your interest
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 rounded-2xl bg-[#F2F7F1] p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#39834B]">
                    <BookOpen size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-semibold text-[#1A1D1C]">
                      Academic
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#929B94]">
                      Learn the basics
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-[#F7F4EB] p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#A17B38]">
                    <GraduationCap size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-semibold text-[#1A1D1C]">
                      Professional
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#929B94]">
                      Grow your skills
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating note */}
          <div className="absolute -left-30 top-[15%] hidden items-center gap-3 rounded-2xl border border-[#E5EAE4] bg-white p-3.5 shadow-[0_12px_35px_rgba(26,29,28,0.09)] sm:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5ED] text-[#249646]">
              <GraduationCap size={20} />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[#1A1D1C]">
                Learn from experts
              </p>
              <p className="mt-0.5 text-[10px] text-[#929B94]">
                Discover your next teacher
              </p>
            </div>
          </div>

          {/* Floating arrow */}
          <div className="absolute -bottom-5 -right-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E5EAE4] bg-white text-[#2AAF50] shadow-lg">
            <ArrowUpRight size={22} />
          </div>
        </div>
      </div>
    </section>
  );
}
