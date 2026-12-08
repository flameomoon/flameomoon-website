import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedBy } from "@/components/sections/TrustedBy";
import {
  about,
  caseStudies,
  contact,
  faq,
  hero,
  process,
  services,
  testimonials,
  trustedBy,
  work,
} from "@/content/home";

export default function HomePage() {
  return (
    <>
      <Hero content={hero} />
      {trustedBy.clients.length > 0 && <TrustedBy content={trustedBy} />}
      <SelectedWork title={work.title} studies={caseStudies} />
      <Services title={services.title} items={services.items} />
      <Process content={process} />
      <About content={about} />
      <Testimonials title={testimonials.title} items={testimonials.items} />
      <Faq content={faq} />
      <Contact content={contact} />
    </>
  );
}
