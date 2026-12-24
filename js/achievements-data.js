/**
 * Centralized Identity, Contact, Leadership, Achievements & Certifications Config
 * -----------------------------------------------------------------------------
 * Edit this file to update your resume PDF path, contact details, or add new
 * milestones and certificates.
 */
window.PORTFOLIO_CONTACT = {
  fullName: "Swaliya Sajid Mujawar",
  location: "Jaysingpur, Kolhapur, Maharashtra, India",
  email: "mujawarswaliya483@gmail.com",
  phone: "+91 9270506434",
  phoneHref: "tel:+919270506434",
  githubUrl: "https://github.com/mujawarswaliya483-sys",
  linkedinUrl: "https://www.linkedin.com/in/swaliya-mujawar-218519389",
  // Place your PDF in assets/resume/Swaliya_Sajid_Mujawar_Resume.pdf and set the path below:
  resumeUrl: null,
  // Static email delivery endpoint (FormSubmit delivers straight to your email once activated)
  formEndpoint: "https://formsubmit.co/ajax/mujawarswaliya483@gmail.com"
};

/**
 * Design Patent & 3D Model Showcase Configuration
 * ----------------------------------------------
 * Add your matching Design Patent certificate image and verified metadata here.
 */
window.PORTFOLIO_PATENT = {
  title: "AI BASED COMPUTATIONAL LINGUISTICS DEVICE",
  status: "Certificate of Registration of Design (Class 14-02)",
  designNumber: "505206-001",
  registrationDate: "10/06/2026 (Issued: 23/07/2026)",
  issuingAuthority: "The Patent Office, Government of India",
  holderName:
    "1. Mr. Praveen Shivaji Atigre, 2. Mr. Nilesh Sharad Jadhav, 3. Mr. Vikas Dhula Thorat, 4. Mr. Arvind Madhukar Bhandare, 5. Mr. Vinayak Muragapp Ghewari, 6. Mr. Basawaraj Hebbale",
  certificateImage: "assets/patent/patent-certificate.jpg",
  summary:
    "3D product design model for a multi-category donation kiosk (Blood, Food, and Clothes) with an interactive display interface and dedicated collection bays.",
  models: [
    {
      id: "kiosk-iso",
      src: "assets/patent/3d-model-view-1.jpg",
      caption: "3D Model — Isometric View (Interactive Display & Triple Donation Bays)"
    },
    {
      id: "kiosk-front",
      src: "assets/patent/3d-model-view-2.jpg",
      caption: "3D Model — Front Elevation View (Blood, Food & Clothes Donation Interface)"
    }
  ]
};

window.PORTFOLIO_LEADERSHIP = {
  role: "Founder & Lead",
  title: "Web Development WhatsApp Community",
  organization: "D.K.T.E. Student Initiative",
  summary:
    "Founded and manage a college Web Development WhatsApp community supporting 50+ students interested in web development — helping peers navigate their learning journey, resolve development doubts, and stay consistent.",
  highlights: [
    "Supporting 50+ students interested in web development",
    "Guiding peers through learning roadmaps and development doubts",
    "Coordinating community discussions and overall activities"
  ],
  communityUrl: "https://whatsapp.com/channel/0029VbER0o1KwqSTrgE8wS2g",
  communityLabel: "Join WhatsApp Community"
};

window.PORTFOLIO_MILESTONES = [
  {
    id: "design-patent-holder",
    category: "Intellectual Property",
    title: "Design Patent — Donation Kiosk 3D Model (Details Pending Certificate)",
    organization: "Update Issuing Authority in js/achievements-data.js",
    date: "",
    summary:
      "3D product design for a multi-category Blood, Food, and Clothes donation kiosk. Add your matching Design Patent certificate in js/achievements-data.js to display verified registration details.",
    linkUrl: "#patents",
    linkLabel: "View 3D Model Showcase"
  },
  {
    id: "arambh-hackathon",
    category: "Hackathon",
    title: "Arambh Hackathon Finalist",
    organization: "Walchand College of Engineering, Sangli (KrishiLens)",
    date: "Oct 2026",
    summary:
      "Led the team in defining the problem, coordinating tasks, testing the application, and presenting KrishiLens at WCE Aarambh Hackathon (8–9 Oct 2026), reaching the finalist stage.",
    linkUrl: "https://github.com/mujawarswaliya483-sys/krishilense",
    linkLabel: "View Repository"
  },
  {
    id: "dkte-hackerrank-third",
    category: "Competition · 3rd Prize",
    title: "Third Prize — Build Something Stupid",
    organization: "DKTE HackerRank Campus Crew",
    date: "",
    summary:
      "Conceptualized AlashiRao, a humorous chatbot designed to generate intentionally opposite and sarcastic responses. Contributed idea conceptualization, prompt engineering, testing, and pitch presentation.",
    linkUrl: null,
    linkLabel: ""
  },
  {
    id: "azurexplore-2k26",
    category: "Hackathon Participation",
    title: "AZUREXPLORE 2K26 — CLOUD-A-THON",
    organization: "Microsoft Learn Students Club, WCE Sangli",
    date: "2026",
    summary:
      "Selected through an MCQ-based screening round and participated in CLOUD-A-THON, working across three assigned problem statements (Certificate of Participation).",
    linkUrl: null,
    linkLabel: ""
  },
  {
    id: "dkte-sdc",
    category: "Club Membership",
    title: "General Member — Software Development Club",
    organization: "D.K.T.E. College",
    date: "",
    summary:
      "Selected as a General Member of the college Software Development Club, participating in a collaborative technical learning environment focused on development and teamwork.",
    linkUrl: null,
    linkLabel: ""
  },
  {
    id: "ambar-committee",
    category: "College Initiative",
    title: "Organising Committee Member — AMBAR",
    organization: "D.K.T.E. Exhibition & Magazine Initiative",
    date: "",
    summary:
      "Selected as an organising committee member through an interview for AMBAR, a major college exhibition and magazine initiative (specific responsibilities pending assignment).",
    linkUrl: null,
    linkLabel: ""
  }
];

/**
 * Add verified certificate images and credential URLs here as you upload them.
 */
window.PORTFOLIO_CERTIFICATIONS = [
  {
    id: "azurexplore-cert",
    title: "AZUREXPLORE 2K26 — Certificate of Participation",
    issuer: "Microsoft Learn Students' Club, Walchand College of Engineering, Sangli",
    date: "2026",
    credentialUrl: null,
    imageUrl: "assets/images/certificates/azurexplore-2k26.jpg?v=2",
    notes:
      "Participation certificate earned after clearing the MCQ screening and competing in the AzureXplore 2K26 CLOUD-A-THON."
  },
  {
    id: "arambh-hackathon-cert",
    title: "Aarambh Hackathon 2026 — Finalist & Participation",
    issuer: "Walchand College of Engineering, Sangli",
    date: "8–9 October 2026",
    credentialUrl: null,
    imageUrl: "assets/images/certificates/arambh-hackathon-2026.jpg",
    notes:
      "Presented KrishiLens as Team Lead at WCE Aarambh Hackathon 2026 and reached the finalist stage."
  },
  {
    id: "dkte-hackerrank-cert",
    title: "Third Prize — Build Something Stupid (AlashiRao)",
    issuer: "DKTE HackerRank Campus Crew",
    date: "",
    credentialUrl: null,
    imageUrl: "assets/images/certificates/build-something-stupid-3rd-prize.jpg",
    notes:
      "Awarded Third Prize for conceptualizing, prompt-engineering, and presenting the AlashiRao humorous opposite-response chatbot."
  }
];
