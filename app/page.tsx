import Cta from "@/containers/landing/Cta";
import Footer from "@/containers/landing/Footer";
import Hero from "@/containers/landing/Hero";
import MyProjects from "@/containers/landing/MyProjects";
import MyTech from "@/containers/landing/MyTech";
import Navbar from "@/containers/landing/Navbar";

export default function Home() {
  return (
    <main className="grid-rows-auto grid w-full grid-cols-1 grid-rows-[auto_1fr_auto] gap-4">
      <Navbar />
      <div
        className="layout-landing max-mobile:gap-16 flex flex-col gap-20"
        id="home"
      >
        <Hero />
        <div className="h-px bg-gray-300" id="tech"></div>
        <MyTech />
        <div className="h-px bg-gray-300" id="projects"></div>
        <MyProjects />
        <div className="h-px bg-gray-300" id="contact"></div>
        <Cta />
      </div>
      <Footer />
    </main>
  );
}
