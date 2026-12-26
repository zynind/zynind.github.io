export const links = {
  github: "https://github.com/zynind",
  linkedin: "https://www.linkedin.com/in/muhammad-zainal-muttaqin",
  scholar: "https://scholar.google.com/citations?user=xDs3c9wAAAAJ",
  source: "https://github.com/zynind/zynind.github.io",
  email: "mz.muttaqin1@gmail.com",
  dataset: "https://huggingface.co/datasets/ULM-DS-Lab/SawitMVC",
};

const dataInBrief = "https://www.sciencedirect.com/science/article/pii/S2352340926005408";

export const pipeline = [
  {
    title: "PalmAnnotate",
    who: "ULM SawitMVC lab, 2026. I wrote the code.",
    lead: "An annotation tool that records which boxes show the same bunch. We used it to build the SawitMVC dataset.",
    problem: "Multi-view labels need more than boxes. Annotators have to say which box on side 2 is the same bunch as a box on side 3.",
    did: "I built an offline browser app to fix YOLO boxes, link the same bunch across neighbouring sides and export one JSON file per tree. Then I rebuilt it as an Android app for field work, with camera capture, an Orbbec depth camera over USB, GPS and on-device detection.",
    more: "CI builds the Android app and releases it as an APK (v0.3.77, October 2026).",
    stack: "JavaScript, Kotlin, Jetpack Compose, Room, Hilt, ONNX Runtime, GitHub Actions",
    links: [
      { label: "Dataset on Hugging Face", href: links.dataset },
      { label: "Dataset paper", href: dataInBrief },
    ],
    img: {
      src: "/thumbs/palmannotate.jpg",
      alt: "PalmAnnotate screen with two side views of one tree and linked bunch boxes",
      caption: "Linking the same bunch across two sides of a tree.",
    },
  },
  {
    title: "Counting bunches per tree, not per photo",
    who: "Universitas Lambung Mangkurat, 2026. First author, IEEE ICIC 2026.",
    lead: "With correct detections, the counter is within ±1 bunch per grade for 96.1% of trees. With real detections that drops to 71.6%, so the detector is the bottleneck.",
    problem: "Each tree is photographed from 4 or 8 sides, so one bunch shows up in several photos. Adding up the detections overcounts by about 1.8×.",
    did: "I compared 29 hand-written de-duplication rules with SVM and random-forest counters on 953 trees from two plantations, keeping the detector fixed. I also wrote audits that caught inconsistent cross-view links in the ground truth, which led to fixes on 48 trees.",
    more: "All 15 detector and counter pairs land between 64% and 72%.",
    stack: "Python, Ultralytics YOLO26, scikit-learn, pandas",
    links: [{ label: "Dataset on Hugging Face", href: links.dataset }],
    chart: {
      title: "Trees counted within ±1 bunch per grade",
      rows: [
        { label: "SVM, correct detections", value: 96.1 },
        { label: "Best hand-written rule", value: 87.6 },
        { label: "Full pipeline from YOLO", value: 71.6, weak: true },
      ],
      note: "953 trees from the DAMIMAS and LONSUM plantations. Macro accuracy over grades B1 to B4.",
    },
  },
  {
    title: "Sawit Vision API",
    who: "Personal project, 2026. Solo.",
    lead: "My detector as a service that runs without PyTorch, at 37 ms per photo on an Apple M1 with CoreML.",
    problem: "A research checkpoint is not something a farm app or another team can call.",
    did: "I wrapped my detector in a FastAPI service, exported it to ONNX and rewrote letterboxing and NMS in NumPy, so it runs without PyTorch. Requests are logged to SQLite, CI tests it on real field photos, and it ships as a Docker image.",
    more: "On 568 new field photos the YOLO26n model put 2 boxes on ground or trunk, where the older YOLOv8n put 216.",
    stack: "Python, ONNX Runtime, FastAPI, SQLite, pytest, Docker, GitHub Actions",
    links: [{ label: "Try the same model above", href: "#demo" }],
    detections: {
      sample: "palm-4",
      alt: "Oil palm with four fruit bunches boxed and graded",
      caption: "Detector output on a field photo the model never saw.",
    },
  },
];

