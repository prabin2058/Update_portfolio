import { CaseStudy } from "@/types";

/**
 * Case studies shown at /projects/[id], keyed by the project's id in projects.ts.
 * Written from what each project does; add real numbers (users, speed, downloads)
 * to `outcomes` whenever you have them — they make the strongest case.
 */
export const caseStudies: Record<string, CaseStudy> = {
  "life-rishi": {
    tagline:
      "A Vedic astrology app that pairs instant AI guidance with live audio and video consultations with verified astrologers.",
    facts: {
      role: "Mobile Developer",
      type: "Production app",
      platform: "iOS & Android",
      focus: "Real-time calls, auth, offline state",
    },
    overview:
      "Life Rishi turns everyday questions about career, relationships, finance and health into clear guidance rooted in Vedic astrology. Users get a personal birth chart, daily insights and an always-on AI Rishi to chat with, and can book one-on-one consultations with certified astrologers over audio or video.",
    problem:
      "Getting a trusted astrology reading usually means finding an astrologer by word of mouth, travelling to meet them and waiting for an appointment. Existing apps felt either generic or untrustworthy, and none combined quick answers for small questions with a real expert for the big ones.",
    goals: [
      "Give every user a personal birth chart and daily guidance the moment they sign up",
      "Make talking to a verified astrologer as easy as starting a video call",
      "Keep the app fast and usable on unstable mobile connections",
      "Ship updates quickly without waiting on app store review for every fix",
    ],
    responsibilities: [
      "Built the React Native (Expo) app screens, navigation and reusable UI components",
      "Integrated real-time 1-on-1 audio and video consultations with Stream Video and WebRTC, including Picture-in-Picture",
      "Implemented Google and Apple sign-in and the authenticated API layer",
      "Set up TanStack Query for caching, background refresh and offline-first data",
      "Validated API data with Zod so bad responses fail safely instead of crashing screens",
      "Configured EAS builds and over-the-air (OTA) update pipelines",
    ],
    features: [
      {
        title: "Personal Vedic birth chart",
        description:
          "Sun, Moon and Rising signs with element, polarity and modality, generated from the user's birth details and shown on the home screen.",
      },
      {
        title: "AI Rishi chat",
        description:
          "An AI companion that answers questions like “What is my sun sign and daily energy?” instantly, any time of day.",
      },
      {
        title: "Live consultations",
        description:
          "1-on-1 audio and video calls with astrologers, with Picture-in-Picture so the call keeps running while users browse the app.",
      },
      {
        title: "Verified astrologer profiles",
        description:
          "Experience, languages, specialisations such as career and marriage timing, ratings and reviews, with one-tap booking.",
      },
      {
        title: "Daily insights",
        description:
          "Guidance split into Career, Finance, Education and Health tabs, refreshed every day.",
      },
      {
        title: "One-tap sign-in",
        description: "Google and Apple sign-in, so users start in seconds without a new password.",
      },
    ],
    architecture: [
      {
        title: "Sign in",
        description:
          "Google or Apple OAuth returns a token that the app exchanges with the backend for a session.",
      },
      {
        title: "Load and cache data",
        description:
          "TanStack Query fetches the chart, insights and astrologer lists, caches them on the device and refreshes in the background.",
      },
      {
        title: "Validate",
        description:
          "Every API response is checked against a Zod schema before it reaches a screen.",
      },
      {
        title: "Start a call",
        description:
          "Booking a consultation creates a Stream Video call; WebRTC carries the audio and video between user and astrologer.",
      },
      {
        title: "Ship updates",
        description:
          "EAS builds the store binaries; JavaScript fixes go out over the air without a new store release.",
      },
    ],
    challenges: [
      {
        challenge:
          "Keeping video calls alive when users leave the call screen to check their chart or notes.",
        solution:
          "Implemented Picture-in-Picture with Stream Video so the call continues in a floating window while the rest of the app stays usable.",
      },
      {
        challenge: "Slow or dropped mobile connections made screens flash empty or show errors.",
        solution:
          "Used TanStack Query's cache-first strategy: screens render instantly from cached data and quietly refresh when the network returns.",
      },
      {
        challenge: "Unexpected API shapes could crash a screen in production.",
        solution:
          "Added Zod schemas at the API boundary, so invalid data is caught and handled with a clear fallback instead of a crash.",
      },
      {
        challenge: "Small bug fixes were stuck behind app store review times.",
        solution:
          "Set up EAS OTA updates, so JavaScript-only fixes reach users without a new store submission.",
      },
    ],
    stackGroups: [
      { label: "Mobile", items: ["React Native", "Expo", "TypeScript"] },
      { label: "Real-time", items: ["Stream Video", "WebRTC"] },
      { label: "Data & state", items: ["TanStack Query", "Zod"] },
      { label: "Auth & delivery", items: ["Google OAuth", "Apple Sign-In", "EAS Build", "EAS Update (OTA)"] },
    ],
    galleryLayout: "phone",
    gallery: [
      {
        src: "/projects/life-rishi/screen-welcome.png",
        alt: "Life Rishi welcome screen",
        caption: "Welcome and onboarding",
        width: 786,
        height: 1706,
      },
      {
        src: "/projects/life-rishi/screen-dashboard.webp",
        alt: "Life Rishi home dashboard with the user's Vedic birth chart",
        caption: "Birth chart and daily insights",
        width: 366,
        height: 2000,
      },
      {
        src: "/projects/life-rishi/screen-ai-rishi.png",
        alt: "AI Rishi chat screen",
        caption: "AI Rishi chat",
        width: 786,
        height: 1802,
      },
      {
        src: "/projects/life-rishi/screen-astrologer.webp",
        alt: "Astrologer profile with experience, specialisations, reviews and a Book Consultation button",
        caption: "Astrologer profile and booking",
        width: 407,
        height: 2000,
      },
    ],
    outcomes: [
      "Shipped as a production app on iOS and Android from one TypeScript codebase",
      "Live audio and video consultations with Picture-in-Picture",
      "Faster releases: JavaScript fixes delivered over the air",
    ],
    learnings: [
      "Real-time media on mobile needs as much care for app lifecycle (background, PiP, interruptions) as for the call itself",
      "Validating data at the edge of the app removes a whole class of production crashes",
      "A good caching layer is the cheapest way to make an app feel fast on slow networks",
    ],
  },

  "local-rag": {
    tagline:
      "Chat with your PDFs completely offline: local embeddings, local vector search and a local LLM, so documents never leave the machine.",
    facts: {
      role: "Full Stack Developer",
      type: "Personal project",
      platform: "Web app (runs locally)",
      focus: "Privacy-first AI, RAG pipeline",
    },
    overview:
      "A Retrieval-Augmented Generation (RAG) app for asking questions about your own PDF documents. Everything, from reading the PDF to generating the answer, runs on your own computer, with no cloud AI service involved.",
    problem:
      "Cloud AI tools are great at answering questions about documents, but uploading contracts, reports or private notes to a third-party service is often not acceptable. People needed the same “ask your documents” experience without sending data anywhere.",
    goals: [
      "Answer questions about uploaded PDFs with answers grounded in their content",
      "Run fully offline: no external API keys, no data leaving the device",
      "Work on an ordinary CPU, without needing a GPU",
      "Feel as responsive as a modern chat app",
    ],
    responsibilities: [
      "Designed the end-to-end RAG pipeline: PDF parsing, chunking, embedding, retrieval and prompting",
      "Built the FastAPI backend with SQLAlchemy for users, documents and chat history",
      "Indexed document chunks in ChromaDB using CPU sentence-transformers embeddings",
      "Connected Ollama for local LLM inference",
      "Built the React two-column chat workspace with Zustand and optimistic updates",
    ],
    features: [
      {
        title: "Upload and index PDFs",
        description:
          "PDFs are split into chunks, embedded locally and stored in a vector database, ready for questions.",
      },
      {
        title: "Grounded answers",
        description:
          "Each answer is generated from the most relevant passages of your documents, not from the model's memory alone.",
      },
      {
        title: "100% local AI",
        description:
          "Embeddings run with sentence-transformers on the CPU and answers come from a local model through Ollama.",
      },
      {
        title: "Two-column workspace",
        description:
          "Documents and conversations on one side, the chat on the other, so switching context is instant.",
      },
      {
        title: "Optimistic chat UI",
        description:
          "Messages appear immediately while the answer is generated, so the app never feels stuck.",
      },
      {
        title: "Accounts and history",
        description: "Sign-in and saved conversations per user, stored with SQLAlchemy.",
      },
    ],
    architecture: [
      {
        title: "Upload",
        description: "The React app sends the PDF to the FastAPI backend.",
      },
      {
        title: "Chunk and embed",
        description:
          "The text is split into overlapping chunks and turned into vectors with a sentence-transformers model on the CPU.",
      },
      {
        title: "Store",
        description: "Vectors and their source text are saved in ChromaDB.",
      },
      {
        title: "Retrieve",
        description:
          "A question is embedded the same way, and ChromaDB returns the closest chunks.",
      },
      {
        title: "Generate",
        description:
          "The chunks and the question go into a prompt for the local LLM in Ollama, and the answer streams back to the chat.",
      },
    ],
    challenges: [
      {
        challenge: "Running embeddings and an LLM on a normal laptop without a GPU.",
        solution:
          "Picked a compact sentence-transformers model for CPU embeddings and served a small local model through Ollama, trading a little speed for full privacy.",
      },
      {
        challenge: "Answers drifting away from the document content.",
        solution:
          "Tuned chunk size and overlap and kept prompts strictly grounded in the retrieved passages.",
      },
      {
        challenge: "Local generation takes a few seconds, which can make the UI feel frozen.",
        solution:
          "Used optimistic updates in Zustand so the question shows instantly with a clear pending state while the answer is generated.",
      },
    ],
    stackGroups: [
      { label: "Frontend", items: ["React.js", "Tailwind CSS", "Zustand"] },
      { label: "Backend", items: ["FastAPI", "SQLAlchemy", "Python"] },
      { label: "AI & search", items: ["Ollama", "sentence-transformers", "ChromaDB"] },
    ],
    galleryLayout: "desktop",
    gallery: [
      {
        src: "/projects/local-rag/screen-chat.webp",
        alt: "Two-column chat workspace answering a question about an uploaded PDF",
        caption: "Chat workspace with grounded answers",
        width: 2000,
        height: 1099,
      },
      {
        src: "/projects/local-rag/screen-upload.webp",
        alt: "PDF upload screen",
        caption: "Uploading and indexing a PDF",
        width: 2000,
        height: 1094,
      },
      {
        src: "/projects/local-rag/screen-login.webp",
        alt: "Sign-in screen",
        caption: "Sign-in",
        width: 2000,
        height: 1088,
      },
    ],
    outcomes: [
      "A working document Q&A app that needs no internet connection or API keys",
      "Private documents never leave the user's machine",
      "Runs on a normal CPU-only laptop",
    ],
    learnings: [
      "Retrieval quality (chunking and search) matters more to answer quality than the size of the model",
      "Perceived speed can be designed: optimistic UI hides most of the wait",
      "Local-first AI is a real option when privacy is the main requirement",
    ],
  },

  "qr-branding": {
    tagline:
      "A traceability platform that gives every agricultural product its own QR code, so buyers can scan and see where and when it was grown.",
    facts: {
      role: "Full Stack Developer",
      type: "Web platform",
      platform: "Web (admin + mobile scan pages)",
      focus: "Traceability, QR generation, REST API",
    },
    overview:
      "AgriTrace helps farmers and producers brand their products and prove their origin. Producers add a product with its origin and harvest details, the platform generates a unique QR code to print on the packaging, and customers scan it to open a mobile-friendly verification page.",
    problem:
      "Buyers increasingly want to know where their food comes from, but small producers have no easy way to prove origin or build a brand beyond a printed label. Paper certificates are easy to lose and impossible to check on the spot.",
    goals: [
      "Let producers register products with origin and harvest data in minutes",
      "Generate a unique, printable QR code for every product",
      "Give consumers a fast, trustworthy page when they scan the code",
      "Keep the system simple to run and deploy",
    ],
    responsibilities: [
      "Designed the PostgreSQL data model for producers, products, origin and harvest records",
      "Built the REST API with Django and Django REST Framework",
      "Implemented unique QR code generation and the public verification pages",
      "Built the React admin dashboard for managing products",
      "Containerised the stack with Docker",
    ],
    features: [
      {
        title: "Product registry",
        description: "Add products with their origin, harvest date and producer details from a simple form.",
      },
      {
        title: "Unique QR codes",
        description:
          "Each product gets its own QR code and short link, ready to download and print on packaging.",
      },
      {
        title: "Scan-to-verify pages",
        description:
          "Scanning opens a responsive page with the product's origin and harvest data, built for phones.",
      },
      {
        title: "Admin dashboard",
        description: "A clear overview of all products and codes, with editing and management tools.",
      },
      {
        title: "Shareable links",
        description: "The same product link can be shared on social media to promote the brand.",
      },
    ],
    architecture: [
      {
        title: "Register",
        description: "The producer adds a product in the React dashboard; the DRF API saves it to PostgreSQL.",
      },
      {
        title: "Generate",
        description: "The backend creates a unique ID and encodes the product's public URL into a QR code.",
      },
      {
        title: "Print",
        description: "The producer downloads the QR code and prints it on the packaging.",
      },
      {
        title: "Scan",
        description:
          "A customer scans the code with any phone camera and lands on the product's verification page.",
      },
    ],
    challenges: [
      {
        challenge: "QR links must be unique and impossible to guess, but still short enough to scan reliably.",
        solution:
          "Generated short random identifiers per product instead of sequential IDs, keeping codes small and links unguessable.",
      },
      {
        challenge: "Most scans happen outdoors on phones with weak connections.",
        solution:
          "Kept the verification pages lightweight and mobile-first so they load quickly on slow networks.",
      },
      {
        challenge: "Setting up Django, PostgreSQL and the frontend on each machine was slow.",
        solution: "Containerised the services with Docker so the whole stack starts with one command.",
      },
    ],
    stackGroups: [
      { label: "Backend", items: ["Django", "Django REST Framework", "Python"] },
      { label: "Frontend", items: ["React.js"] },
      { label: "Data & infra", items: ["PostgreSQL", "Docker"] },
    ],
    galleryLayout: "desktop",
    gallery: [
      {
        src: "/projects/qr-branding/screen-dashboard.webp",
        alt: "AgriTrace admin dashboard",
        caption: "Admin dashboard",
        width: 2000,
        height: 1102,
      },
      {
        src: "/projects/qr-branding/screen-add-product.webp",
        alt: "Form for adding a new product with origin details",
        caption: "Adding a product",
        width: 2000,
        height: 1107,
      },
      {
        src: "/projects/qr-branding/screen-qr.webp",
        alt: "Generated QR code with product link and download button",
        caption: "Generated QR code, ready to print",
        width: 2000,
        height: 1102,
      },
      {
        src: "/projects/qr-branding/screen-login.webp",
        alt: "AgriTrace sign-in screen",
        caption: "Sign-in",
        width: 2000,
        height: 1110,
      },
    ],
    outcomes: [
      "End-to-end flow from product registration to a printable, scannable QR code",
      "Public verification pages that work on any phone camera, with no app to install",
      "One-command local setup with Docker",
    ],
    learnings: [
      "Designing the data model first made the API and dashboard straightforward",
      "Public pages that strangers open on the street need to be fast and simple above all",
    ],
  },

  "ecommerce-fullstack": {
    tagline:
      "A full-stack MERN store with secure accounts, category filtering, a persistent cart and an optimised MongoDB data layer.",
    facts: {
      role: "Full Stack Developer",
      type: "Personal project",
      platform: "Web",
      focus: "Auth security, cart state, data modelling",
    },
    overview:
      "PulseStore is an online store built end to end with the MERN stack. Shoppers browse products by category, manage a cart and sign in securely, while the backend handles authentication, product data and queries.",
    problem:
      "Many beginner store projects stop at a product list. A real store needs secure accounts, protected routes, a cart that survives page reloads and queries that stay fast as the catalogue grows.",
    goals: [
      "Secure sign-up and sign-in with protected API routes",
      "Fast category filtering across the catalogue",
      "A cart that keeps its state across pages and reloads",
      "A clean, reusable REST API",
    ],
    responsibilities: [
      "Built the Express REST API and MongoDB schemas with Mongoose",
      "Implemented JWT authentication with bcrypt password hashing and protected routes",
      "Wrote MongoDB aggregation pipelines for filtering and listings",
      "Built the React storefront and cart state with Tailwind CSS",
    ],
    features: [
      {
        title: "Secure accounts",
        description: "Passwords hashed with bcrypt and sessions handled with JWT tokens.",
      },
      {
        title: "Protected routes",
        description: "Only signed-in users can reach account and checkout endpoints.",
      },
      {
        title: "Category filtering",
        description: "Browse and filter products by category, powered by MongoDB aggregation.",
      },
      {
        title: "Persistent cart",
        description: "Add, remove and update items; the cart keeps its contents across pages.",
      },
      {
        title: "Responsive storefront",
        description: "Built with Tailwind CSS to work well on phones, tablets and desktops.",
      },
    ],
    architecture: [
      {
        title: "Browse",
        description: "The React app requests products from the Express API.",
      },
      {
        title: "Query",
        description: "MongoDB aggregation pipelines filter and shape the product data.",
      },
      {
        title: "Authenticate",
        description: "Sign-in checks the bcrypt hash and returns a signed JWT.",
      },
      {
        title: "Protect",
        description: "Middleware verifies the JWT before any protected route runs.",
      },
    ],
    challenges: [
      {
        challenge: "Storing passwords and sessions safely.",
        solution:
          "Hashed passwords with bcrypt, signed JWTs with a server secret and checked them in middleware on every protected route.",
      },
      {
        challenge: "Filtering queries getting slower and more complex as features grew.",
        solution:
          "Moved filtering into MongoDB aggregation pipelines so the database does the work, not the Node server.",
      },
      {
        challenge: "Keeping the cart consistent across many components.",
        solution: "Centralised cart state so every page reads and updates the same source of truth.",
      },
    ],
    stackGroups: [
      { label: "Frontend", items: ["React.js", "Tailwind CSS"] },
      { label: "Backend", items: ["Node.js", "Express.js"] },
      { label: "Data & security", items: ["MongoDB", "Mongoose", "JWT", "bcrypt"] },
    ],
    galleryLayout: "desktop",
    gallery: [
      {
        src: "/projects/ecommerce-fullstack/screen-home.webp",
        alt: "PulseStore home page with featured products",
        caption: "Storefront home",
        width: 2000,
        height: 1094,
      },
      {
        src: "/projects/ecommerce-fullstack/screen-about.webp",
        alt: "PulseStore about page",
        caption: "About page",
        width: 2000,
        height: 1094,
      },
      {
        src: "/projects/ecommerce-fullstack/screen-login.webp",
        alt: "PulseStore sign-in page",
        caption: "Secure sign-in",
        width: 2000,
        height: 1113,
      },
    ],
    outcomes: [
      "A complete store flow: browse, filter, cart and secure accounts",
      "Security basics done right: hashed passwords and token-protected routes",
    ],
    learnings: [
      "Authentication is mostly about the details: hashing, token expiry and checking every route",
      "Letting the database do filtering keeps the API simple and fast",
    ],
  },

  "digital-hajir": {
    tagline:
      "A face recognition attendance system: students are recognised through the webcam and their attendance is recorded automatically.",
    facts: {
      role: "Developer",
      type: "Final-year project",
      platform: "Web app with webcam",
      focus: "Computer vision, admin tools",
    },
    overview:
      "Digital Hajir (“hajir” means attendance in Nepali) replaces the paper register with face recognition. A student looks at the webcam, the system matches their face with a confidence score and marks them present. Admins manage students and view and print attendance records from a dashboard.",
    problem:
      "Calling names or passing around a paper register wastes class time, is easy to fake for absent friends, and leaves records that are hard to search or report on.",
    goals: [
      "Mark attendance automatically from a live webcam feed",
      "Prevent proxy attendance",
      "Give admins a simple way to register students and see today's attendance",
      "Make records easy to print and keep",
    ],
    responsibilities: [
      "Built the face detection and recognition flow with OpenCV",
      "Built the Flask web app with separate admin and student logins",
      "Designed the admin dashboard for registering users and viewing attendance",
      "Added printable attendance records",
    ],
    features: [
      {
        title: "Live face recognition",
        description: "Recognises registered students from the webcam in real time and shows a match score.",
      },
      {
        title: "Automatic attendance",
        description: "A successful match records attendance straight away, with no manual step.",
      },
      {
        title: "Admin and student logins",
        description: "Separate roles, so only admins can register users and manage records.",
      },
      {
        title: "Admin dashboard",
        description: "Register new students, see today's attendance at a glance and print records.",
      },
    ],
    architecture: [
      {
        title: "Register",
        description: "The admin registers a student and captures face samples with the webcam.",
      },
      {
        title: "Detect",
        description: "OpenCV finds faces in each frame of the live video.",
      },
      {
        title: "Recognise",
        description: "Each face is compared with the registered samples and given a match score.",
      },
      {
        title: "Record",
        description: "A confident match is saved as present for today and appears on the dashboard.",
      },
    ],
    challenges: [
      {
        challenge: "Recognition accuracy changing with lighting and camera angle.",
        solution:
          "Captured several face samples per student at registration and only accepted matches above a confidence threshold.",
      },
      {
        challenge: "The same student being marked twice in one session.",
        solution: "Checked existing records so each student is marked at most once per day.",
      },
    ],
    stackGroups: [
      { label: "Computer vision", items: ["OpenCV"] },
      { label: "Backend & web", items: ["Python", "Flask"] },
    ],
    galleryLayout: "desktop",
    gallery: [
      {
        src: "/projects/digital-hajir/screen-face.webp",
        alt: "Live webcam face recognition with a match score",
        caption: "Live face recognition with match score",
        width: 2000,
        height: 1099,
      },
      {
        src: "/projects/digital-hajir/screen-dashboard.webp",
        alt: "Admin dashboard showing today's attendance",
        caption: "Admin dashboard",
        width: 2000,
        height: 1088,
      },
      {
        src: "/projects/digital-hajir/screen-home.webp",
        alt: "Digital Hajir home page",
        caption: "Home page",
        width: 2000,
        height: 1091,
      },
      {
        src: "/projects/digital-hajir/screen-admin-login.webp",
        alt: "Admin sign-in page",
        caption: "Admin sign-in",
        width: 2000,
        height: 1093,
      },
    ],
    outcomes: [
      "Attendance taken by looking at a camera instead of calling names",
      "Proxy attendance made much harder",
      "Searchable, printable records instead of paper registers",
    ],
    learnings: [
      "Real-world computer vision is mostly about handling bad input: lighting, angles and blur",
      "Simple role separation (admin vs student) prevents most misuse",
    ],
  },
};
