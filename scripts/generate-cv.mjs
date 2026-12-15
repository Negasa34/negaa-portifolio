import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { jsPDF } from "jspdf";

const root = process.cwd();
const outputPath = path.join(root, "public", "cv", "Negasa-Chala-CV.pdf");
const portraitPath = path.join(root, "public", "images", "negasa-portrait.png");
const portrait = `data:image/png;base64,${readFileSync(portraitPath).toString("base64")}`;
const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
const pageWidth = 210;
const pageHeight = 297;
const left = 16;
const right = pageWidth - left;
const contentWidth = right - left;
let y = 0;

const gold = [122, 90, 28];
const walnut = [50, 37, 23];
const ink = [30, 27, 22];
const muted = [76, 72, 64];
const lightRule = [218, 210, 192];
const lineHeight = (size) => size * 0.42;

function setText(color, size, style = "normal") {
  doc.setTextColor(...color);
  doc.setFont("helvetica", style);
  doc.setFontSize(size);
}

function drawRule(x1, y1, x2, y2, color = lightRule, width = 0.25) {
  doc.setDrawColor(...color);
  doc.setLineWidth(width);
  doc.line(x1, y1, x2, y2);
}

function sectionHeading(title) {
  setText(gold, 10, "bold");
  doc.text(title.toUpperCase(), left, y);
  y += 2.5;
  drawRule(left, y, right, y, gold, 0.45);
  y += 6;
}

function paragraph(text, x = left, width = contentWidth, size = 9.2, color = muted) {
  setText(color, size);
  const lines = doc.splitTextToSize(text, width);
  doc.text(lines, x, y, { lineHeightFactor: 1.2 });
  y += lines.length * lineHeight(size) * 1.2;
  return lines.length;
}

function addContactLink(label, text, url, x, baseline) {
  setText(walnut, 8.4, "bold");
  doc.text(`${label}:`, x, baseline);
  const labelWidth = doc.getTextWidth(`${label}: `);
  setText(muted, 8.4);
  doc.textWithLink(text, x + labelWidth, baseline, { url });
}

function drawFooter(pageNumber) {
  drawRule(left, 282, right, 282, gold, 0.35);
  setText(muted, 7.5);
  doc.text("Negasa Chala | Professional CV", left, 288);
  doc.text(`${pageNumber} / 2`, right, 288, { align: "right" });
}

function project(item) {
  const startY = y;
  setText(ink, 11, "bold");
  doc.text(item.name, left, y);
  setText(gold, 7.5, "bold");
  doc.text(item.status.toUpperCase(), right, y, { align: "right" });
  y += 5;

  paragraph(item.summary, left, contentWidth, 8.8);
  y += 1.2;
  setText(walnut, 8.5, "bold");
  doc.text("Technologies:", left, y);
  const labelWidth = doc.getTextWidth("Technologies: ");
  setText(muted, 8.5);
  const technologyLines = doc.splitTextToSize(
    item.technologies.join(", "),
    contentWidth - labelWidth
  );
  doc.text(technologyLines, left + labelWidth, y, { lineHeightFactor: 1.15 });
  y += Math.max(lineHeight(8.5), technologyLines.length * lineHeight(8.5) * 1.15) + 4;
  drawRule(left, y - 1.5, right, y - 1.5, lightRule, 0.2);

  if (y <= startY || y > 235) {
    throw new Error(`Project layout exceeded the available space on page 2: ${item.name}`);
  }
}

function certification(item) {
  setText(ink, 9.5, "bold");
  doc.text(item.title, left, y);
  y += 4.5;

  setText(muted, 8.2);
  doc.text(`${item.provider} | ${item.instructor} | ${item.duration}`, left, y);
  y += 4;
  const certificateDetails = `Completed ${item.completed} | Certificate ID: ${item.certificateId}`;
  const detailLines = doc.splitTextToSize(certificateDetails, contentWidth);
  doc.text(detailLines, left, y, { lineHeightFactor: 1.15 });
  y += detailLines.length * lineHeight(8.2) * 1.15 + 1;

  setText(gold, 8.4, "bold");
  doc.textWithLink("Verify certificate", left, y, { url: item.verificationUrl });
  y += 6;
}

