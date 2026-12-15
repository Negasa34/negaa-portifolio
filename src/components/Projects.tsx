import { ArrowUpRight, Check, Clock3, Github } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { profile, projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            kicker="03 / Featured Projects"
            title={
              <>
                Work in progress,
                <br />
                <span className="gold-text">built with intent.</span>
              </>
            }
            description="Four projects across local AI tooling, online learning, community water technology and this developer portfolio. Each project is identified honestly, including work that remains under development."
          />
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const featured = index === 0;

            return (
              <Reveal
                key={project.id}
                delay={index * 100}
                className={`project-cell${featured ? " is-featured" : ""}`}
              >
                <article className={`project-card${featured ? " is-featured" : ""}`}>
                  <div className={`project-visual variant-${index + 1}`} aria-hidden="true">
                    <span className="project-number">{project.number}</span>
                    <span className="project-emblem">
                      <Icon size={38} strokeWidth={1.25} />
                    </span>
                    <span className="project-visual-note">Concept visual</span>
                  </div>

                  <div className="project-body">
                    <div className="project-topline">
                      <span className="project-status">
                        <span className="status-dot" aria-hidden="true" />
                        {project.status}
                      </span>
                      <span className="project-category">{project.category}</span>
                    </div>

                    <h3>{project.name}</h3>
                    <p className="project-summary">{project.summary}</p>

                    <ul className="project-features">
                      {project.features.map((feature) => (
                        <li key={feature}>
                          <Check size={14} aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <ul className="tech-list" aria-label={`${project.name} technologies`}>
                      {project.technologies.map((technology) => (
                        <li className="tech-tag" key={technology}>
                          {technology}
                        </li>
                      ))}
                    </ul>

                    <p className="project-note">
                      <Clock3 size={14} aria-hidden="true" />
                      Source &amp; live demo coming when public
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="projects-foot">
            <p>
              <span className="text-gold-light">A note on honesty:</span> these projects are
              active works in progress. No deployment links or repositories are listed until
              they are genuinely available.
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow"
            >
              <Github size={16} aria-hidden="true" />
              View GitHub profile
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
