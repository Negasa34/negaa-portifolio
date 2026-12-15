"use client";

import Image from "next/image";
import {
  Award,
  Download,
  ExternalLink,
  Linkedin,
  Mail,
  Phone,
  Printer,
  Github
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import {
  certifications,
  education,
  professionalSummary,
  profile,
  projects,
  skillGroups,
  toolbelt
} from "@/lib/data";

export default function CV() {
  return (
    <section id="cv" className="section cv-section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            kicker="06 / Curriculum Vitae"
            title={
              <>
                Professional
                <br />
                <span className="gold-text">profile &amp; credentials.</span>
              </>
            }
            description="A focused overview of education, technical skills, development projects and verified learning."
          />
        </Reveal>

        <Reveal delay={80}>
          <article className="cv-document" aria-label="Curriculum vitae">
            <header className="cv-header">
              <div>
                <p className="cv-name">{profile.fullName}</p>
                <p className="cv-title">{profile.title}</p>
              </div>
              <div className="cv-actions">
                <a className="btn btn-gold" href={profile.cv.href} download>
                  <Download size={16} aria-hidden="true" />
                  Download CV PDF
                </a>
                <button className="btn btn-outline" type="button" onClick={() => window.print()}>
                  <Printer size={16} aria-hidden="true" />
                  Print CV
                </button>
              </div>
            </header>

            <div className="cv-contact-row">
              <a href={`mailto:${profile.email}`}>
                <Mail size={14} aria-hidden="true" />
                {profile.email}
              </a>
              {profile.phones.map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`}>
                  <Phone size={14} aria-hidden="true" />
                  {phone}
                </a>
              ))}
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={14} aria-hidden="true" />
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <Github size={14} aria-hidden="true" />
                GitHub
              </a>
            </div>

            <div className="cv-layout">
              <aside className="cv-sidebar">
                <section className="cv-block">
                  <h2>Education</h2>
                  {education.map((item) => (
                    <div className="cv-education" key={item.degree}>
                      <h3>{item.school}</h3>
                      <p>{item.degree}</p>
                      <p className="cv-muted">{item.period}</p>
                    </div>
                  ))}
                </section>

                <section className="cv-block">
                  <h2>Technical Skills</h2>
                  {skillGroups.map((group) => (
                    <div className="cv-skill-group" key={group.title}>
                      <h3>{group.title}</h3>
                      <p>{group.skills.join(" · ")}</p>
                    </div>
                  ))}
                  <div className="cv-skill-group">
                    <h3>Tools</h3>
                    <p>{toolbelt.join(" · ")}</p>
                  </div>
                </section>
              </aside>

              <div className="cv-main">
                <section className="cv-block">
                  <h2>Professional Summary</h2>
                  <p className="cv-summary">{professionalSummary}</p>
                </section>

                <section className="cv-block">
                  <h2>Featured Projects</h2>
                  <div className="cv-project-list">
                    {projects.map((project) => (
                      <article className="cv-project" key={project.id}>
                        <div className="cv-project-head">
                          <h3>{project.name}</h3>
                          <span>{project.status}</span>
                        </div>
                        <p>{project.summary}</p>
                        <p className="cv-technologies">
                          <strong>Technologies:</strong> {project.technologies.join(", ")}
                        </p>
                      </article>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            <section className="cv-certifications">
              <div className="cv-cert-heading">
                <h2>Certifications</h2>
                <span><Award size={15} aria-hidden="true" /> 2 verified certificates</span>
              </div>
              <div className="cv-certificate-grid">
                {certifications.map((certificate) => (
                  <article className="cv-certificate" key={certificate.certificateId}>
                    <div className="cv-certificate-image">
                      <Image
                        src={certificate.image}
                        alt={`${certificate.title} certificate`}
                        fill
                        sizes="(max-width: 860px) 100vw, 420px"
                      />
                    </div>
                    <div className="cv-certificate-body">
                      <p className="cv-certificate-provider">{certificate.provider}</p>
                      <h3>{certificate.title}</h3>
                      <p>{certificate.instructor}</p>
                      <p>{certificate.duration} · Completed {certificate.completed}</p>
                      <p className="cv-certificate-id">ID: {certificate.certificateId}</p>
                      <a
                        href={certificate.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Verify certificate
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
