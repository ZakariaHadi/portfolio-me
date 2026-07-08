/* ============================================================
   CONTENU — ENGLISH  (based on Zakaria Hadi's CV)
   Edit the object below freely.
   Loaded via <script> → works locally AND after export.
   ============================================================ */
window.ZH_CONTENT = window.ZH_CONTENT || {};
window.ZH_CONTENT.en = {
  "lang": "en",
  "person": {
    "first": "Zakaria",
    "last": "Hadi",
    "initials": "ZH",
    "role": "Senior Backend & DevSecOps Engineer",
    "tagline": "Backend & DevOps engineer — distributed architectures, cloud-native and AI-centric platforms, from design to production.",
    "email": "hadizakaria@yahoo.com",
    "phone": "+33 7 66 76 94 76",
    "location": "Paris, France",
    "links": [
      { "label": "GitHub", "url": "https://github.com/ZakariaHadi", "display": "github.com/ZakariaHadi" },
      { "label": "LinkedIn", "url": "https://www.linkedin.com/in/zakaria-hadi/", "display": "linkedin.com/in/zakaria-hadi" }
    ]
  },
  "ui": {
    "designSystem": "Design System",
    "openPortfolio": "Open the portfolio",
    "turnHintBefore": "Turn with",
    "scrollClose": "Scroll to close",
    "coverWord": "Cover",
    "themeToLight": "Light",
    "themeToDark": "Dark",
    "langLabel": "EN",
    "langOther": "FR"
  },
  "cover": {
    "kicker": "Portfolio · MMXXVI",
    "role": "Senior Backend & DevSecOps Engineer",
    "open": "Open the portfolio"
  },
  "cv": "assets/Zakaria-Hadi-CV.pdf",
  "closing": {
    "title": "Contact",
    "thanksTitle": "Thank you",
    "thanksNote": "Thanks for reading through this portfolio. Let's close the book — and keep in touch.",
    "kicker": "Let's stay in touch",
    "desc": "Backend & DevSecOps engineer based in Paris. Find my code, my background and my resume below.",
    "github": "GitHub",
    "linkedin": "LinkedIn",
    "cvLabel": "Download resume"
  },
  "nav": [
    { "key": "cover", "label": "Cover" },
    { "key": "about", "label": "About" },
    { "key": "education", "label": "Projects" },
    { "key": "experience", "label": "Experience" },
    { "key": "skills", "label": "Skills" }
  ],
  "spreads": {
    "about": {
      "title": "About",
      "left": {
        "eyebrow": "Curriculum Vitae",
        "intro": "A Backend & DevOps engineer, I build cloud-native distributed architectures and AI-centric platforms — from technical design through to production operations.",
        "meta": [
          { "k": "Email", "type": "email" },
          { "k": "Phone", "type": "phone" },
          { "k": "Based", "type": "location" },
          { "k": "Links", "type": "links" }
        ]
      },
      "right": {
        "eyebrow": "Profile",
        "title": "A note on the work",
        "note": "Six years building distributed architectures, cloud-native platforms and AI-centric solutions. Expert in Python/Django and JavaScript/Node, infrastructure and service orchestration, DevSecOps and MLOps — I work across the whole chain, from technical design to production, to build systems that are performant, robust, scalable and built to evolve.",
        "stats": [
          { "num": "6", "lab": "Years of experience" },
          { "num": "3", "lab": "AI platforms shipped" },
          { "num": "670 GB", "lab": "Indexed data (IRIS)" }
        ],
        "strengthsLabel": "Key strengths",
        "strengths": ["Distributed systems", "Cloud-native", "DevSecOps", "MLOps"],
        "quote": "From design to production: a good system should be performant, robust and scalable — and stay that way without you having to think about it."
      }
    },
    "education": {
      "title": "Projects",
      "left": {
        "eyebrow": "Selected work",
        "title": "Featured projects",
        "intro": "Three platforms designed and industrialised at Egis Group, at the crossroads of back-end, cloud and AI.",
        "entries": [
          { "yr": "RAG platform", "deg": "IRIS — large-scale document search", "school": "Semantic search, generative AI and an LLM-based conversational chat over 670+ GB of documents (PDF, DOCX) for contextualised answers." },
          { "yr": "LLM-driven", "deg": "Velocity — secure artifact deployment", "school": "MCP server \u201cgitlab-gateway\u201d, multi-tenant deployment tunnel isolated per project, dynamic Docker & GitLab CI templates." },
          { "yr": "Full-stack AI", "deg": "SustainEcho — building life-cycle analysis", "school": "Django/React platform, AWS infrastructure, NLP inference cost optimisation via AWS Lambda." }
        ],
        "tagsLabel": "Key technologies",
        "tags": ["RAG", "MCP", "ElasticSearch", "OpenAI", "Django", "React", "AWS Lambda"]
      },
      "right": {
        "eyebrow": "Focus",
        "title": "Velocity — LLM-driven deployment",
        "intro": "A closer look at the platform that makes artifact deployment natively consumable by LLM agents, in a secure environment.",
        "entries": [
          { "yr": "MCP", "deg": "\u201cgitlab-gateway\u201d server", "school": "Exposes an artifact-deployment service natively consumable by LLM models." },
          { "yr": "Isolation", "deg": "Multi-tenant tunnel", "school": "Per-project network isolation guaranteeing strict separation of each artifact's environments." },
          { "yr": "Automation", "deg": "Dynamic templates", "school": "Dockerfile & GitLab CI generated from the chosen stack, with quality and security controls built in." }
        ],
        "metaLabel": "Observability",
        "meta": [
          { "k": "Monitoring", "v": "Prometheus · Loki · Grafana · Sentry" },
          { "k": "Dashboard", "v": "Resource-usage metrics per deployed artifact" }
        ]
      }
    },
    "experience": {
      "title": "Experience",
      "left": {
        "eyebrow": "Career",
        "title": "Experience",
        "intro": "Senior Backend & DevSecOps Engineer at Egis Group — six years on a single platform, from architecture through to production.",
        "timeline": [
          { "yr": "Sep 2020 — Jul 2026 · 6 yrs", "role": "Senior Backend & DevSecOps Engineer", "org": "Egis Group — Paris" }
        ],
        "scopeLabel": "Scope",
        "scope": ["Microservices architecture", "Security / ISO 27001", "CI/CD", "Kubernetes", "Observability"]
      },
      "right": {
        "eyebrow": "Impact",
        "title": "Responsibilities & achievements",
        "intro": "At Egis Group —",
        "bullets": [
          "Distributed, event-driven microservices architecture with gRPC inter-service communication.",
          "Python/Django REST APIs with asynchronous processing via Celery & Redis.",
          "Hybrid search engine: ElasticSearch (vector + full-text + metadata) and OpenAI embeddings.",
          "GitLab CI/CD pipelines (tests, SonarQube, Trivy scans) and ISO 27001 compliance.",
          "Centralised auth with Keycloak (OAuth2/OIDC/SSO), Kubernetes orchestration (Helm), observability with Prometheus/Grafana/Sentry."
        ],
        "stats": [
          { "num": "6", "lab": "Years at Egis" },
          { "num": "3", "lab": "Flagship platforms" },
          { "num": "ISO 27001", "lab": "Security compliance" }
        ]
      }
    },
    "skills": {
      "title": "Skills",
      "left": {
        "eyebrow": "Craft",
        "title": "Technical skills",
        "intro": "Depth shown as proficiency — the result of six years in production.",
        "skills": [
          { "name": "Python / Django", "lvl": "Expert", "pct": 95 },
          { "name": "DevSecOps & CI/CD", "lvl": "Expert", "pct": 90 },
          { "name": "Cloud & Kubernetes", "lvl": "Expert", "pct": 88 },
          { "name": "Distributed systems", "lvl": "Advanced", "pct": 88 },
          { "name": "AI / MLOps (RAG, LLM)", "lvl": "Advanced", "pct": 80 },
          { "name": "JavaScript / Node", "lvl": "Advanced", "pct": 78 }
        ],
        "note": "Levels reflect years in practice, not a self-graded scale."
      },
      "right": {
        "eyebrow": "Stack",
        "title": "Tools & methods",
        "groups": [
          { "label": "Languages", "tags": ["Python", "JS / TypeScript", "Go", "Java", "Bash", "SQL / PLSQL"] },
          { "label": "Backend & APIs", "tags": ["Django REST", "Node.js / Next.js", "FastMCP", "AWS Lambda / Zappa", "Spring MVC"] },
          { "label": "Cloud & Infra", "tags": ["AWS", "Terraform / Terragrunt", "Kubernetes", "Docker", "Helm", "Nginx"] },
          { "label": "DevSecOps", "tags": ["GitLab CI/CD", "ArgoCD", "GitHub Actions", "SonarQube", "Trivy"] },
          { "label": "Messaging & Data", "tags": ["Celery", "RabbitMQ", "Kafka", "Redis", "ElasticSearch"] },
          { "label": "Observability", "tags": ["Prometheus", "Grafana", "Sentry", "ELK Stack"] }
        ],
        "note": "Tools change; judgement compounds. That's where I invest the most."
      }
    }
  },
  "afterword": {
    "kicker": "Continued — Beyond the Pages",
    "title": "A few projects the book",
    "titleEm": "barely details",
    "lede": "Two flagship platforms built at Egis Group, a snapshot of the stack, the languages I speak, and an open invitation to start a conversation.",
    "featured": [
      {
        "tag": "Featured Project · Egis Group",
        "title": "IRIS — RAG document-search platform",
        "desc": "Semantic search, generative AI and an LLM-based conversational chat over 670+ GB of documents (PDF, DOCX), for contextualised answers and better access to knowledge.",
        "meta": ["RAG", "ElasticSearch", "OpenAI", "Django"],
        "section": "experience"
      },
      {
        "tag": "Featured Project · Egis Group",
        "title": "Velocity — LLM-driven artifact deployment",
        "desc": "MCP server \u201cgitlab-gateway\u201d consumable by LLM agents, isolated multi-tenant deployment tunnel, dynamic Docker & GitLab CI templates.",
        "meta": ["MCP", "Kubernetes", "GitLab CI", "Multi-tenant"],
        "section": "education"
      }
    ],
    "certs": {
      "tag": "The stack at a glance",
      "title": "Domains",
      "items": [
        { "yr": "API", "nm": "Django REST · gRPC · FastMCP", "by": "Backend" },
        { "yr": "Cloud", "nm": "AWS · Kubernetes · Terraform", "by": "Infra" },
        { "yr": "CI/CD", "nm": "GitLab CI · ArgoCD · Trivy", "by": "DevSecOps" },
        { "yr": "AI", "nm": "RAG · embeddings · ElasticSearch", "by": "MLOps" }
      ]
    },
    "testimonial": {
      "tag": "How I work",
      "quote": "I work across the whole chain — from technical architecture to production operations — to deliver systems that are performant, secure and scalable, built to last.",
      "by": "— Zakaria Hadi"
    },
    "interests": {
      "tag": "Languages",
      "title": "Languages spoken",
      "desc": "Day to day, and in professional and technical settings.",
      "items": ["Arabic — native", "French — fluent", "English — fluent"]
    },
    "contact": {
      "tag": "Get in Touch",
      "title": "Let's build something reliable.",
      "desc": "Backend & DevSecOps engineer based in Paris — open to conversations around back-end, cloud-native and AI platforms.",
      "primary": "Write to Zakaria",
      "ghost": "View GitHub profile"
    },
    "foot": "Zakaria Hadi · Portfolio · MMXXVI"
  }
};
