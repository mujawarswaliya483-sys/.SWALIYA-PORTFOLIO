/**
 * Centralized Project Configuration
 * ---------------------------------
 * Edit this file to add screenshots, live deployment URLs, or demo video URLs.
 *
 * Buttons appear automatically when URLs are set:
 * - githubUrl    -> shows "GitHub" button
 * - liveUrl      -> shows "Live Demo" button
 * - demoVideoUrl -> shows "Watch Demo" button & embeds the video in the modal
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "lumi",
    title: "LUMI — Adaptive Emotional Wellbeing Support",
    category: "Frontend Development / Emotional Wellbeing Platform",
    featured: true,
    status: "In Progress · Frontend Only",
    githubUrl: "https://github.com/mujawarswaliya483-sys/LUMI",
    liveUrl: null,
    demoVideoUrl: null,
    previewImage: "assets/images/projects/lumi-preview.jpg",
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
      "Lucide React"
    ],
    description:
      "A frontend-focused emotional-wellbeing support platform built around Adaptive Support Routing (CONNECT, PROCESS, and CALM) to help people find the right kind of support during difficult emotional moments.",
    features: [
      "CONNECT pathway: match with a peer LUMI Companion with relevant lived experience",
      "PROCESS pathway: structured AI-assisted reflection interface to explore thoughts and identify needs",
      "CALM pathway: short grounding and calming activities for quiet moments",
      "Post-session feedback concept designed to personalize future support recommendations",
      "Frontend-only implementation: backend services, persistent personalization, and production AI integrations are not implemented yet"
    ],
    details: {
      overview:
        "LUMI helps users experiencing loneliness, overthinking, academic pressure, or emotional stress navigate to the right support pathway through Adaptive Support Routing.",
      problemStatement:
        "During emotionally overwhelming moments, people often struggle to identify whether they need peer connection, structured reflection, or simple calming exercises.",
      solution:
        "Designed an adaptive support interface organized into three clear pathways — CONNECT, PROCESS, and CALM — paired with a post-session feedback flow concept.",
      technicalApproach:
        "Component-based frontend built with React.js, Vite, Tailwind CSS, and Lucide React. Currently frontend-only without backend persistence or live production AI APIs.",
      contribution:
        "Developed the frontend-focused application using AI-assisted coding, worked with React components and application structure, and focused on UX and adaptive support routing.",
      screenshots: ["assets/images/projects/lumi-preview.jpg"]
    }
  },
  {
    id: "krishilens",
    title: "KrishiLens — Agricultural Analytics & Soybean Advisory",
    category: "Agricultural Technology / AI-Assisted Development",
    featured: false,
    status: "In Progress · Arambh Hackathon Finalist",
    githubUrl: "https://github.com/mujawarswaliya483-sys/krishilense",
    liveUrl: null,
    demoVideoUrl: null,
    previewImage: "assets/images/projects/krishilens-preview.jpg",
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "TypeScript",
      "Python",
      "FastAPI",
      "scikit-learn",
      "pandas"
    ],
    description:
      "An agricultural analytics and soybean advisory project focused on Sangli district, Maharashtra, exploring 2017–2026 crop data for location-specific harvesting guidance and cultivation insights.",
    features: [
      "Multi-domain 2017–2026 Sangli district soybean dataset (Sentinel-2 NDVI, ERA5 weather, yield, and APMC market data)",
      "FastAPI backend with health, options, model card, harvest advisory, market, and feedback endpoints",
      "React + TypeScript + Tailwind CSS frontend with multi-language support and Recharts visualizations",
      "Presented at Arambh Hackathon and reached the Finalist stage"
    ],
    details: {
      overview:
        "KrishiLens focuses on Sangli district, Maharashtra, using historical 2017–2026 soybean crop data to explore location-specific harvesting guidance, cultivation suitability, and historical crop patterns.",
      problemStatement:
        "Farmers often lack location-specific information to make informed soybean cultivation and harvesting decisions.",
      solution:
        "Combines historical satellite, weather, yield, and mandi market datasets with an advisory interface tailored to Sangli district talukas.",
      technicalApproach:
        "React.js, Vite, Tailwind CSS, and TypeScript frontend paired with a Python FastAPI and scikit-learn backend. Codebase was generated with AI assistance (ChatGPT & Google Antigravity); I am continuing to strengthen my understanding of its architecture and API integration.",
      contribution:
        "Served as Team Lead: helped define the agricultural problem, researched farmer requirements, coordinated the team and task division, generated frontend/backend functionality via AI-assisted prompts, tested the application, and presented at Arambh Hackathon.",
      screenshots: ["assets/images/projects/krishilens-preview.jpg"]
    }
  },
  {
    id: "evalify-ai",
    title: "Evalify AI — Answer Sheet Evaluation",
    category: "AI / Full-Stack Development",
    featured: false,
    status: "Planned / In Development",
    githubUrl: null,
    liveUrl: null,
    demoVideoUrl: null,
    previewImage: null,
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "OCR (Planned)",
      "LLM Integration (Planned)"
    ],
    description:
      "An upcoming AI-assisted examination evaluation platform designed to help teachers process handwritten answer sheets, review suggested marks, and generate student-wise marksheets.",
    features: [
      "Planned: Upload scanned answer sheets or photos of handwritten exam papers",
      "Planned: Extract handwritten content via OCR and evaluate using AI-assisted assessment",
      "Planned: Teacher review and verification workflow for suggested marks",
      "Planned: Student-wise marksheet generation to reduce repetitive manual grading"
    ],
    details: {
      overview:
        "Evalify AI is a planned platform aimed at reducing repetitive manual evaluation work for teachers while keeping final grading verification in the teacher's control.",
      problemStatement:
        "Evaluating large batches of handwritten answer sheets manually is time-consuming and repetitive for educators.",
      solution:
        "Planned workflow to digitize handwritten papers via OCR, generate AI-assisted evaluation suggestions, and let teachers review and finalize student marksheets.",
      technicalApproach:
        "Planned architecture targeting React.js, Node.js, Express.js, MongoDB, OCR, and LLM integration. Not yet implemented.",
      contribution:
        "Currently in the planning and architecture exploration stage.",
      screenshots: []
    }
  }
];
