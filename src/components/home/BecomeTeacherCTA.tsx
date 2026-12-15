
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Globe2,
  Wallet,
} from "lucide-react";

const benefits = [
  {
    icon: Globe2,
    title: "Reach more learners",
    description: "Connect with students beyond your local classroom.",
  },
  {
    icon: Wallet,
    title: "Earn from your expertise",
    description: "Turn your knowledge into a source of income.",
  },
  {
    icon: BookOpen,
    title: "Teach your way",
    description: "Create courses around your subject and teaching style.",
  },
];

export default function BecomeTeacherCTA() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] bg-[#1A1D1C] px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-12 -top-20 h-[320px] w-[320px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -bottom-48 right-[20%] h-[360px] w-[360px] rounded-full bg-[#2AAF50]/10 blur-3xl" />

        <div className="relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Left content */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2AAF50]/30 bg-[#2AAF50]/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#75D891]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#55D477]" />
              For educators & experts
            </span>

            <h2 className="mt-7 max-w-[620px] text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              Your knowledge
              <br />
              deserves a
              <span className="text-[#55C875]"> bigger stage.</span>
            </h2>

            <p className="mt-6 max-w-[490px] text-[15px] leading-7 text-white/60">
              You have knowledge worth sharing. Everglim gives you the
              platform to create courses, connect with learners, and grow
              through teaching.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/teach"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#2AAF50] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-[#249343]"
              >
                Start teaching on Everglim
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/teach"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all hover:border-white/50 hover:bg-white/5"
              >
                Learn how it works
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="mt-7 flex items-center gap-2 text-xs text-white/40">
              <CheckCircle2 size={15} className="text-[#55C875]" />
              Build your teaching journey at your own pace.
            </div>
          </div>

          {/* Right benefits panel */}
          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-sm sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#75D891]">
                Why teach with Everglim?
              </p>

              <div className="mt-7 space-y-7">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;

                  return (
                    <div key={benefit.title} className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2AAF50]/20 bg-[#2AAF50]/10 text-[#65D786]">
                        <Icon size={21} strokeWidth={1.7} />
                      </div>

                      <div>
                        <h3 className="text-[15px] font-semibold text-white">
                          {benefit.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-white/45">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-sm leading-6 text-white/65">
                  Great educators make a difference.{" "}
                  <span className="font-medium text-[#75D891]">
                    Start sharing yours.
                  </span>
                </p>
              </div>
            </div>

            {/* Decorative accent */}
            <div className="absolute -bottom-3 -right-3 -z-0 h-20 w-20 rounded-2xl border border-[#2AAF50]/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