const profile = {
  name: "Negasa Chala",
  title: "Full-Stack Web Developer | AI Engineering Enthusiast",
  location: "Ethiopia",
  email: "chalanegasa82@gmail.com",
  phones: ["+251 934 566 901", "+251 903 585 187"],
  linkedin: "https://www.linkedin.com/in/negasa-chala-66a82b406",
  github: "https://github.com/Negaach1"
};

const summary =
  "Third-year Computer Science student at Ambo University and aspiring Full-Stack Web Developer with growing expertise in AI engineering. Practical experience developing responsive web applications, REST-based software workflows, authentication concepts and AI-powered tools using modern frontend, backend and local AI technologies. Independent project experience includes local coding assistants, RAG and agent-oriented development, with a strong focus on software engineering fundamentals, continuous learning and building useful real-world solutions.";

const skills = [
  {
    title: "Frontend Development",
    items: "HTML5, CSS3, JavaScript, React.js, Next.js, TypeScript, Tailwind CSS"
  },
  {
    title: "Backend Development",
    items: "Node.js, Python, REST APIs, Authentication, Authorization"
  },
  {
    title: "Database",
    items: "MongoDB, Mongoose, PostgreSQL"
  },
  {
    title: "AI Engineering",
    items: "AI Applications, RAG, AI Agents, MCP, Prompt Engineering, Ollama, Qwen2.5-Coder 7B, Local AI Development"
  },
  {
    title: "Tools & Technologies",
    items: "Git, GitHub, VS Code, Linux, Ubuntu, npm"
  }
];

const education = {
  school: "Ambo University",
  degree: "Bachelor's Studies in Computer Science",
  period: "Third-Year Student | In progress"
};

const projects = [
  {
    name: "OdaaCoding",
    status: "In development",
    summary:
      "A local AI coding assistant designed to support Afaan Oromoo and English. It runs on a locally hosted language model so coding help and document workflows can happen on-device.",
    technologies: ["Python", "Streamlit", "Ollama", "Qwen2.5-Coder 7B"]
  },
  {
    name: "LearnHub",
    status: "In development",
    summary:
      "An online learning platform inspired by Udemy, built around student and instructor roles, course delivery and progress tracking.",
    technologies: ["React", "Vite", "Node.js", "Express", "MongoDB", "Mongoose"]
  },
  {
    name: "AquaPulse",
    status: "In development",
    summary:
      "An AI-powered community water platform concept focused on presenting water information and supporting community access through practical digital workflows.",
    technologies: ["Web technologies", "AI-assisted workflows"]
  },
  {
    name: "Personal Developer Portfolio",
    status: "In development",
    summary:
      "A responsive personal portfolio that presents skills, projects, education and certificates in a dark walnut and gold visual identity.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
  }
];

const certifications = [
  {
    title: "AI Engineering Bootcamp: Apps, RAG, Agents & MCP",
    provider: "Udemy",
    instructor: "Arjun Vaid, School of AI",
    duration: "21 Total Hours",
    completed: "November 30, 2026",
    certificateId: "UC-5914b55f-9c75-49d5-962e-f8f155a7f650",
    verificationUrl: "https://ude.my/UC-5914b55f-9c75-49d5-962e-f8f155a7f650"
  },
  {
    title: "JavaScript, jQuery & TypeScript: Full-Stack Web Development",
    provider: "Udemy",
    instructor: "Sara Academy",
    duration: "6 Total Hours",
    completed: "November 17, 2026",
    certificateId: "UC-f51322ed-cf93-469e-a730-14d37583d110",
    verificationUrl: "https://ude.my/UC-f51322ed-cf93-469e-a730-14d37583d110"
  }
];

const photoX = 163;
const photoY = 16;
const photoWidth = 31;
const photoHeight = photoWidth * (906 / 768);

