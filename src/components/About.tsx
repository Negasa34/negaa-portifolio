import {
  ArrowUpRight,
  BrainCircuit,
  Check,
  Code2,
  Github,
  GraduationCap,
  MapPin
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { focusAreas, profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            kicker="01 / About Me"
            title={
              <>
                Technology is my craft.
                <br />
                <span className="gold-text">Building is how I learn.</span>
              </>
            }
            description="I am a Computer Science student, a full-stack web developer and an aspiring AI engineer. I care about clean interfaces, dependable systems and software that solves a real problem."
          />
        </Reveal>

        <div className="about-grid">
          <Reveal delay={80}>
            <div className="about-copy">
              <p>
                My name is <strong>Negasa Chala</strong>. I study Computer Science at{" "}
                <strong>Ambo University</strong> and spend most of my time building
                full-stack applications — from the interface a person sees to the database
                behind it.
              </p>
              <p>
                My toolkit includes HTML, CSS, JavaScript, TypeScript, React, Next.js,
                Node.js, MongoDB and Python. Alongside web development, I am exploring local
                AI systems: language models, Ollama and agent-style workflows that can run
                without depending on the cloud.
              </p>
              <p>
                I am especially interested in the intersection of education, language and
                technology — like OdaaCoding, an assistant designed to support Afaan Oromoo
                and English. My goal is simple: turn ideas into practical, well-built
                software and keep growing as an engineer.
              </p>

              <div className="about-signature">
                <span className="signature-line" aria-hidden="true" />
                <span>
                  Negasa Chala
                  <small>Full-Stack Developer · AI Engineering Enthusiast</small>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <aside className="about-card" aria-label="Profile at a glance">
              <div className="about-card-head">
                <p className="card-kicker">At a glance</p>
                <Code2 size={18} className="text-gold" aria-hidden="true" />
              </div>

              <ul className="fact-list">
                <li>
                  <GraduationCap size={18} aria-hidden="true" />
                  <span>
                    <small>Education</small>
                    Computer Science — {profile.university}
                  </span>
                </li>
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <span>
                    <small>Based in</small>
                    {profile.location}
                  </span>
                </li>
                <li>
                  <Code2 size={18} aria-hidden="true" />
                  <span>
                    <small>Focus</small>
                    Full-stack web development
                  </span>
                </li>
                <li>
                  <BrainCircuit size={18} aria-hidden="true" />
                  <span>
                    <small>Exploring</small>
                    Local LLMs &amp; AI agents
                  </span>
                </li>
              </ul>

              <div className="about-divider" />

              <p className="about-card-title">What I focus on</p>
              <ul className="focus-list">
                {focusAreas.map((area) => (
                  <li key={area}>
                    <Check size={15} aria-hidden="true" />
                    {area}
                  </li>
                ))}
              </ul>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="about-github"
              >
                <Github size={17} aria-hidden="true" />
                <span>Follow my work on GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
