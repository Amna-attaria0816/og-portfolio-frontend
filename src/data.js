// ✏️ All your portfolio info lives here
export const profile = {
  name: "Amna Asif",
  roles: ["MERN Stack Developer", "React Developer", "Real-time App Builder", "Node.js & MongoDB Developer"],
  intro: "I build responsive, good-looking, real-time web apps with React, Node.js, Express and MongoDB.",
  about:
    "Detail-oriented MERN Stack Developer with a pre-medical foundation and a disciplined mindset shaped by advanced Islamic studies (Master's in Islamic Studies, Dars-e-Nizami). I build responsive, aesthetic, real-time web apps and I'm looking for a challenging role to keep growing as a complete Full-Stack Developer.",
  email: "amnaasif.0816@gmail.com",
  location: "Nazimabad, Karachi, Pakistan",
  // 👉 Replace with your real links
  github: "https://github.com/Amna-attaria0816",
  linkedin: "https://www.linkedin.com/in/amna-muhammad-asif-32a931385/",
  cv: "/Amna_Asif_CV.pdf",   // file: frontend/public/Amna_Asif_CV.pdf
  photo: "/profile.jpg",      // file: frontend/public/profile.jpg
  languages: ["Urdu", "English", "Arabic"],
  stats: [
    { label: "Stack focus", text: "MERN" },
   { label: "Projects built", count: 6 },
    { label: "Languages", count: 3 },
    { label: "Graduation", text: "2027" },
  ],
};

export const skillGroups = [
  { title: "Core languages", items: ["JavaScript ES6+", "HTML5", "CSS3"] },
  { title: "MERN stack", items: ["MongoDB", "Express.js", "React.js", "Node.js"] },
  { title: "Backend & real-time", items: ["REST APIs", "Socket.IO", "Firebase"] },
  { title: "Styling", items: ["Tailwind CSS", "Responsive Design"] },
  { title: "Tools & deployment", items: ["Git", "GitHub", "VS Code", "Vercel"] },
];

export const education = [
  { title: "Master's in Islamic Studies", place: "Dars-e-Nizami (Alimiyyah), Jamia Tul Madina (Gulistan e Attar)", when: "Expected 2027" },
  { title: "Modern Web & App Development", place: "Saylani Mass IT Training (SMIT)", when: "Expected 2027" },
  { title: "Intermediate (Pre-Medical)", place: "S.F.O. Marium Mukhtiar College", when: "2025 | Score: 52.3%" },
  { title: "Matriculation (Science)", place: "Little Folks Model Secondary School", when: "2023 | Score: 65.4%" },
];

export const strengths = [
  ["Full-stack mindset", "Builds the UI, API and database layers of a MERN app."],
  ["Logic & analysis", "Problem-solving sharpened by a pre-medical background."],
  ["UI precision", "Pixel-perfect, elegant and clean layouts."],
  ["Continuous learning", "Masters new frameworks independently."],
];

export const interests = [
  "Researching tech specs & smartphone hardware",
  "Exploring modern UI/UX trends & styling patterns",
  "Studying Islamic sciences & the Arabic language",
  "Reading classical literature and logic puzzles",
];

// Shown until you add projects from the /admin page.
// Add live/github links here OR (easier) from /admin.
export const fallbackProjects = [
  { _id: "1", title: "Helpify - Home Services Platform", badge: "FemHack 2026", featured: true,
    description: "Full-stack home-services marketplace with separate customer, provider and admin panels, real-time updates through Socket.IO, and a bilingual English + Urdu interface. Built for Saylani IT FemHack 2026.",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Socket.IO"], live: "https://helpify-client-three.vercel.app/", github: "https://github.com/Amna-attaria0816/helpify-client" },
      { _id: "6", title: "EventSync - Event Organizing & Booking App", badge: "MERN Project", featured: true,
    description: "Event management platform where organizers can create and manage their own events, and other users can browse events and book their spots online.",
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
    live: "https://eventsync-frontend-two.vercel.app/",
    github: "https://github.com/Amna-attaria0816/Eventsync-Frontend" },
  { _id: "2", title: "Chatly - Real-time Chat App", badge: "Firebase",
    description: "Aesthetic chat web app with groups, channels, message edit and translate, block/unblock, last-seen privacy, status likes and custom chat wallpapers.",
    tags: ["HTML5", "CSS3", "JavaScript ES6", "Firebase"], live: "https://amna-attaria0816.github.io/Chatly/", github: "https://github.com/Amna-attaria0816/Chatly" },
  { _id: "3", title: "Veloce Studio", badge: "Solo | 3 Days",
    description: "Car-themed premium landing page showcasing high-end brand aesthetics, with performance-driven styling and fluid responsive design.",
    tags: ["Tailwind CSS", "HTML5", "Responsive Design"], live: "https://amna-attaria0816.github.io/Veloce-Studio-by-Tailwind/", github: "https://github.com/Amna-attaria0816/Veloce-Studio-by-Tailwind" },
  { _id: "4", title: "Icecreamify", badge: "Solo | 2 Days",
    description: "Cute, visually aesthetic app with user-friendly structure, smooth interactive transitions and an elegant product-block layout.",
    tags: ["HTML5", "CSS3", "JavaScript ES6"], live: "https://ice-creamify.netlify.app/", github: "https://github.com/Amna-attaria0816/Ice-Creamify" },
  { _id: "5", title: "QR Code Generator & Color Changer", badge: "Solo | 1 Day each",
    description: "Two JavaScript utilities: a clean tool that outputs instant QR codes from text, and a DOM-driven app using event listeners for instant background changes.",
    tags: ["JavaScript", "DOM", "Custom CSS"], live: "https://amna-attaria0816.github.io/Qr-code-generator/", github: "https://github.com/Amna-attaria0816/Qr-code-generator" },
];
