import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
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
      <Services title={services.title} specialties={services.specialties} items={services.items} />
      <Process title={process.title} steps={process.steps} />
      <About title={about.title} story={about.story} founder={about.founder} />
      <Testimonials title={testimonials.title} items={testimonials.items} />
      <Contact content={contact} />
    </>
  );
}
