import Image from "next/image";
import { ArrowUpRight, Award, ExternalLink } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="section certification-section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            kicker="05 / Verified learning"
            title={
              <>
                Learning with
                <br />
                <span className="gold-text">proof behind it.</span>
              </>
            }
            description="Professional development through focused, instructor-led learning. Each certificate links to its Udemy verification page."
          />
        </Reveal>

        <div className="certification-grid">
          {certifications.map((certificate, index) => (
            <Reveal
              key={certificate.certificateId}
              delay={index * 100}
              className="certification-cell"
            >
              <article className="certification-card">
                <a
                  className="certification-artwork"
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View and verify ${certificate.title}`}
                >
                  <Image
                    src={certificate.image}
                    alt={`${certificate.title} certificate issued by Udemy`}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 560px"
                  />
                  <span className="certification-artwork-link" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </a>

                <div className="certification-content">
                  <div className="certification-eyebrow">
                    <Award size={16} aria-hidden="true" />
                    <span>Verified certificate · Udemy</span>
                  </div>
                  <h3>{certificate.title}</h3>
                  <p className="certification-instructor">{certificate.instructor}</p>

                  <dl className="certification-details">
                    <div>
                      <dt>Completed</dt>
                      <dd>{certificate.completed}</dd>
                    </div>
                    <div>
                      <dt>Course length</dt>
                      <dd>{certificate.duration}</dd>
                    </div>
                  </dl>

                  <p className="certification-id">
                    Certificate ID <span>{certificate.certificateId}</span>
                  </p>

                  <a
                    className="certification-verify"
                    href={certificate.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify certificate
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