export const research = [
  {
    title: "Does a depth camera help?",
    text: "I trained YOLO26l, RT-DETR-L and RF-DETR-L with and without depth, across about 80 logged experiments. Depth raised AP50 for finding bunches from 0.736 to 0.764 but did not help grade them, and I traced a misleading comparison to an 80-day gap between two capture campaigns.",
  },
  {
    title: "A fair detector benchmark",
    text: "I fixed one protocol over 3,992 images and 17,987 boxes and ran 11 architectures with 2 seeds each. After at least 153 automated tuning runs, the best mAP50 rose by 4.5%, from 0.504 to 0.527.",
  },
  {
    title: "Protein secondary structure",
    text: "A side project that predicts helix, sheet or coil for each amino acid. A ResCNN, BiLSTM and attention model tuned with Optuna reached 82.4% Q3 accuracy on the held-out CB513 set.",
  },
];

export const congcard = {
  title: "CongCard",
  text: "A real-time multiplayer card game where you race to empty your hand, with Standard, 0-7, Flip and Chaos modes. The server decides every move, the web app has an optional 3D table, both share one typed protocol package, and you can play in English or Indonesian. CI runs 267 server tests and 275 web tests.",
  stack: "TypeScript, Bun, Colyseus, Next.js, React, Zustand, three.js, Zod, next-intl",
  live: "https://congcard.vercel.app",
  code: "https://github.com/zynind/congcard",
  img: { src: "/thumbs/congcard.webp", alt: "CongCard start page with the private room form" },
};

export const featured = [
  {
    title: "SKD tryout",
    text: "1,008 practice packages for the Indonesian civil-service exam (SKD), with explanations. A deterministic Python generator builds them and a separate quality gate audits them.",
    href: "https://tryout-skd.pages.dev",
    action: "Open the tryout",
    img: { src: "/thumbs/tryout-skd.webp", alt: "SKD tryout web app" },
  },
  {
    title: "Anime Live Schedule",
    text: "The airing schedule for a season of anime, with a countdown to each episode. It runs on Cloudflare Workers.",
    href: "https://anime-live-schedule.mzainalmuttaqin6.workers.dev/",
    action: "See the schedule",
    img: { src: "/thumbs/anime-schedule.jpg", alt: "Anime Live Schedule page with airing times and countdowns" },
  },
  {
    title: "TranslationTXT",
    text: "Translates long text and subtitle files with an OpenAI-compatible, Anthropic or Gemini model. It splits the file, runs the parts in parallel, retries failures, and keeps your API key in the browser.",
    href: "https://translation-txt.vercel.app/",
    action: "Translate a file",
    img: { src: "/thumbs/translation.webp", alt: "TranslationTXT web app" },
  },
];

export const smaller = [
  {
    title: "Priva Chat",
    text: "Real-time chat with end-to-end encryption through libsodium. The server only stores ciphertext.",
    stack: "Preact, TypeScript, Convex",
    link: { label: "Open Priva Chat", href: "https://privachat.netlify.app" },
  },
  {
    title: "YOLO research logbook",
    text: "A dashboard of training runs with a daily timeline, an mAP leaderboard, per-class results and overfitting warnings.",
    stack: "HTML, JavaScript, Cloudflare Pages",
    link: { label: "Open the logbook", href: "https://yolobench.pages.dev/" },
  },
  {
    title: "Teaching module for AI lab assistants",
    text: "A 15-week course on running machine learning experiments properly, with a web app for progress and reflection journals.",
    stack: "Markdown, TypeScript",
    link: { label: "Read the module", href: "https://module-ds.pages.dev" },
  },
  {
    title: "RumahSakitKu",
    text: "A hospital information system with 25 modules, from registration and inpatient beds to pharmacy and billing, plus BPJS and SatuSehat API clients and 64 test files.",
    stack: "PHP, Laravel, Filament, MySQL, Docker",
  },
  {
    title: "gomarkitdown",
    text: "A Go library and command-line tool that turns Office, PDF, EPUB, HTML, email and notebook files into Markdown without CGO. It also compiles to WASM, and it is a rewrite of the Python markitdown project.",
    stack: "Go, WebAssembly",
  },
  {
    title: "Petty-cash receipts",
    text: "A web form that reads the total from a photographed receipt with the Gemini API and files it to Google Sheets. Built by a team of two.",
    stack: "Python, Flask, Gemini API, Google Sheets",
    link: { label: "Read the code", href: "https://github.com/UPDLBJBxULM/PettyCashv2" },
  },
  {
    title: "Daily WhatsApp report",
    text: "Captures a report sheet as an image, sends it to WhatsApp on a schedule and logs each send. It replaced a manual daily step. A collaboration project.",
    stack: "Google Apps Script, REST",
  },
  {
    title: "NLP class project, 2023",
    text: "A text classification web app.",
    link: { label: "Open the class project", href: "https://sistem-pintar-nlp.vercel.app" },
  },
];

