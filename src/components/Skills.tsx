import { Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups, toolbelt } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section section-tint">
      <div className="shell">
        <Reveal>
          <SectionHeading
            kicker="02 / Technical Skills"
            title={
              <>
                A toolkit built for
                <br />
                <span className="gold-text">web and intelligence.</span>
              </>
            }
            description="The technologies I use to design interfaces, build APIs and experiment with local AI. I learn by building, testing and refining real projects."
          />
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={index * 90} className="skill-cell">
                <article className="skill-card">
                  <span className="skill-index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="skill-icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={1.6} />
                  </span>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul className="skill-tags" aria-label={`${group.title} technologies`}>
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="toolbelt">
            <span className="toolbelt-label">
              <Sparkles size={14} aria-hidden="true" />
              Also working with
            </span>
            <ul>
              {toolbelt.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
