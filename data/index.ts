export const navItems = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Hobbies", link: "/hobbies" },
  { name: "Projects", link: "/#projects" },
  { name: "Contact", link: "/#contact" },
];

export const gridItems = [
  {
    id: 1,
    title:
      "I build evidence-first software: tested behavior, explicit assumptions, and reproducible results.",
    description: "",
  },
  {
    id: 2,
    title: "Newton School of Technology | B.Tech CS Student",
    description: "",
  },
  {
    id: 3,
    title: "Python, TypeScript, SQL, and modern web systems",
    description: "FastAPI · React · PostgreSQL · scikit-learn · GitHub Actions",
  },
  {
    id: 4,
    title: "Targeting 2027 Quant, ML, and software engineering internships.",
    description: "",
  },
  {
    id: 5,
    title:
      "Solving problems through systems thinking, defensive engineering, and measurable verification.",
    description: "Quant research · ML integrity · full-stack systems",
  },
  {
    id: 6,
    title: "Always open to collaboration and new opportunities.",
    description: "",
  },
];

export const projects = [
    {
      id: 1,
      title: "TradeLab",
      scope: "Original · Quant/SWE",
      des: "NSE strategy research and paper-trading platform with backtests, walk-forward validation, cost modeling, and broker integration.",
      evidence: "1,284 backend and 96 browser tests pass; runtime dependency audits are clean.",
      tags: ["FastAPI", "React", "Playwright"],
      link: "https://github.com/Silence91169/TradeLab",
      reviewLink: "https://github.com/Silence91169/TradeLab/pull/1",
    },
    {
      id: 2,
      title: "Order Book Imbalance Study",
      scope: "Original · Quant research",
      des: "Crypto market-microstructure pipeline for collecting order books and replaying imbalance signals against realistic costs.",
      evidence: "61 tests and the dependency audit pass; deadline and required-task failures are regression-tested.",
      tags: ["Python", "WebSocket", "Market microstructure"],
      link: "https://github.com/Silence91169/order-book-imbalance-study",
      reviewLink: "https://github.com/Silence91169/order-book-imbalance-study/pull/1",
    },
    {
      id: 3,
      title: "Pneumonia Screening",
      scope: "Group · ML research",
      des: "Research prototype comparing HOG-SVM and transfer-learned CNN approaches for chest X-ray screening.",
      evidence: "68 tests, Streamlit smoke coverage, checksum-verified loading, and a clean runtime audit.",
      tags: ["scikit-learn", "PyTorch", "Streamlit"],
      link: "https://github.com/Silence91169/pneumonia-screening-ml-dl",
      reviewLink: "https://github.com/Silence91169/pneumonia-screening-ml-dl/pull/8",
    },
    {
      id: 4,
      title: "MediVault",
      scope: "Group · Full stack",
      des: "Role-based medical-record workflow built with React, Express, and PostgreSQL.",
      evidence: "56 unit, API, and browser checks pass; production dependency audits are clean.",
      tags: ["React", "Express", "PostgreSQL"],
      link: "https://github.com/Silence91169/MediVault",
      reviewLink: "https://github.com/Silence91169/MediVault/pull/11",
    },
    {
      id: 5,
      title: "Private Network Service",
      scope: "Group · Systems",
      des: "Four-machine lab using DNS, nginx TLS proxying, backend failover, and scoped PF rules.",
      evidence: "Local and Linux CI suites pass; malformed Host values no longer terminate either backend.",
      tags: ["nginx", "DNS/TLS", "Node.js"],
      link: "https://github.com/Silence91169/CN_Private-Service_Project",
      reviewLink: "https://github.com/Silence91169/CN_Private-Service_Project/pull/2",
    },
    {
      id: 6,
      title: "GeoVal",
      scope: "Group · ML product",
      des: "Streamlit property-estimation app with artifact checksums, schema validation, and safe optional explanations.",
      evidence: "11 tests and runtime audit pass; historical model metrics remain explicitly qualified.",
      tags: ["Python", "scikit-learn", "Model integrity"],
      link: "https://github.com/Silence91169/GeoVal",
      reviewLink: "https://github.com/Silence91169/GeoVal/pull/11",
    },
  ];

export const highlights = [
  {
    title: "Quality engineering",
    description:
      "Automated tests, pinned CI, dependency audits, and regression coverage across the selected portfolio.",
  },
  {
    title: "Quantitative systems",
    description:
      "Backtesting, walk-forward validation, market microstructure, realistic costs, and explicit no-look-ahead controls.",
  },
  {
    title: "ML integrity",
    description:
      "Checksum-before-load controls, compatible runtimes, defensive inputs, and transparent metric provenance.",
  },
  {
    title: "Systems and product",
    description:
      "React and backend products alongside DNS, TLS, reverse proxying, failover, and network diagnostics.",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Verified test depth",
    desc: "TradeLab alone passes 1,380 backend and browser tests; five additional selected projects have focused local and CI coverage.",
    className: "md:col-span-2",
  },
  {
    id: 2,
    title: "Quant correctness",
    desc: "Next-candle execution, adverse same-bar ordering, slippage, costs, replay, and null-market controls are exercised in tested code.",
    className: "md:col-span-2",
  },
  {
    id: 3,
    title: "Security and failure handling",
    desc: "Model artifacts are verified before deserialization, uploads are bounded, malformed network inputs fail safely, and production audits are clean on the selected reviews.",
    className: "md:col-span-2",
  },
  {
    id: 4,
    title: "Honest evidence",
    desc: "Historical ML metrics, restricted deployments, group attribution, and environment-dependent lab results are labeled rather than presented as reproduced facts.",
    className: "md:col-span-2",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    link: "https://github.com/Silence91169",
  },
  {
    id: 2,
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/shitanshu-singh-061272323/",
  },
  {
    id: 3,
    name: "LeetCode",
    link: "https://leetcode.com/u/Silence1109/",
  },
  {
    id: 4,
    name: "Codeforces",
    link: "https://codeforces.com/profile/Silence49",
  },
];