export const publications = [
  {
    venue: "IEEE ICIC 2026",
    title: "Benchmarking Multi-View Tree-Level Oil Palm Bunch Counting Under a Fixed Detector",
    authors: [["M. Z. Muttaqin", true], [" et al.", false]],
    first: true,
  },
  {
    venue: "Data in Brief, 2026",
    title: "SawitMVC: A multi-view oil palm fruit bunch dataset for detection and counting",
    authors: [["F. Indriani, S. W. Saputro, ", false], ["M. Z. Muttaqin", true], [" et al.", false]],
    href: dataInBrief,
  },
  {
    venue: "Artificial Intelligence in Health, 2026",
    title: "Few-shot personalized postprandial glucose prediction with model-agnostic neighbor fusion",
    authors: [["F. Indriani, I. Budiman, D. Kartini, R. A. Nugroho, ", false], ["M. Z. Muttaqin", true], [", M. R. Faisal", false]],
    href: "https://article.accscience.com/journal/AIH/online_first/aih026270074/article_aih0262700741_c5b5bf.pdf",
  },
  {
    venue: "IEEE ICIC 2025",
    title: "Benchmarking Deep Learning Architectures for Static Chess Position Classification",
    authors: [["M. Z. Muttaqin", true], [", F. Indriani, A. Farmadi, T. H. Saragih", false]],
    first: true,
    href: "https://ieeexplore.ieee.org/abstract/document/11309414/",
  },
];

export const experience = [
  { when: "2026 to now", title: "Freelancer, data and translation", org: "Fastwork.id", text: "Data research and English and Indonesian document work." },
  { when: "December 2025 to now", title: "Research assistant, computer vision", org: "Universitas Lambung Mangkurat", text: "Bunch detection and counting, detector benchmarks, the SawitMVC dataset and its annotation tools, and a glucose prediction study." },
  { when: "2023", title: "AI trainee, MSIB batch 5", org: "Orbit Future Academy", text: "Machine learning, computer vision and NLP, with a team capstone." },
  { when: "2021 to 2025", title: "Bachelor of Computer Science", org: "Universitas Lambung Mangkurat", text: "GPA 3.81 of 4.00." },
];

export const tools = [
  ["PyTorch, Ultralytics YOLO, RT-DETR, RF-DETR", "Counting research, depth study, detector benchmark"],
  ["scikit-learn, pandas, NumPy, Matplotlib, SQL", "Bunch counters and dataset audits"],
  ["ONNX Runtime, FastAPI, Docker, GitHub Actions", "Sawit Vision API, the browser demo, PalmAnnotate"],
  ["Kotlin, Jetpack Compose, Room, Hilt, CameraX", "PalmAnnotate on Android"],
  ["TypeScript, Next.js, React, Zustand, three.js, Zod", "CongCard, TranslationTXT"],
  ["Bun, Colyseus, Cloudflare Workers", "CongCard server, Anime Live Schedule"],
  ["Python, Flask, Laravel, MySQL", "SKD generator, receipt reader, RumahSakitKu"],
  ["Go, WebAssembly", "gomarkitdown"],
  ["OpenAI, Anthropic and Gemini APIs, Google Apps Script", "TranslationTXT, receipt reader, WhatsApp report"],
];
