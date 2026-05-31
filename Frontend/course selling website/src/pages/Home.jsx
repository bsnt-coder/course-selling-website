import Hero from "../components/home/Hero.jsx";
import Categories from "../components/home/Categories.jsx";
import FeaturedCourses from "../components/home/FeaturedCourses.jsx";
import Testimonials from "../components/home/Testimonials.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedCourses />
      <Testimonials />
    </>
  );
}
