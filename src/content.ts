import dime from "./assets/cover.png";
import valops from "./assets/ascent.jpg";
import til from "./assets/til.png";
import snaek from "./assets/skins.png";
import trade from "./assets/dime-trade.png";
import matchup from "./assets/matchup.png";
import research from "./assets/research.png";
import calculator from "./assets/snaek-trade.jpg";

export const contact = {
  email: "hpm3ep@virginia.edu",
  github: "https://github.com/mythiipanda",
  linkedin: "https://www.linkedin.com/in/tonyylin/",
  resume: "/Tony_Lin_resume.pdf",
};

export const projects = [
  {
    name: "Dime",
    url: "https://mythiipanda.github.io/dime/",
    detail: "An NBA agent that simulates trades and shows how each team’s payroll changes.",
    image: dime,
    preview: trade,
    crop: "50% 0%",
    zoom: 1,
  },
  {
    name: "VALOPS",
    url: "https://mythiipanda.github.io/valops/",
    detail: "Match predictions and map comparisons for Valorant Champions Shanghai.",
    image: valops,
    preview: matchup,
    crop: "50% 50%",
    zoom: 1,
  },
  {
    name: "TDILEARNED",
    url: "https://til-seven.vercel.app/",
    detail: "A research agent that turns a topic into an interactive mind map with citations.",
    image: til,
    preview: research,
    crop: "50% 62%",
    zoom: 1.2,
  },
  {
    name: "Snaek’s Value List",
    url: "https://snaekvaluelist.netlify.app/skins",
    detail: "A Counter Blox price guide and trade calculator used by 1,000 players each month.",
    image: snaek,
    preview: calculator,
    crop: "50% 80%",
    zoom: 1.47,
  },
];

export const experience = [
  {
    org: "Humana",
    role: "Enterprise AI Intern",
    when: "Summer 2026",
    detail: "Built an eval framework for a healthcare compliance AI system.",
  },
  {
    org: "NIST",
    role: "AI/ML Intern",
    when: "Summer 2025",
    detail: "Built a RAG pipeline for an internal helpdesk agent.",
  },
  {
    org: "ML@UVA × LMI",
    role: "ML Evaluation Intern",
    when: "2024–25",
    detail: "Benchmarked RAG architectures over government documents.",
  },
];
