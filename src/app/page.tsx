import BecomeTeacherCTA from "@/components/home/BecomeTeacherCTA";
import FeaturedCourses from "@/components/home/FeaturedCourses";
import FeaturedTeachers from "@/components/home/FeaturedTeachers";
import Hero from "@/components/home/Hero";
import PopularCategories from "@/components/home/PopularCategories";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <PopularCategories />
      <FeaturedCourses />
      <FeaturedTeachers />
      <BecomeTeacherCTA />
    </main>
  );
}