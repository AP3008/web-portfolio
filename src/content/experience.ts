import { employer } from "./profile";

interface WorkEntry {
  company: string;
  role: string;
  dates: string;
  bullets: string[];
  url?: string;
}

export const WORK_EXPERIENCE: WorkEntry[] = [
  {
    company: "Cybex GmbH",
    role: "E-Com Advanced Data Analyst Intern",
    dates: "May 2026 – Aug 2026",
    bullets: [
      "Owned 3 production ETL pipelines in Microsoft Fabric (Python notebooks), ingesting warehouse logistics and PayPal payment data hourly from SFTP and API sources into a ~10M-row Lakehouse using Medallion architecture.",
      "Built AI data agents in Microsoft Fabric & Copilot Studio that automated weekly executive reporting, drafting management emails directly from live Fabric data with a human-in-the-loop approval step.",
      "Shipped an end-to-end Consumer Service dashboard, writing PostgreSQL queries and delivering the Power BI report adopted across the customer service department.",
    ],
  },
  {
    company: employer.label,
    role: "Full-Stack Developer",
    dates: "Jan 2026 – Present",
    bullets: [
      "Shipped marketing landing page in Next.js + React, integrating authentication with the startup's backend for a startup backed by $10K in pre-seed funding.",
    ],
    url: employer.url,
  },
  {
    company: "MotiveMinds Pvt. Ltd.",
    role: "IT Intern",
    dates: "Jun 2025 – Jul 2025",
    bullets: [
      "Automated 5+ internal IT workflows using MuleSoft Anypoint Studio and integrated multiple REST/SOAP APIs, reducing manual processing time by 25%.",
    ],
  },
  {
    company: "Cybex GmbH",
    role: "IT & Operations Intern",
    dates: "Jun 2023 – Aug 2023",
    bullets: [
      "Resolved 15+ IT support tickets within a global e-commerce environment spanning manufacturing and logistics operations.",
    ],
  },
];
