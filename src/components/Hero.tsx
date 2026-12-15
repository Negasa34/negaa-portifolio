import { ArrowRight, ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <Reveal>
            <p className="availability">
              <span className="pulse-dot" aria-hidden="true" />
              Open to collaboration &amp; meaningful projects
            </p>
          </Reveal>

          <Reveal delay={80}>
            <p className="hero-role">{profile.role}</p>
          </Reveal>

          <Reveal delay={140}>
            <h1 className="hero-title">
              <span className="hero-first">{profile.firstName}</span>
              <span className="hero-last">{profile.lastName}.</span>
            </h1>
          </Reveal>

          <Reveal delay={220}>
            <p className="hero-lead">
              I design and build modern web applications, then explore how local AI models
              can make software more useful. Computer Science student at{" "}
              <span className="text-gold-light">Ambo University</span>, focused on
              full-stack engineering and practical AI.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-gold">
                View Projects
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-outline">
                Contact Me
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              {profile.cv.available ? (
                <a
                  href={profile.cv.href}
                  className="btn btn-ghost"
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download size={16} aria-hidden="true" />
                  {profile.cv.label}
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn-ghost btn-disabled"
                  disabled
                  aria-disabled="true"
                  title="The CV is being prepared and will be available soon."
                >
                  <Download size={16} aria-hidden="true" />
                  {profile.cv.unavailableLabel}
                </button>
              )}
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="hero-socials" role="group" aria-label="Social profiles">
              <span>Find me on</span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <Github size={16} aria-hidden="true" />
                GitHub
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={380}>
            <dl className="hero-meta">
              <div className="meta-item">
                <dt>Focus</dt>
                <dd>Full-Stack + AI</dd>
              </div>
              <div className="meta-item">
                <dt>Education</dt>
                <dd>{profile.university}</dd>
              </div>
              <div className="meta-item">
                <dt>Featured builds</dt>
                <dd>04 Projects</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={220} className="hero-visual">
          <div className="hero-frame">
            <div className="frame-corner frame-corner-tl" />
            <div className="frame-corner frame-corner-br" />

            <div className="hero-frame-inner">
              <Image
                src="/images/negasa-portrait.png"
                alt="Portrait of Negasa Chala"
                fill
                priority
                sizes="(max-width: 1100px) 400px, 430px"
                className="hero-portrait"
              />
              <div className="hero-photo-shade" aria-hidden="true" />

              <div className="frame-topline">
                <span>Portfolio</span>
                <span>MMXXVI</span>
              </div>

              <div className="frame-baseline">
                <span>Negasa Chala</span>
                <span className="frame-label">Developer Portfolio</span>
              </div>
            </div>

            <span className="float-chip float-chip-top">
              <span className="chip-glyph">{"</>"}</span>
              Next.js + TypeScript
            </span>
            <span className="float-chip float-chip-bottom">
              <span className="chip-glyph">✦</span>
              Local LLMs · Ollama
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
