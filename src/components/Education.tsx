import { BookOpen, GraduationCap } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { education, profile } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="section section-tint">
      <div className="shell">
        <Reveal>
          <SectionHeading
            kicker="04 / Education"
            title={
              <>
                Learning is a
                <br />
                <span className="gold-text">continuous practice.</span>
              </>
            }
            description="Formal third-year study in Computer Science at Ambo University, paired with deliberate independent work in modern web development and AI engineering."
          />
        </Reveal>

        <div className="education-grid">
          <div className="timeline">
            {education.map((item, index) => (
              <Reveal key={item.degree} delay={index * 110} className="timeline-cell">
                <article className="timeline-item">
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-card">
                    <div className="timeline-topline">
                      <span className="timeline-period">{item.period}</span>
                      <span className="timeline-status">{item.status}</span>
                    </div>
                    <h3>{item.degree}</h3>
                    <p className="timeline-school">
                      <GraduationCap size={15} aria-hidden="true" />
                      {item.school}
                    </p>
                    <p className="timeline-description">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={160}>
            <aside className="edu-aside" aria-label="Learning approach">
              <span className="edu-aside-icon" aria-hidden="true">
                <BookOpen size={22} strokeWidth={1.5} />
              </span>
              <p className="card-kicker">Currently</p>
              <h3>Computer Science Student</h3>
              <p>
                Studying at {profile.university} while building full-stack and AI projects
                outside the classroom. Every project in this portfolio is part of that
                learning process.
              </p>
              <div className="edu-aside-rule" />
              <p className="edu-aside-note">
                <span aria-hidden="true">✦</span>
                Learning in public, one build at a time.
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
