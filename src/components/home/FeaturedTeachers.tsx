
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Star,
  Users,
} from "lucide-react";

const teachers = [
  {
    slug: "tanvir-ahmed",
    name: "Tanvir Ahmed",
    subject: "Web Development",
    qualification: "BSc in Computer Science",
    institution: "University of Dhaka",
    experience: "6 years teaching",
    rating: "4.9",
    reviews: 124,
    students: "1,240",
    courses: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=85",
    initials: "TA",
    accent: "bg-[#EAF2EB]",
  },
  {
    slug: "nusrat-jahan",
    name: "Nusrat Jahan",
    subject: "English & IELTS",
    qualification: "MA in English Literature",
    institution: "University of Chittagong",
    experience: "5 years teaching",
    rating: "4.9",
    reviews: 98,
    students: "980",
    courses: 4,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=85",
    initials: "NJ",
    accent: "bg-[#F2EBF5]",
  },
  {
    slug: "mahmud-hasan",
    name: "Mahmud Hasan",
    subject: "Higher Mathematics",
    qualification: "MSc in Mathematics",
    institution: "BUET",
    experience: "8 years teaching",
    rating: "5.0",
    reviews: 76,
    students: "860",
    courses: 6,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=85",
    initials: "MH",
    accent: "bg-[#F7EFE4]",
  },
  {
    slug: "farhan-rahman",
    name: "Farhan Rahman",
    subject: "Graphic Design",
    qualification: "BFA in Graphic Design",
    institution: "Shanto-Mariam University",
    experience: "4 years teaching",
    rating: "4.8",
    reviews: 91,
    students: "790",
    courses: 3,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85",
    initials: "FR",
    accent: "bg-[#E9EEF7]",
  },
];

export default function FeaturedTeachers() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mb-11 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2AAF50]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2AAF50]" />
              Explore educator profiles
            </span>

            <h2 className="text-3xl font-semibold tracking-tight text-[#1A1D1C] sm:text-4xl">
              Great learning starts
              <span className="text-[#2AAF50]"> with great teachers.</span>
            </h2>

            <p className="mt-4 text-[15px] leading-7 text-[#68716B]">
              Discover passionate educators, explore their expertise, and
              find someone who understands the way you want to learn.
            </p>
          </div>

          <Link
            href="/teachers"
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#1A1D1C] transition-colors hover:text-[#2AAF50]"
          >
            Meet all teachers
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Teacher cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.map((teacher) => (
            <article
              key={teacher.slug}
              className="group overflow-hidden rounded-2xl border border-[#E5EAE4] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C9DDCE] hover:shadow-[0_16px_40px_rgba(26,29,28,0.07)]"
            >
              {/* Portrait */}
              <Link
                href={`/teachers/${teacher.slug}`}
                className={`relative block h-[245px] overflow-hidden ${teacher.accent}`}
                aria-label={`View ${teacher.name}'s profile`}
              >
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#333B35] backdrop-blur">
                  {teacher.subject}
                </span>

                <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#247D43] shadow-sm">
                  <BadgeCheck size={17} />
                </span>
              </Link>

              {/* Details */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link href={`/teachers/${teacher.slug}`}>
                      <h3 className="truncate text-[17px] font-semibold text-[#1A1D1C] transition-colors group-hover:text-[#247D43]">
                        {teacher.name}
                      </h3>
                    </Link>
                    <p className="mt-1 text-xs text-[#68716B]">
                      {teacher.experience}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1 rounded-lg bg-[#F7F8F5] px-2 py-1 text-xs font-semibold text-[#333B35]">
                    <Star
                      size={12}
                      className="fill-[#E9B44C] text-[#E9B44C]"
                    />
                    {teacher.rating}
                  </div>
                </div>

                <div className="mt-4 border-t border-[#EDF0EC] pt-4">
                  <p className="text-xs font-semibold text-[#333B35]">
                    {teacher.qualification}
                  </p>
                  <p className="mt-1 text-[11px] text-[#929B94]">
                    {teacher.institution}
                  </p>
                </div>

                {/* Stats */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#F7F8F5] p-3">
                    <div className="flex items-center gap-1.5 text-[#68716B]">
                      <Users size={13} />
                      <span className="text-[10px]">Students</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#1A1D1C]">
                      {teacher.students}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F7F8F5] p-3">
                    <div className="flex items-center gap-1.5 text-[#68716B]">
                      <BookOpen size={13} />
                      <span className="text-[10px]">Courses</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#1A1D1C]">
                      {teacher.courses}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#EDF0EC] pt-4">
                  <span className="text-[11px] text-[#929B94]">
                    {teacher.reviews} student reviews
                  </span>

                  <Link
                    href={`/teachers/${teacher.slug}`}
                    aria-label={`View ${teacher.name}'s profile`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5EAE4] text-[#1A1D1C] transition-all hover:border-[#2AAF50] hover:bg-[#2AAF50] hover:text-white"
                  >
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Teacher acquisition CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#DCE9DE] bg-[#F5F9F5] p-7 sm:flex-row sm:p-9">
          <div>
            <p className="text-lg font-semibold text-[#1A1D1C]">
              Have something valuable to teach?
            </p>
            <p className="mt-1 text-sm leading-6 text-[#68716B]">
              Share your knowledge, build your audience, and grow with Everglim.
            </p>
          </div>

          <Link
            href="/teach"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1A1D1C] px-6 py-3 text-sm font-semibold !text-white transition-all hover:bg-[#2AAF50]"
          >
            Become a teacher
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
