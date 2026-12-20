const PROJECTS = {
  gullyandco: {
    order: 1,
    slug: "gullyandco",
    category: "Strategic Design · Team Project",
    name: "Gully & Co.",
    heading: "Strategic Design: Gully & Co.",
    tagline: "Street food is everywhere. The system behind it isn't.",
    description: "Independent street-food vendors cook food people love, but lack the infrastructure, visibility and support to grow, while customers want that same food in a clean, well-run place. <strong>Gully &amp; Co.</strong> connects the two through a B2B2C model: we lease underused property and curate independent vendors into a managed destination, <strong>Tadka Nagri</strong>, then take the same vendor network to offices, colleges and private events through <strong>Gully Catering</strong>. Vendors keep their recipes, names and pricing; we provide the space, hygiene standards, technology and customers. Built with a four-person team (Akshita Karlekar, Palak Jain, Tulika Gupta and me), we took it from problem reframing, market sizing and competitor mapping through value-proposition canvases, personas and journey maps for five stakeholders, to the brand, a 50-risk register, a five-year financial model and a working web app, which was tested with 15 consumers and 12 vendors. The investor pitch and the live prototype are below, and every supporting document has its own button.",
    role: "Venture strategy, service &amp; business design, brand identity, web app prototype",
    tags: ["Strategic Design", "Business Model", "Branding", "Web Prototype", "Team Project"],
    cover: "images/gullyandco-cover.jpg?v=2",
    heroPhoto: { src: "images/gullyandco-team.jpg", alt: "The Gully &amp; Co. team posing in a Full On Tadka photo frame", caption: "The Gully &amp; Co. team" },
    accent: "#e0457b",
    website: {
      url: "https://gullyandco.github.io",
      label: "gullyandco.github.io",
      logins: [
        { who: "Customer", detail: "priya@example.com / gully123" },
        { who: "Vendor", detail: "98200 11111 / PIN 1234" }
      ]
    },
    // Canva "view" link for the investor pitch; shown embedded at the top of the page
    pitch: "https://www.canva.com/design/DAHb3H6AFz0/E-XHtT8rsbExoN1gbmIydg/view",
    pitchLink: "https://canva.link/gully-and-co-pitch",
    links: [
      { label: "Visit the Website", url: "https://gullyandco.github.io" },
      { label: "Project Documentation", url: "docs/gullyandco/gully-and-co-documentation.pdf" },
      { label: "Executional Strategy", url: "docs/gullyandco/gully-and-co-executional-strategy.pdf" },
      { label: "Investor Poster", url: "docs/gullyandco/gully-and-co-investor-poster.pdf" },
      { label: "Brand Poster", url: "docs/gullyandco/gully-and-co-brand-poster.pdf" }
    ]
  },
  sevastall: {
    order: 2,
    slug: "sevastall",
    category: "Service Design",
    name: "Seva Stall",
    heading: "Service Design: Seva Stall",
    tagline: "A one-stop service center for India's street food vendors.",
    description: "India has roughly 10 million street vendors, and the Street Vendors Act of 2014 meant to protect them is weakly enforced, leaving vendors exposed to eviction, bribery and unfair fines. I designed <strong>Seva Stall</strong>, a walk-in digital licensing and support centre where vendors can get trade licences, health permits, loans and business education in one place, verified and tracked transparently. The service was shaped with input from Prof. Jai Ranjit on government and street-food-sector policy, and delivered as a full physical floor plan and digital licensing counters. Every supporting document is linked below.",
    role: "Service design, stakeholder research, floor plan &amp; service collateral",
    tags: ["Social Impact", "Spatial Design", "Policy Research"],
    cover: "images/seva-cover.jpg",
    accent: "#bfe3f0",
    links: [
      { label: "UI/UX Prototype (Figma)", url: "https://www.figma.com/proto/zb4gEuXwuY7Iw43BwfNrav/Street-Vendors?page-id=0%3A1&node-id=32-1720&viewport=-188%2C18%2C0.2&t=wG2Pwx6qYcZfki7d-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=32%3A1720" },
      { label: "Payment Receipt", url: "https://drive.google.com/file/d/1IS-gdzy_pxtAqWFOERRgELAPagm_6oTS/view" },
      { label: "Poster", url: "https://drive.google.com/file/d/1jm9LiQziQomW06hdtU-7vSdqTq7bve0H/view" },
      { label: "Vendor ID", url: "https://drive.google.com/file/d/13aRGvRxYWPPBnAhJhAO7zoKmF-PS5H-p/view" },
      { label: "Verification Form", url: "https://drive.google.com/file/d/1K2AzIzLFU4zZnATtXfHSqocrXQ3Ogn78/view" }
    ]
  },
  vegasvendetta: {
    order: 3,
    slug: "vegasvendetta",
    category: "Game Design · Team Project",
    name: "Vegas Vendetta",
    heading: "Game Design: Vegas Vendetta",
    tagline: "A gangster-vs-cops bluffing game, built on a workplace-stress framework.",
    description: "Built with a four-person team, starting from a blunt statistic: 36% of managers report burnout and 62% of employees feel stress from colleagues. We translated that tension into a social-deduction board game set in a mob-run Vegas, where players bet blind on who's holding the correct answer, and the highest bet wins when more than one player is right. I worked on the theme, board and card system design, and the full physical prototype: board, custom card decks, tokens, dice and guidebook, presented live to faculty.",
    role: "Concept &amp; game mechanics, physical prototyping, live presentation",
    tags: ["Game Mechanics", "Physical Prototyping", "Team Project"],
    cover: "images/vegasvendetta/vegasvendetta-025.jpg",
    accent: "#a1272d",
    driveVideo: "https://drive.google.com/file/d/1KnUndQd9qf8RR2SVB4x6T8X4JCuLjqUX/preview",
    links: [
      { label: "Guidebook", url: "https://heyzine.com/flip-book/c478bf0e9a.html" }
    ]
  },
  ikea: {
    order: 4,
    slug: "ikea",
    category: "Emerging Tech Tools",
    name: "IKEA",
    heading: "Emerging Tech Tools: IKEA",
    tagline: "The Future of Flexible Living.",
    description: "Brief: help IKEA make furniture more adaptable and sustainable as customers' needs change. I designed a system around three moves: an <strong>AR/VR preview tool</strong> so customers can see a piece in their own space before buying, a <strong>\"Swap &amp; Save\"</strong> in-app take-back flow that rewards returned furniture with points toward a curated Material Portfolio of sustainable swaps, and <strong>IoT/RFID tracking</strong> that simplifies assembly and cuts loss in shipping. The concept closed with a trust-building ad campaign built on real family scenarios, countering perceptions of low durability.",
    role: "Service design, UX flow &amp; UI design, sustainability strategy",
    tags: ["Service Design", "AR/VR", "Sustainability"],
    cover: "images/ikea-cover.jpg",
    accent: "#ffd23f",
    links: [
      { label: "Research Document (PDF)", url: "https://drive.google.com/file/d/1vUQmiYyIC_bRasCEomWQDoWvjJBsiAQ1/view" },
      { label: "Material Portfolio (Flipbook)", url: "https://heyzine.com/flip-book/5d7708da9f.html" }
    ]
  },
  agoda: {
    order: 5,
    slug: "agoda",
    category: "Stall Design",
    name: "Agoda",
    heading: "Stall Design: Agoda",
    tagline: "A 360° immersive travel-expo booth.",
    description: "Designed a circular exhibition stall for Agoda built around a rotating wheel of destinations, an AR screen and hologram at its centre, and a rotating tile wall for browsing deals. A mascot, <strong>Agoji</strong>, guides visitors from the expo gates to the stall through a step-by-step in-app map, and the booth doubles as a small retail moment with branded merchandise (an inflatable neck pillow, fidget bag charms) and social-media-ready photo mockups.",
    role: "Spatial &amp; exhibition design, technical sketching, mascot-led wayfinding",
    tags: ["Exhibition Design", "Wayfinding UX", "Merchandise"],
    cover: "images/agoda-cover.jpg",
    accent: "#1f7a6c",
    video: "videos/agoda-motion-graphics.mp4"
  },
  enableindia: {
    order: 6,
    slug: "enableindia",
    category: "Strategic Planning &amp; Problem Solving",
    name: "EnAble India",
    heading: "Strategic Planning and Problem Solving: EnAble India",
    tagline: "Flipping hiring so employers pitch to talent, not the other way round.",
    description: "EnAble India is a Bangalore non-profit that has helped place persons with disabilities in jobs since 1999. The root problem I found: employers simply don't know what candidates with disabilities can do. My response was a <strong>Reverse Hiring Event</strong> service: candidates get accessible application support and a vetting panel to prepare their pitch, while employers must pass an inclusion audit before they're allowed to pitch to candidates at all. It reframes hiring from charity to a shared, accountable, dignity-first process, with mentorship built in after the hire. Full supporting materials, including the assistance form, the career kit and application support guide, and the story card, are linked below.",
    role: "Strategic design, service blueprinting, stakeholder framework design",
    tags: ["Service Blueprint", "Accessibility", "Social Impact"],
    cover: "images/enableindia-cover.jpg",
    accent: "#c23a52",
    links: [
      { label: "Career Kit & Application Support Guide (Flipbook)", url: "https://heyzine.com/flip-book/273ea1c168.html" },
      { label: "Story Card", url: "https://drive.google.com/file/d/1EP9mdeG9dAKWyWTqVz62fqWgn1nc1AFN/view" },
      { label: "Assistance Form", url: "https://drive.google.com/file/d/1T_wVso7B12W9altk1eLuG9C5yK9U3MDG/view" }
    ]
  },
  asianpaints: {
    order: 7,
    slug: "asianpaints",
    category: "Campaign Design",
    name: "Asian Paints",
    heading: "Campaign Design: Asian Paints",
    tagline: "\"Yaadon Se Ranga Har Ghar\": a home coloured by memories.",
    description: "Asian Paints wanted a campaign that connected emotionally rather than just showing off colour cards. I conceived the <strong>Maze of Memories</strong>, a walk-through mall activation where every turn recreates a different era of the Indian home, down to period-accurate walls, textures, décor and music, before inviting visitors to reimagine their own home with Asian Paints. Deliverables spanned experience architecture, a working scale prototype, competitive positioning against Berger, Nerolac and Dulux, and OOH/billboard concepts designed for placement outside malls like Phoenix Palladium.",
    role: "Campaign concept, experience design, prototype build, billboard &amp; poster design",
    tags: ["Experience Design", "OOH / Billboard", "Competitive Strategy"],
    cover: "images/asianpaints-cover.jpg",
    accent: "#d9702e",
    driveVideo: "https://drive.google.com/file/d/1bcNihmmvnHYsYocTkR4_06goXxBz-aSC/preview"
  }
};

const PROJECT_ORDER = ["gullyandco", "sevastall", "vegasvendetta", "ikea", "agoda", "enableindia", "asianpaints"];
