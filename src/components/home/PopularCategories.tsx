
import Link from "next/link";
import {
  Calculator,
  Code2,
  Languages,
  BriefcaseBusiness,
  Palette,
  FlaskConical,
  Atom,
  BookOpen,
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";

const categories = [
  {
    name: "Mathematics",
    description: "Build problem-solving skills",
    icon: Calculator,
    color: "#39834B",
    background: "#EAF5ED",
    slug: "mathematics",
  },
  {
    name: "Programming",
    description: "Create with technology",
    icon: Code2,
    color: "#5576B9",
    background: "#EDF1FA",
    slug: "programming",
  },
  {
    name: "Languages",
    description: "Communicate with confidence",
    icon: Languages,
    color: "#B17B37",
    background: "#F8F1E5",
    slug: "languages",
  },
  {
    name: "Business",
    description: "Develop business knowledge",
    icon: BriefcaseBusiness,
    color: "#8B68A9",
    background: "#F2EDF7",
    slug: "business",
  },
  {
    name: "Design",
    description: "Turn ideas into visuals",
    icon: Palette,
    color: "#C16D78",
    background: "#F9ECEE",
    slug: "design",
  },
  {
    name: "Science",
    description: "Explore how things work",
    icon: FlaskConical,
    color: "#398D9A",
    background: "#E9F4F5",
    slug: "science",
  },
  {
    name: "Physics",
    description: "Understand the universe",
    icon: Atom,
    color: "#6876B5",
    background: "#EEF0FA",
    slug: "physics",
  },
  {
    name: "Academic Studies",
    description: "Strengthen your foundation",
    icon: GraduationCap,
    color: "#8C8650",
    background: "#F5F3E8",
    slug: "academic-studies",
  },
];

export default function PopularCategories() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

        {/* Section heading */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#39834B]">
              <span className="h-2 w-2 rounded-full bg-[#2AAF50]" />
              Explore your interests
            </div>

            <h2 className="max-w-[520px] text-[32px] font-semibold leading-[1.15] tracking-[-1.3px] text-[#1A1D1C] sm:text-[40px] sm:tracking-[-1.8px]">
              Find a subject.
              <br className="hidden sm:block" />
              Discover what you can do.
            </h2>

            <p className="mt-4 max-w-[470px] text-[14px] leading-7 text-[#68716B] sm:text-[15px]">
              Explore different fields of knowledge and find courses that
              match your interests, goals, and ambitions.
            </p>
          </div>

          <Link
            href="/courses"
            className="group inline-flex w-fit items-center gap-2 text-[13px] font-semibold text-[#249646] transition-colors hover:text-[#1A7135]"
          >
            Explore all courses
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Categories grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.slug}
                href={`/courses?category=${category.slug}`}
                className="group relative flex min-h-[166px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#E9EDE8] bg-[#FDFEFC] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6E8D9] hover:shadow-[0_14px_35px_rgba(26,29,28,0.07)]"
              >
                <div className="flex items-start justify-between">
                  <div
                    className="flex h-[48px] w-[48px] items-center justify-center rounded-[15px] transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: category.background, color: category.color }}
                  >
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#B2BBB3] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#2AAF50]"
                  />
                </div>

                <div className="mt-7">
                  <h3 className="text-[16px] font-semibold tracking-[-0.3px] text-[#1A1D1C]">
                    {category.name}
                  </h3>

                  <p className="mt-1.5 text-[12px] leading-5 text-[#929B94]">
                    {category.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-10 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-30"
                  style={{ backgroundColor: category.color }}
                />
              </Link>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-[#F7F8F5] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2AAF50]">
              <BookOpen size={19} />
            </div>

            <p className="text-[13px] leading-6 text-[#68716B]">
              Not sure where to start?{" "}
              <span className="font-semibold text-[#1A1D1C]">
                Follow your curiosity.
              </span>
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#249646] hover:text-[#1A7135]"
          >
            Browse the marketplace
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
