import { ASSETS, ROUTES } from "@/lib/constants";

export const pages = [
  { path: ROUTES.HOME, label: "Portfolio" },
  { path: ROUTES.TWO_D, label: "Overview and work experience" },
  { path: ROUTES.TWO_D_ABOUT, label: "About me" },
  { path: ROUTES.TWO_D_PROJECTS, label: "Projects and open-source contributions" },
  { path: ROUTES.TWO_D_SOCIALS, label: "Socials" },
  { path: ROUTES.THREE_D, label: "Interactive 3D desk" },
];

export const directory = [
  ...pages.slice(1),
  { path: ASSETS.RESUME_PDF, label: "Résumé" },
  { path: ROUTES.MARKDOWN_INDEX, label: "Markdown index" },
  { path: ROUTES.FULL_PORTFOLIO, label: "Complete portfolio in Markdown" },
];
