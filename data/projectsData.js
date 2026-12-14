export const projectsData = [
  {
    title: "AgentFlow (agenticAI)",
    link: "",
    tech: ["MCP", "Azure OpenAI", "n8n", "QuickBooks", "Python", "Flask", "PostgreSQL", "Docker"],
    description:
      "My main work: the multi-agent layer. An orchestrator chat checks each user's role, routes the message to the right department agent with Azure OpenAI and returns one answer. Each agent runs as an n8n workflow on our server with its own QuickBooks MCP tools, and agents ask each other for data through an Ask Another Department tool.",
  },
  {
    title: "Transfinity – Fashion E-Commerce",
    link: "https://transfinity.shop",
    visual: "api",
    tech: ["Django REST Framework", "React", "TypeScript", "PostgreSQL", "Razorpay", "JWT", "Vercel", "Render"],
    description:
      "Live full-stack fashion store with 12 DRF apps and 110+ API routes covering cart, wishlist, orders, coupons, and reviews. Razorpay payments, Google sign-in, and JWT auth; frontend on Vercel, API on Render with Neon PostgreSQL.",
  },
  {
    title: "Bun & Brownie – Bakery Website",
    link: "https://bun-and-brownie.vercel.app",
    visual: "cms",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Neon Postgres", "Vercel Blob"],
    description:
      "Live site for a Tumkur bakery with menu and content managed through an admin CMS backed by Neon Postgres and Vercel Blob.",
  },
  {
    title: "Instagram Reel Auto-Poster",
    link: "https://github.com/Doobieshankar/Instagram-Reel-Auto-Poster",
    visual: "pipeline",
    tech: ["Python", "Ollama", "Stable Diffusion", "FastAPI", "Coqui TTS", "MoviePy"],
    description:
      "Fully local 6-stage generative AI pipeline (Ollama > ComfyUI/Stable Diffusion > Coqui TTS > MoviePy 1080x1920) with an LLM moderation check before publishing through the Instagram Graph API.",
  },
  // Earlier work, shown as a compact list.
  {
    archived: true,
    title: "Next.js Landing Page (Deployed on Vercel)",
    link: "https://neonfashiontirupur.vercel.app/",
    tech: ["Next.js", "Framer Motion", "Tailwind CSS", "Vercel"],
    description:
      "Developed and deployed a landing page on Vercel with smooth animations and scrolling effects using Framer Motion.",
  },
  {
    archived: true,
    title: "Vite + React Portfolio using Three.js",
    link: "https://doobieshankar.github.io/portfolio/",
    tech: ["React.js", "Three.js", "EmailJS", "GitHub", "Tailwind CSS"],
    description:
      "Built a dynamic 3D portfolio using React and Three.js, showcasing interactive animations and smooth user experience. Integrated EmailJS for seamless contact functionality.",
  },
  {
    archived: true,
    title: "React + Python E-Commerce (In Progress)",
    link: "https://github.com/Doobieshankar/react-vite-with-python",
    tech: [
      "React.js",
      "Django REST Framework",
      "ShadCN UI",
      "SQL",
      "Redux Toolkit",
    ],
    description:
      "Full-stack web application with Django REST Framework backend and React frontend. Features authentication, Redux state management, and persistent sessions.",
  },
  {
    archived: true,
    title: "MERN E-Commerce Website (In Progress)",
    link: "https://github.com/Doobieshankar/Ecommerce-MERN-JVL",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js", "Stripe"],
    description:
      "Full-stack e-commerce platform with authentication, product catalog, shopping cart, and admin management. REST APIs with MongoDB for data storage.",
  },
  {
    archived: true,
    title: "Hosting a Static Website on AWS",
    link: "https://drive.google.com/drive/folders/1WRgXb3HPDaS0NzZ46B729-XSHcZr6w-W?usp=sharing",
    tech: ["S3", "Route 53", "CloudFront", "Freenom", "ssl certificate"],
    description:
      "Hosted a static website on AWS using S3, Route 53, and CloudFront with a free domain from Freenom. PDF documentation available on Google Drive.",
  },
];