doc.setProperties({
  title: "Negasa Chala - Professional CV",
  subject: "Professional curriculum vitae",
  author: profile.name,
  creator: "Negasa Chala Portfolio"
});

setText(ink, 23, "bold");
doc.text(profile.name, left, 23);
setText(gold, 9.5, "bold");
doc.text(profile.title.toUpperCase(), left, 31);
drawRule(left, 36, photoX - 3, 36, gold, 0.55);

addContactLink("Email", profile.email, `mailto:${profile.email}`, left, 43);
setText(walnut, 8.4, "bold");
doc.text("Phone:", left, 49);
const phoneLabelWidth = doc.getTextWidth("Phone: ");
setText(muted, 8.4);
doc.textWithLink(profile.phones[0], left + phoneLabelWidth, 49, {
  url: `tel:${profile.phones[0].replace(/\s/g, "")}`
});
const secondPhoneX = 77;
doc.textWithLink(profile.phones[1], secondPhoneX, 49, {
  url: `tel:${profile.phones[1].replace(/\s/g, "")}`
});
setText(walnut, 8.4, "bold");
doc.text("Location:", left, 55);
const locationLabelWidth = doc.getTextWidth("Location: ");
setText(muted, 8.4);
doc.text(profile.location, left + locationLabelWidth, 55);
addContactLink("LinkedIn", "linkedin.com/in/negasa-chala-66a82b406", profile.linkedin, left, 61);
addContactLink("GitHub", "github.com/Negaach1", profile.github, 94, 61);

doc.addImage(portrait, "PNG", photoX, photoY, photoWidth, photoHeight, undefined, "MEDIUM");
doc.setDrawColor(...gold);
doc.setLineWidth(0.55);
doc.rect(photoX - 1, photoY - 1, photoWidth + 2, photoHeight + 2);

drawRule(left, 67, right, 67, lightRule, 0.3);
y = 77;
sectionHeading("Professional Summary");
paragraph(summary, left, contentWidth, 9);

y += 4;
sectionHeading("Technical Skills");
for (const group of skills) {
  setText(walnut, 8.6, "bold");
  doc.text(`${group.title}:`, left, y);
  const labelWidth = doc.getTextWidth(`${group.title}: `);
  setText(muted, 8.6);
  const lines = doc.splitTextToSize(group.items, contentWidth - labelWidth);
  doc.text(lines, left + labelWidth, y, { lineHeightFactor: 1.15 });
  y += Math.max(lineHeight(8.6), lines.length * lineHeight(8.6) * 1.15) + 2.2;
}

y += 4;
sectionHeading("Additional Creative Skills");
setText(muted, 9);
doc.text("Video Editing", left, y);
y += 5;

sectionHeading("Education");
setText(ink, 10.5, "bold");
doc.text(education.school, left, y);
y += 5;
setText(muted, 9);
doc.text(education.degree, left, y);
y += 4.5;
setText(gold, 8.5, "bold");
doc.text(education.period, left, y);

drawFooter(1);

doc.addPage();
y = 23;
sectionHeading("Featured Projects");
for (const item of projects) {
  project(item);
}

y += 5;
sectionHeading("Verified Certifications");
for (const item of certifications) {
  certification(item);
}

if (y > 276) {
  throw new Error(`Page 2 content exceeds the printable area (${y.toFixed(1)} mm).`);
}

drawFooter(2);

const dimensions = doc.internal.pageSize;
if (
  doc.getNumberOfPages() !== 2 ||
  Math.abs(dimensions.getWidth() - pageWidth) > 0.01 ||
  Math.abs(dimensions.getHeight() - pageHeight) > 0.01
) {
  throw new Error("The CV must contain exactly two A4 pages.");
}

mkdirSync(path.dirname(outputPath), { recursive: true });
writeFileSync(outputPath, Buffer.from(doc.output("arraybuffer")));
console.log(`Generated two-page CV: ${outputPath}`);
