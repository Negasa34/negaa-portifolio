import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import CV from "@/components/CV";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { profile, skillGroups } from "@/lib/data";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: profile.title,
  description:
    "Computer Science student at Ambo University building full-stack web applications and AI tools.",
  url: profile.github,
  sameAs: [profile.github],
  email: `mailto:${profile.email}`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.university
  },
  knowsAbout: Array.from(new Set(skillGroups.flatMap((group) => group.skills)))
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
      />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <CV />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
