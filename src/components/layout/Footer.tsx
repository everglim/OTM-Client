
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  MoveUpRight,
} from "lucide-react";

const footerLinks = {
  explore: [
    { label: "Browse courses", href: "/courses" },
    { label: "Find teachers", href: "/teachers" },
  ],
  teaching: [
    { label: "Become a teacher", href: "/teach" },
    { label: "Teacher registration", href: "/register" },
  ],
  account: [
    { label: "Sign in", href: "/login" },
    { label: "Create an account", href: "/register" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1A1D1C] text-[#F7F8F5]">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8 sm:px-8 lg:px-10">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center text-3xl font-bold tracking-tight"
              aria-label="Everglim home"
            >
              <Image src="/logo/logo_white.webp" alt="Everglim Logo" width={150} height={40} />
            </Link>

            <p className="mt-5 text-sm leading-7 text-white/55">
              A place where knowledge finds its people. Discover inspiring
              teachers, learn new skills, and turn what you know into
              something meaningful.
            </p>

            <Link
              href="/courses"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#2AAF50] transition-colors hover:text-[#65D984]"
            >
              Explore the marketplace
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Explore
            </h3>

            <ul className="mt-6 space-y-4">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition-colors hover:text-[#2AAF50]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For teachers */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              For teachers
            </h3>

            <ul className="mt-6 space-y-4">
              {footerLinks.teaching.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition-colors hover:text-[#2AAF50]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">
              Your account
            </h3>

            <ul className="mt-6 space-y-4">
              {footerLinks.account.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition-colors hover:text-[#2AAF50]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">
            © 2027 Everglim. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-white/40">
            <span>Built around learning.</span>
            <span className="text-[#2AAF50]">Made for growth.</span>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs text-white/40 transition-colors hover:text-[#2AAF50]"
          >
            Back to top
            <MoveUpRight size={13} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
