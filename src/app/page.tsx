import { Hero } from "@/components/sections/Hero";
import { hero } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <Hero content={hero} />
      {/*
        Sections still to build, in page order (see the PRD):
        Trusted by, Selected work, Services, Process, About, Testimonials, Contact.
        Each gets its anchor id (work, services, process, about, contact) so the
        navigation links already point at them.
      */}
    </>
  );
}
