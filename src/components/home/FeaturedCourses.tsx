
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  PlayCircle,
  Star,
  Users,
} from "lucide-react";

const courses = [
  {
    id: 1,
    slug: "complete-web-development",
    title: "Complete Web Development Bootcamp",
    description:
      "Learn HTML, CSS, JavaScript and modern React by building real-world projects.",
    category: "Development",
    level: "Beginner",
    instructor: "Tanvir Ahmed",
    instructorRole: "Software Engineer",
    rating: "4.9",
    reviews: 128,
    students: "1.2k",
    lessons: 48,
    duration: "32 hours",
    price: 1499,
    originalPrice: 2500,
    initials: "TA",
    visual: "from-[#dcefe2] via-[#c5e2d0] to-[#a9d4ba]",
    accent: "#155E3B",
    icon: "{"}
  ,
  {
    id: 2,
    slug: "ielts-academic-preparation",
    title: "IELTS Academic Preparation",
    description:
      "Build confidence in all four IELTS modules with practical lessons and strategies.",
    category: "Language",
    level: "All levels",
    instructor: "Nusrat Jahan",
    instructorRole: "IELTS Instructor",
    rating: "4.8",
    reviews: 96,
    students: "860",
    lessons: 36,
    duration: "24 hours",
    price: 1199,
    originalPrice: 1800,
    initials: "NJ",
    visual: "from-[#e8e3f7] via-[#d9d1ef] to-[#c7b9e8]",
    accent: "#66529B",
    icon: "A"}
  ,
  {
    id: 3,
    slug: "hsc-higher-mathematics",
    title: "HSC Higher Mathematics — Complete Course",
    description:
      "Understand complex concepts through clear explanations and exam-focused practice.",
    category: "Academic",
    level: "HSC",
    instructor: "Mahmud Hasan",
    instructorRole: "Mathematics Educator",
    rating: "5.0",
    reviews: 74,
    students: "720",
    lessons: 52,
    duration: "40 hours",
    price: 999,
    originalPrice: 1500,
    initials: "MH",
    visual: "from-[#f7e9d8] via-[#f0d8bc] to-[#e9c49e]",
    accent: "#A66B36",
    icon: "∑"}
  ,
  {
    id: 4,
    slug: "graphic-design-fundamentals",
    title: "Graphic Design: From Basics to Practice",
    description:
      "Explore visual design principles, typography, layouts and professional workflows.",
    category: "Design",
    level: "Beginner",
    instructor: "Farhan Rahman",
    instructorRole: "Graphic Designer",
    rating: "4.9",
    reviews: 112,
    students: "940",
    lessons: 42,
    duration: "28 hours",
    price: 1299,
    originalPrice: 2000,
    initials: "FR",
    visual: "from-[#f5dfdf] via-[#efcaca] to-[#e5b2b7]",
    accent: "#A34F59",
    icon: "✳"
  ,}
];

const formatPrice = (price: number) =>
  `৳${price.toLocaleString("en-BD")}`;

export default function FeaturedCourses() {
  return (
    <section className="bg-[#F7F8F5] py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2AAF50]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2AAF50]" />
              Handpicked for you
            </span>

            <h2 className="text-3xl font-semibold tracking-tight text-[#1A1D1C] sm:text-4xl">
              Learn something
              <span className="text-[#2AAF50]"> meaningful.</span>
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#68716B]">
              Explore thoughtfully crafted courses from educators who
              are passionate about what they teach.
            </p>
          </div>

          <Link
            href="/courses"
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#1A1D1C] transition-colors hover:text-[#2AAF50]"
          >
            Explore all courses
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Course grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <article
              key={course.id}
              className="group overflow-hidden rounded-2xl border border-[#E5EAE4] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#cbdccf] hover:shadow-[0_16px_40px_rgba(26,29,28,0.07)]"
            >
              {/* Course visual */}
              <Link
                href={`/courses/${course.slug}`}
                aria-label={`View ${course.title}`}
                className={`relative flex h-[180px] items-center justify-center overflow-hidden bg-gradient-to-br ${course.visual}`}
              >
                <div className="absolute -right-8 -top-12 h-40 w-40 rounded-full border border-white/40" />
                <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full border border-white/40" />

                <div
                  className="relative flex h-[92px] w-[92px] items-center justify-center rounded-[26px] border border-white/50 bg-white/45 text-5xl font-semibold shadow-sm backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                  style={{ color: course.accent }}
                >
                  {course.icon}
                </div>

                <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#333B35] backdrop-blur">
                  {course.category}
                </span>

                <span className="absolute bottom-4 right-4 rounded-full bg-white/90 p-2 text-[#1A1D1C] shadow-sm">
                  <PlayCircle size={19} />
                </span>
              </Link>

              {/* Course details */}
              <div className="p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[#68716B]">
                    {course.level}
                  </span>

                  <div className="flex items-center gap-1 text-xs font-semibold text-[#1A1D1C]">
                    <Star size={13} className="fill-[#E9B44C] text-[#E9B44C]" />
                    {course.rating}
                    <span className="font-normal text-[#929B94]">
                      ({course.reviews})
                    </span>
                  </div>
                </div>

                <Link href={`/courses/${course.slug}`}>
                  <h3 className="min-h-[52px] text-[16px] font-semibold leading-6 text-[#1A1D1C] transition-colors group-hover:text-[#247D43]">
                    {course.title}
                  </h3>
                </Link>

                <p className="mt-2 line-clamp-2 min-h-[40px] text-xs leading-5 text-[#7A847D]">
                  {course.description}
                </p>

                {/* Instructor */}
                <div className="mt-5 flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF5ED] text-xs font-semibold text-[#247D43]">
                    {course.initials}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#333B35]">
                      {course.instructor}
                    </p>
                    <p className="truncate text-[11px] text-[#929B94]">
                      {course.instructorRole}
                    </p>
                  </div>
                </div>

                {/* Course stats */}
                <div className="mt-5 flex items-center gap-4 border-t border-[#EDF0EC] pt-4 text-[11px] text-[#7A847D]">
                  <span className="flex items-center gap-1.5">
                    <Clock3 size={13} />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={13} />
                    {course.students}
                  </span>
                </div>

                {/* Price */}
                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-lg font-bold text-[#1A1D1C]">
                      {formatPrice(course.price)}
                    </p>
                    <p className="text-[11px] text-[#929B94] line-through">
                      {formatPrice(course.originalPrice)}
                    </p>
                  </div>

                  <Link
                    href={`/courses/${course.slug}`}
                    aria-label={`View ${course.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5EAE4] text-[#1A1D1C] transition-all hover:border-[#2AAF50] hover:bg-[#2AAF50] hover:text-white"
                  >
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom link */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-full border border-[#DCE4DB] px-6 py-3 text-sm font-semibold text-[#333B35] transition-all hover:border-[#2AAF50] hover:bg-[#EAF5ED] hover:text-[#247D43]"
          >
            Discover more courses
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
