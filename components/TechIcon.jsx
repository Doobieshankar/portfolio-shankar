import {
  siPython, siFlask, siFastapi, siDjango, siPostgresql, siSqlalchemy, siJsonwebtokens,
  siReact, siTypescript, siNextdotjs, siVite, siTailwindcss, siDocker, siGit, siLinux,
  siNginx, siVercel, siRender, siLangchain, siLanggraph, siOpenai, siOllama, siN8n,
  siRazorpay, siQuickbooks, siPandas, siFramer, siThreedotjs, siMysql, siMongodb,
  siNodedotjs, siExpress, siRedux, siStripe, siJavascript, siShadcnui, siPytorch,
  siHuggingface, siInstagram, siGithub, siSlack, siHubspot, siModelcontextprotocol, siOpenjdk,
  siGmail, siGooglesheets,
} from "simple-icons";

// Labels used in the data files -> the brand's own icon.
const ICONS = {
  Python: siPython, Flask: siFlask, FastAPI: siFastapi, "Django REST Framework": siDjango,
  Django: siDjango, PostgreSQL: siPostgresql, "Neon Postgres": siPostgresql, SQLAlchemy: siSqlalchemy,
  JWT: siJsonwebtokens, React: siReact, "React.js": siReact, TypeScript: siTypescript,
  "Next.js": siNextdotjs, Vite: siVite, "Tailwind CSS": siTailwindcss, Docker: siDocker, Git: siGit,
  Linux: siLinux, Nginx: siNginx, Vercel: siVercel, "Vercel Blob": siVercel, Render: siRender,
  LangChain: siLangchain, LangGraph: siLanggraph, "OpenAI API": siOpenai, "Azure OpenAI": siOpenai,
  Ollama: siOllama, n8n: siN8n, "n8n workflow automation": siN8n, Razorpay: siRazorpay,
  QuickBooks: siQuickbooks, Pandas: siPandas, "Framer Motion": siFramer, "Three.js": siThreedotjs,
  MySQL: siMysql, MongoDB: siMongodb, "Node.js": siNodedotjs, "Express.js": siExpress,
  "Redux Toolkit": siRedux, Stripe: siStripe, JavaScript: siJavascript, "ShadCN UI": siShadcnui,
  PyTorch: siPytorch, "Hugging Face": siHuggingface, Instagram: siInstagram, GitHub: siGithub,
  Slack: siSlack, HubSpot: siHubspot, MCP: siModelcontextprotocol, "MCP tools": siModelcontextprotocol,
  Java: siOpenjdk, Gmail: siGmail, "Google Sheets": siGooglesheets,
};

// Near-black brand colours (Next.js, Vercel, Ollama…) would vanish on the dark page.
const visible = (hex) => {
  const n = parseInt(hex, 16);
  const lum = 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return lum < 70 ? "#e8e8ea" : `#${hex}`;
};

export const hasIcon = (label) => Boolean(ICONS[label]);

const TechIcon = ({ name, className = "size-4" }) => {
  const icon = ICONS[name];
  if (!icon) return null;
  return (
    <svg role="img" aria-label={icon.title} viewBox="0 0 24 24" className={className} fill={visible(icon.hex)}>
      <path d={icon.path} />
    </svg>
  );
};

export default TechIcon;
