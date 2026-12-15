import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { navItems, profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="brand" aria-label={`${profile.fullName} — back to top`}>
              <span className="brand-mark" aria-hidden="true">
                NC
              </span>
              <span className="brand-text">
                <span className="brand-name">
                  Negasa <em>Chala</em>
                </span>
                <span className="brand-tag">{profile.shortRole}</span>
              </span>
            </a>
            <p>
              Building thoughtful web applications and practical AI tools from Ethiopia.
            </p>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <p className="footer-heading">Explore</p>
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <p className="footer-heading">Connect</p>
            <ul>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <Github size={15} aria-hidden="true" />
                  GitHub
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={15} aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>
                  <Mail size={15} aria-hidden="true" />
                  Email
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-top-link">
            <a href="#home" className="back-to-top">
              Back to top
              <span aria-hidden="true">
                <ArrowUp size={16} />
              </span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} <strong>Negasa Chala.</strong> All rights reserved.
          </p>
          <p className="footer-built">
            Designed &amp; built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
