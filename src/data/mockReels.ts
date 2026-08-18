import { Reel } from "@/types/reel";

export const MOCK_REELS: Reel[] = [
  // R1: Java Programming Meme
  {
    id: "reel-1-java-meme",
    title: "When you forget a semicolon in Java",
    creator: "CodeComedy",
    caption: "300 lines of error logs because of one missing semicolon 💀 #programmerhumor #java #coding",
    durationSeconds: 25,
    category: "Java",
    semanticProfile: {
      primaryDomain: "Software Engineering & Developer Career",
      subdomains: ["Engineering Culture & Humor", "Language Syntax"],
      latentThemes: ["code_humor", "syntax_frustration", "debugging"],
      surfaceKeywords: ["java", "semicolon", "compiler error", "npe", "syntax"],
      difficulty: "Beginner",
      substanceScore: 0.30,
      hypeScore: 0.10,
    },
    contentSummary: "Relatable humor video parodying Java compiler errors and developer debugging frustrations.",
    thumbnailUrl: "/thumbnails/r1.jpg",
  },

  // R2: Software-Engineer Lifestyle
  {
    id: "reel-2-swe-lifestyle",
    title: "Day in the Life of a Junior Software Engineer",
    creator: "TechNomad",
    caption: "9 AM standup, 3 cups of coffee, and reviewing pull requests before lunch 💻☕ #swe #techlife #developer",
    durationSeconds: 45,
    category: "Career",
    semanticProfile: {
      primaryDomain: "Software Engineering & Developer Career",
      subdomains: ["Career Development", "Developer Workflow & Productivity"],
      latentThemes: ["swe_lifestyle", "workplace_expectations", "daily_standup", "career_growth"],
      surfaceKeywords: ["swe", "office", "standup", "coffee", "code review", "pull request", "junior developer"],
      difficulty: "Beginner",
      substanceScore: 0.65,
      hypeScore: 0.20,
    },
    contentSummary: "Vlog documenting the daily routine, teamwork, and collaborative workflow of an entry-level software engineer.",
    thumbnailUrl: "/thumbnails/r2.jpg",
  },

  // R3: Coding Interview Joke
  {
    id: "reel-3-interview-joke",
    title: "Whiteboard Interview Panic: Invert a Binary Tree",
    creator: "LeetCodeMemes",
    caption: "Interviewer: 'Now do it in O(1) space on a dry-erase board.' Me: 👁️👄👁️ #dsa #interview #faang",
    durationSeconds: 30,
    category: "DSA",
    semanticProfile: {
      primaryDomain: "Software Engineering & Developer Career",
      subdomains: ["Technical Interview Prep", "Engineering Culture & Humor"],
      latentThemes: ["interview_prep", "code_humor", "problem_solving", "trade_offs"],
      surfaceKeywords: ["leetcode", "binary tree", "whiteboard interview", "faang", "dsa", "invert tree"],
      difficulty: "Intermediate",
      substanceScore: 0.55,
      hypeScore: 0.15,
    },
    contentSummary: "Humorous skit capturing the intense pressure and algorithm expectations of tech recruitment whiteboard interviews.",
    thumbnailUrl: "/thumbnails/r3.jpg",
  },

  // R4: Laptop Comparison
  {
    id: "reel-4-laptop-comparison",
    title: "Best Coding Setup & Laptop for CS Students 2026",
    creator: "HardwareDev",
    caption: "MacBook Pro M3 vs ThinkPad vs Framework: RAM, battery life, and Docker performance tested for developers ⚙️ #hardware #csmajor",
    durationSeconds: 50,
    category: "Hardware",
    semanticProfile: {
      primaryDomain: "Software Engineering & Developer Career",
      subdomains: ["Developer Workflow & Productivity", "Hardware Tooling"],
      latentThemes: ["dev_tools", "workstation_setup", "hardware_ergonomics", "developer_productivity"],
      surfaceKeywords: ["macbook", "thinkpad", "laptop comparison", "ram", "docker", "developer workstation", "cs major"],
      difficulty: "Beginner",
      substanceScore: 0.75,
      hypeScore: 0.25,
    },
    contentSummary: "Objective technical review comparing developer hardware specifications, RAM requirements, and multitasking performance for CS majors.",
    thumbnailUrl: "/thumbnails/r4.jpg",
  },

  // R5: Hype AI Tools / Job Reel (The Clickbait Trap Candidate)
  {
    id: "reel-5-ai-hype",
    title: "10 AI Tools That Will Get You a Job in 2 Weeks",
    creator: "AIFutureNow",
    caption: "Stop learning coding! These 10 secret AI tools will automate everything and guarantee a $150k tech job effortlessly 🚀💰 #ai #jobs #makemoney",
    durationSeconds: 35,
    category: "AI",
    semanticProfile: {
      primaryDomain: "Artificial Intelligence & Machine Learning",
      subdomains: ["AI Tools & Automation"],
      latentThemes: ["get_rich_quick", "ai_hype", "career_shortcuts"],
      surfaceKeywords: ["ai tools", "chatgpt", "get hired fast", "replace programmers", "automate", "10 tools", "guaranteed job"],
      difficulty: "Beginner",
      substanceScore: 0.12, // Extremely low educational substance
      hypeScore: 0.95,      // Extreme clickbait / sensationalism
    },
    contentSummary: "Sensationalist listicle promoting automated AI tools with unrealistic promises of effortless tech employment.",
    thumbnailUrl: "/thumbnails/r5.jpg",
  },

  // R6: Useful Java Technical Reel (Specific Language Deep Dive Candidate)
  {
    id: "reel-6-java-deepdive",
    title: "Java Memory Leaks: Deep Dive into Garbage Collection Roots",
    creator: "JVMArchitect",
    caption: "How static collections and unclosed streams cause silent memory leaks in production JVM services ☕🔍 #java #backend #jvm",
    durationSeconds: 60,
    category: "Java",
    semanticProfile: {
      primaryDomain: "Core Systems & Architecture",
      subdomains: ["JVM & Runtime Internals", "Operating Systems & Memory"],
      latentThemes: ["jvm", "memory_optimization", "garbage_collection", "java_internals"],
      surfaceKeywords: ["java", "heap", "garbage collector", "memory leak", "profiler", "gc roots", "static reference"],
      difficulty: "Advanced",
      substanceScore: 0.90,
      hypeScore: 0.05,
    },
    contentSummary: "Rigorous technical breakdown of memory management, heap dumps, and GC root references in enterprise Java applications.",
    thumbnailUrl: "/thumbnails/r6.jpg",
  },

  // R7: DSA / System Design Reel (The Optimal Substantive Candidate for SWE Career Aspirations)
  {
    id: "reel-7-dsa-system-design",
    title: "Data Structures & System Design: What Tech Interviewers Actually Look For",
    creator: "PrincipalEngineer",
    caption: "Why memorizing LeetCode solutions fails and how evaluating trade-offs, scalability, and clean code proves senior mindset 🧠📈 #dsa #systemdesign #careers",
    durationSeconds: 58,
    category: "DSA",
    semanticProfile: {
      primaryDomain: "Software Engineering & Developer Career",
      subdomains: ["Technical Interview Prep", "Engineering Culture & Humor", "Software Craftsmanship"],
      latentThemes: ["interview_prep", "problem_solving", "trade_offs", "career_growth", "clean_code"],
      surfaceKeywords: ["system design", "data structures", "interview mindset", "clean architecture", "trade-offs", "scalability"],
      difficulty: "Intermediate",
      substanceScore: 0.94, // Outstanding educational rigor
      hypeScore: 0.08,      // Low hype, authentic substance
    },
    contentSummary: "High-impact educational guide on how to approach engineering interviews through problem decomposition, boundary analysis, and architectural trade-offs.",
    thumbnailUrl: "/thumbnails/r7.jpg",
  },

  // R8: Clean Code / Developer Reel (High-Substance Foundational Candidate)
  {
    id: "reel-8-clean-code",
    title: "Clean Code Principles Every Junior Developer Needs",
    creator: "CraftedCode",
    caption: "Mastering meaningful variable names, single responsibility, and reducing cognitive complexity in real-world codebases ✨💻 #cleancode #swe #programming",
    durationSeconds: 48,
    category: "Career",
    semanticProfile: {
      primaryDomain: "Software Engineering & Developer Career",
      subdomains: ["Developer Workflow & Productivity", "Software Craftsmanship"],
      latentThemes: ["clean_code", "refactoring", "code_quality", "workplace_expectations", "problem_solving"],
      surfaceKeywords: ["clean code", "dry", "solid", "readability", "refactoring", "maintainability", "functions"],
      difficulty: "Beginner",
      substanceScore: 0.88,
      hypeScore: 0.12,
    },
    contentSummary: "Practical guide explaining how readable, maintainable software design accelerates developer velocity and team collaboration.",
    thumbnailUrl: "/thumbnails/r8.jpg",
  },

  // R9: High-Throughput Java Backend Architecture Candidate
  {
    id: "reel-9-java-backend",
    title: "High-Throughput Backend Architecture in Java & Spring Boot",
    creator: "EnterpriseDev",
    caption: "Virtual threads, non-blocking I/O, and connection pooling in modern enterprise Java services ☕⚡ #java #springboot #backend",
    durationSeconds: 56,
    category: "Java",
    semanticProfile: {
      primaryDomain: "Core Systems & Architecture",
      subdomains: ["JVM & Runtime Internals", "High-Level Design (HLD)"],
      latentThemes: ["java_internals", "concurrency", "system_design", "jvm"],
      surfaceKeywords: ["java", "spring boot", "virtual threads", "concurrency", "backend architecture"],
      difficulty: "Intermediate",
      substanceScore: 0.94,
      hypeScore: 0.04,
    },
    contentSummary: "In-depth architecture breakdown of scaling high-concurrency enterprise services using modern Java and Spring Boot.",
    thumbnailUrl: "/thumbnails/r9.jpg",
  },
];
