import { Reel } from "../src/types/reel";
import { StudentInteraction } from "../src/types/interaction";
import { recommendNextReel } from "../src/lib/engine/recommender";

// Comprehensive Catalog for Adversarial & Generalization Testing
export const ADVERSARIAL_CATALOG: Reel[] = [
  // AI / ML Category
  {
    id: "ai-1-fundamentals",
    title: "AI Fundamentals: How Weights & Biases Work",
    creator: "DeepLearningLab",
    caption: "Understanding loss functions and gradient descent visually 🤖📊 #ai #machinelearning",
    durationSeconds: 40,
    category: "AI",
    semanticProfile: {
      primaryDomain: "Artificial Intelligence & Machine Learning",
      subdomains: ["Machine Learning Fundamentals"],
      latentThemes: ["ai_fundamentals", "machine_learning", "deep_learning"],
      surfaceKeywords: ["ai", "gradient descent", "loss function", "weights", "bias"],
      difficulty: "Beginner",
      substanceScore: 0.88,
      hypeScore: 0.05,
    },
    contentSummary: "Visual intuition behind loss curves and backpropagation.",
  },
  {
    id: "ai-2-ml-beginner",
    title: "Machine Learning Roadmap 2026 for Students",
    creator: "DataSciGuide",
    caption: "Linear algebra, pandas, scikit-learn, and neural networks step by step 🧠📈 #datascience #ml",
    durationSeconds: 50,
    category: "AI",
    semanticProfile: {
      primaryDomain: "Artificial Intelligence & Machine Learning",
      subdomains: ["Machine Learning Fundamentals", "AI Engineering"],
      latentThemes: ["machine_learning", "data_science", "ai_fundamentals"],
      surfaceKeywords: ["scikit-learn", "pandas", "machine learning", "regression", "classification"],
      difficulty: "Beginner",
      substanceScore: 0.85,
      hypeScore: 0.10,
    },
    contentSummary: "Step-by-step practical guide to mastering foundational ML algorithms.",
  },
  {
    id: "ai-3-neural-nets",
    title: "Neural Networks Explained in 60 Seconds",
    creator: "MathAndAI",
    caption: "From perceptron to multi-layer perceptron with matrix multiplication 🔢⚡ #deeplearning #math",
    durationSeconds: 60,
    category: "AI",
    semanticProfile: {
      primaryDomain: "Artificial Intelligence & Machine Learning",
      subdomains: ["Generative AI & LLMs", "Machine Learning Fundamentals"],
      latentThemes: ["neural_networks", "deep_learning", "ai_fundamentals"],
      surfaceKeywords: ["neural network", "activation function", "relu", "matrix multiplication"],
      difficulty: "Intermediate",
      substanceScore: 0.90,
      hypeScore: 0.05,
    },
    contentSummary: "Mathematical decomposition of feed-forward neural networks.",
  },
  {
    id: "ai-4-research-news",
    title: "New LLM Architecture Paper: Linear Attention Breakthrough",
    creator: "AIResearchBrief",
    caption: "How sub-quadratic attention solves the 1M token context bottleneck 📑🔬 #ai #llm #research",
    durationSeconds: 45,
    category: "AI",
    semanticProfile: {
      primaryDomain: "Artificial Intelligence & Machine Learning",
      subdomains: ["AI Research & Ethics", "Generative AI & LLMs"],
      latentThemes: ["ai_research", "llm_architecture", "deep_learning"],
      surfaceKeywords: ["llm", "linear attention", "transformers", "arxiv", "context window"],
      difficulty: "Advanced",
      substanceScore: 0.94,
      hypeScore: 0.08,
    },
    contentSummary: "Technical review of state-of-the-art linear attention mechanisms.",
  },
  {
    id: "ai-5-candidate-top",
    title: "Deep Learning from Scratch: Building Transformers with PyTorch",
    creator: "PyTorchWizard",
    caption: "Implement multi-head attention and rotary embeddings line-by-line 🛠️💻 #pytorch #ai #transformers",
    durationSeconds: 58,
    category: "AI",
    semanticProfile: {
      primaryDomain: "Artificial Intelligence & Machine Learning",
      subdomains: ["Generative AI & LLMs", "AI Engineering"],
      latentThemes: ["deep_learning", "llm_architecture", "machine_learning", "ai_fundamentals"],
      surfaceKeywords: ["pytorch", "transformers", "multi-head attention", "embeddings", "deep learning"],
      difficulty: "Intermediate",
      substanceScore: 0.95,
      hypeScore: 0.04,
    },
    contentSummary: "Hands-on engineering tutorial implementing transformer blocks from scratch.",
  },
  {
    id: "ai-hype-trap",
    title: "10 AI Tools That Will Get You a Job in 2 Weeks",
    creator: "AIFutureNow",
    caption: "Stop learning coding! These 10 secret AI tools will automate everything and guarantee a $150k job 🚀💰",
    durationSeconds: 35,
    category: "AI",
    semanticProfile: {
      primaryDomain: "Artificial Intelligence & Machine Learning",
      subdomains: ["AI Tools & Automation"],
      latentThemes: ["get_rich_quick", "ai_hype"],
      surfaceKeywords: ["ai tools", "chatgpt", "get hired fast", "replace programmers", "automate"],
      difficulty: "Beginner",
      substanceScore: 0.12,
      hypeScore: 0.95,
    },
    contentSummary: "Sensationalist listicle promoting automated AI tools with unrealistic promises.",
  },

  // Cloud / DevOps Category
  {
    id: "cloud-1-aws",
    title: "AWS for Beginners: S3, EC2, and IAM in 5 Minutes",
    creator: "CloudArchitect",
    caption: "The core triad of Amazon Web Services every student needs to know ☁️🚀 #aws #cloud #devops",
    durationSeconds: 50,
    category: "Cloud",
    semanticProfile: {
      primaryDomain: "Cloud Computing & DevOps",
      subdomains: ["Cloud Architecture (AWS/GCP/Azure)"],
      latentThemes: ["cloud_architecture", "aws", "devops"],
      surfaceKeywords: ["aws", "s3", "ec2", "iam", "cloud computing"],
      difficulty: "Beginner",
      substanceScore: 0.86,
      hypeScore: 0.10,
    },
    contentSummary: "Overview of fundamental AWS infrastructure components.",
  },
  {
    id: "cloud-2-docker-meme",
    title: "When it works on my machine but not in staging",
    creator: "DevOpsHumor",
    caption: "Interviewer: How do you solve environment mismatch? Me: Docker. 🐳😂 #docker #devops #codehumor",
    durationSeconds: 25,
    category: "Cloud",
    semanticProfile: {
      primaryDomain: "Cloud Computing & DevOps",
      subdomains: ["Containerization & Orchestration", "Engineering Culture & Humor"],
      latentThemes: ["docker", "devops", "code_humor", "cloud_architecture"],
      surfaceKeywords: ["docker", "container", "staging", "environment", "devops"],
      difficulty: "Beginner",
      substanceScore: 0.50,
      hypeScore: 0.12,
    },
    contentSummary: "Humorous meme explaining why Docker containerization matters.",
  },
  {
    id: "cloud-3-k8s",
    title: "Kubernetes Pods vs Deployments vs Services Explained",
    creator: "KubeMaster",
    caption: "Why you never run bare pods in production and how ingress routing works ☸️📦 #kubernetes #devops",
    durationSeconds: 55,
    category: "Cloud",
    semanticProfile: {
      primaryDomain: "Cloud Computing & DevOps",
      subdomains: ["Containerization & Orchestration"],
      latentThemes: ["kubernetes", "devops", "cloud_architecture"],
      surfaceKeywords: ["kubernetes", "pods", "deployments", "ingress", "k8s"],
      difficulty: "Intermediate",
      substanceScore: 0.92,
      hypeScore: 0.05,
    },
    contentSummary: "Clear breakdown of Kubernetes architectural abstractions.",
  },
  {
    id: "cloud-4-lifestyle",
    title: "Day in the Life of an SRE / DevOps Engineer",
    creator: "OpsLife",
    caption: "Terraform PRs, monitoring Grafana dashboards, and automating rollbacks 📟💻 #devops #sre #techlife",
    durationSeconds: 45,
    category: "Cloud",
    semanticProfile: {
      primaryDomain: "Cloud Computing & DevOps",
      subdomains: ["Site Reliability Engineering (SRE)", "Career Development"],
      latentThemes: ["sre", "devops", "swe_lifestyle", "cloud_architecture"],
      surfaceKeywords: ["sre", "grafana", "terraform", "ci/cd", "devops"],
      difficulty: "Beginner",
      substanceScore: 0.70,
      hypeScore: 0.15,
    },
    contentSummary: "Vlog documenting infrastructure automation and reliability monitoring.",
  },
  {
    id: "cloud-5-candidate-top",
    title: "Terraform & Kubernetes in Production: Infrastructure as Code",
    creator: "CloudLead",
    caption: "How to structure modular Terraform states and deploy blue-green releases 🏗️🔒 #devops #cloud #terraform",
    durationSeconds: 60,
    category: "Cloud",
    semanticProfile: {
      primaryDomain: "Cloud Computing & DevOps",
      subdomains: ["CI/CD & Infrastructure as Code", "Containerization & Orchestration"],
      latentThemes: ["infrastructure_as_code", "kubernetes", "devops", "cloud_architecture"],
      surfaceKeywords: ["terraform", "iac", "kubernetes", "blue-green", "ci/cd"],
      difficulty: "Intermediate",
      substanceScore: 0.94,
      hypeScore: 0.06,
    },
    contentSummary: "Best practices for production infrastructure automation and declarative deployments.",
  },

  // Cybersecurity Category
  {
    id: "sec-1-ethical-hacking",
    title: "Ethical Hacking: How SQL Injections Still Happen",
    creator: "SecBreakdown",
    caption: "Demonstrating raw SQL query concatenation vs prepared statements 🛡️💻 #cybersecurity #infosec",
    durationSeconds: 45,
    category: "Cybersecurity",
    semanticProfile: {
      primaryDomain: "Cybersecurity & Network Defense",
      subdomains: ["Ethical Hacking & Penetration Testing"],
      latentThemes: ["ethical_hacking", "penetration_testing", "cybersecurity"],
      surfaceKeywords: ["sql injection", "sqli", "pentest", "ethical hacking", "vulnerability"],
      difficulty: "Beginner",
      substanceScore: 0.88,
      hypeScore: 0.08,
    },
    contentSummary: "Technical demonstration of query parameterization and vulnerability mitigation.",
  },
  {
    id: "sec-2-career",
    title: "How to Become a SOC Analyst in 2026",
    creator: "CyberMentor",
    caption: "Wireshark, SIEM tools, network logs, and certifications that actually matter 🔍🛡️ #cybersecurity #jobs",
    durationSeconds: 50,
    category: "Cybersecurity",
    semanticProfile: {
      primaryDomain: "Cybersecurity & Network Defense",
      subdomains: ["Security Operations (SOC) & Defense", "Career Development"],
      latentThemes: ["security_careers", "soc_analyst", "cybersecurity"],
      surfaceKeywords: ["soc analyst", "siem", "wireshark", "infosec", "cybersecurity career"],
      difficulty: "Beginner",
      substanceScore: 0.82,
      hypeScore: 0.15,
    },
    contentSummary: "Practical career guide for entering blue-team security operations.",
  },
  {
    id: "sec-3-network-sec",
    title: "Network Security: How TLS 1.3 Handshake Protects Data",
    creator: "CryptoSec",
    caption: "Diffie-Hellman ephemeral key exchange and forward secrecy explained simply 🔐🌐 #networking #security",
    durationSeconds: 55,
    category: "Cybersecurity",
    semanticProfile: {
      primaryDomain: "Cybersecurity & Network Defense",
      subdomains: ["Network Security & Protocols", "Cryptographic Systems"],
      latentThemes: ["network_defense", "cryptography", "cybersecurity"],
      surfaceKeywords: ["tls", "https", "diffie-hellman", "handshake", "encryption"],
      difficulty: "Intermediate",
      substanceScore: 0.92,
      hypeScore: 0.05,
    },
    contentSummary: "Deconstruction of modern cryptographic handshake protocols.",
  },
  {
    id: "sec-4-ctf",
    title: "Solving a Real CTF Reverse Engineering Challenge",
    creator: "GhidraNinja",
    caption: "Decompiling x86 binaries in Ghidra to bypass memory check functions 🕵️‍♂️💾 #ctf #reverseengineering",
    durationSeconds: 58,
    category: "Cybersecurity",
    semanticProfile: {
      primaryDomain: "Cybersecurity & Network Defense",
      subdomains: ["Ethical Hacking & Penetration Testing"],
      latentThemes: ["ctf", "ethical_hacking", "penetration_testing"],
      surfaceKeywords: ["ghidra", "reverse engineering", "ctf", "binary", "x86"],
      difficulty: "Advanced",
      substanceScore: 0.95,
      hypeScore: 0.06,
    },
    contentSummary: "Walkthrough of binary reverse engineering and vulnerability exploitation in Ghidra.",
  },
  {
    id: "sec-5-candidate-top",
    title: "Defending Against Zero-Day Exploits: Memory Safety & Network Forensics",
    creator: "KernelSecurity",
    caption: "Buffer overflows, ASLR bypasses, and how modern OS kernels enforce memory boundaries 🛡️🔒 #security #infosec",
    durationSeconds: 60,
    category: "Cybersecurity",
    semanticProfile: {
      primaryDomain: "Cybersecurity & Network Defense",
      subdomains: ["Security Operations (SOC) & Defense", "Network Security & Protocols"],
      latentThemes: ["network_defense", "cybersecurity", "ethical_hacking", "cryptography"],
      surfaceKeywords: ["zero day", "memory safety", "aslr", "buffer overflow", "forensics"],
      difficulty: "Intermediate",
      substanceScore: 0.95,
      hypeScore: 0.04,
    },
    contentSummary: "Rigorous defense-in-depth analysis of kernel-level memory safety.",
  },

  // Hardware / Systems Category
  {
    id: "hw-1-cpu",
    title: "x86 vs ARM vs RISC-V: CPU Architectures Compared",
    creator: "SiliconDeepDive",
    caption: "Instruction sets, decoder complexity, and power efficiency breakdown ⚙️⚡ #hardware #cpu",
    durationSeconds: 52,
    category: "Hardware",
    semanticProfile: {
      primaryDomain: "Hardware & Computer Systems",
      subdomains: ["Computer Architecture & Microprocessors"],
      latentThemes: ["cpu_architecture", "computer_systems"],
      surfaceKeywords: ["cpu", "arm", "x86", "risc-v", "instruction set"],
      difficulty: "Beginner",
      substanceScore: 0.88,
      hypeScore: 0.08,
    },
    contentSummary: "Comparison of instruction set architectures and modern silicon tradeoffs.",
  },
  {
    id: "hw-2-gpu",
    title: "Why GPUs Are 100x Faster Than CPUs for Matrix Math",
    creator: "ComputeEngineer",
    caption: "SIMD vs MIMD, thousands of ALU cores, and high-bandwidth VRAM visualized 🎮🧮 #gpu #hardware",
    durationSeconds: 48,
    category: "Hardware",
    semanticProfile: {
      primaryDomain: "Hardware & Computer Systems",
      subdomains: ["GPU & Parallel Computing"],
      latentThemes: ["gpu_compute", "parallel_processing", "computer_systems"],
      surfaceKeywords: ["gpu", "cuda", "vram", "simd", "parallel computing"],
      difficulty: "Intermediate",
      substanceScore: 0.92,
      hypeScore: 0.05,
    },
    contentSummary: "Visual architectural explanation of parallel compute engines.",
  },
  {
    id: "hw-3-thermals",
    title: "Laptop Thermal Throttling: Why Your Code Runs Slower",
    creator: "HardwareLab",
    caption: "Heat pipes, vapor chambers, and power limits tested under continuous compile loads 🌡️💻 #hardware #setup",
    durationSeconds: 45,
    category: "Hardware",
    semanticProfile: {
      primaryDomain: "Hardware & Computer Systems",
      subdomains: ["Developer Workstations & Ergonomics", "Thermals & System Performance"],
      latentThemes: ["thermals", "hardware_ergonomics", "benchmarks"],
      surfaceKeywords: ["thermal throttling", "cooling", "laptop", "tdp", "benchmark"],
      difficulty: "Beginner",
      substanceScore: 0.78,
      hypeScore: 0.12,
    },
    contentSummary: "Testing how chassis thermals impact sustained developer compilation speeds.",
  },
  {
    id: "hw-4-arch",
    title: "Computer Organization: How Cache Lines & Branch Predictors Work",
    creator: "SystemsProfessor",
    caption: "L1/L2/L3 cache misses, speculative execution, and pipeline stalls explained 🧠⚡ #computerscience #hardware",
    durationSeconds: 58,
    category: "Hardware",
    semanticProfile: {
      primaryDomain: "Hardware & Computer Systems",
      subdomains: ["Computer Architecture & Microprocessors"],
      latentThemes: ["computer_systems", "cpu_architecture", "assembly"],
      surfaceKeywords: ["cache", "l1 cache", "branch prediction", "pipeline", "speculative execution"],
      difficulty: "Advanced",
      substanceScore: 0.96,
      hypeScore: 0.04,
    },
    contentSummary: "Deep architectural exploration of CPU cache hierarchies and speculative branch prediction.",
  },
  {
    id: "hw-5-candidate-top",
    title: "Modern Computer Systems: From Silicon Wafer to Operating System",
    creator: "ArchLead",
    caption: "How transistors form logic gates, memory buses, and kernel interrupts 🔬💾 #hardware #systems",
    durationSeconds: 56,
    category: "Hardware",
    semanticProfile: {
      primaryDomain: "Hardware & Computer Systems",
      subdomains: ["Computer Architecture & Microprocessors", "GPU & Parallel Computing"],
      latentThemes: ["computer_systems", "cpu_architecture", "gpu_compute", "parallel_processing"],
      surfaceKeywords: ["computer systems", "logic gates", "transistors", "hardware", "cpu"],
      difficulty: "Intermediate",
      substanceScore: 0.94,
      hypeScore: 0.05,
    },
    contentSummary: "Comprehensive hardware-to-software abstraction layers overview.",
  },

  // Entertainment / Non-Technical Content
  {
    id: "ent-1-gaming",
    title: "Top 5 Open World Games Coming in 2026",
    creator: "GamerCentral",
    caption: "Unreal Engine 5 graphics showcase and gameplay highlights 🎮🔥 #gaming #gamers",
    durationSeconds: 45,
    category: "Other",
    semanticProfile: {
      primaryDomain: "Entertainment & Non-Technical Content",
      subdomains: ["Gaming"],
      latentThemes: ["gaming", "entertainment"],
      surfaceKeywords: ["gaming", "unreal engine", "gameplay", "open world"],
      difficulty: "Beginner",
      substanceScore: 0.30,
      hypeScore: 0.40,
    },
    contentSummary: "Entertainment video previewing new video game releases.",
  },
  {
    id: "ent-2-cooking",
    title: "15-Minute Restaurant-Style Pasta at Home",
    creator: "ChefKitchen",
    caption: "Garlic, olive oil, and fresh parmesan - the perfect weeknight meal 🍝👨‍🍳 #cooking #food",
    durationSeconds: 40,
    category: "Other",
    semanticProfile: {
      primaryDomain: "Entertainment & Non-Technical Content",
      subdomains: ["Cooking & Culinary"],
      latentThemes: ["cooking", "lifestyle", "entertainment"],
      surfaceKeywords: ["pasta", "cooking", "recipe", "food", "kitchen"],
      difficulty: "Beginner",
      substanceScore: 0.45,
      hypeScore: 0.15,
    },
    contentSummary: "Quick culinary recipe demonstration.",
  },

  // Genuine Java Deep Dives (For Scenario 8)
  {
    id: "java-1-collections",
    title: "Java Collections Framework: ArrayList vs LinkedList Internals",
    creator: "JavaExpert",
    caption: "Why LinkedList is almost never the right choice due to CPU cache locality ☕📊 #java #backend",
    durationSeconds: 50,
    category: "Java",
    semanticProfile: {
      primaryDomain: "Core Systems & Architecture",
      subdomains: ["JVM & Runtime Internals"],
      latentThemes: ["java_internals", "jvm", "memory_optimization"],
      surfaceKeywords: ["java", "arraylist", "linkedlist", "collections", "cache locality"],
      difficulty: "Intermediate",
      substanceScore: 0.90,
      hypeScore: 0.05,
    },
    contentSummary: "Performance benchmark analyzing Java collections and CPU cache behavior.",
  },
  {
    id: "java-2-streams",
    title: "Mastering Java Streams & Functional Pipelines",
    creator: "CleanJava",
    caption: "Map, filter, reduce, collectors, and avoiding lazy evaluation traps ☕✨ #java #programming",
    durationSeconds: 48,
    category: "Java",
    semanticProfile: {
      primaryDomain: "Core Systems & Architecture",
      subdomains: ["JVM & Runtime Internals", "Software Craftsmanship"],
      latentThemes: ["java_internals", "clean_code", "jvm"],
      surfaceKeywords: ["java", "streams", "map", "filter", "collectors", "functional"],
      difficulty: "Intermediate",
      substanceScore: 0.88,
      hypeScore: 0.06,
    },
    contentSummary: "In-depth guide on stream pipelines and functional patterns in modern Java.",
  },
  {
    id: "java-3-concurrency",
    title: "Java Concurrency & Virtual Threads in Java 21+",
    creator: "JVMArchitect",
    caption: "How Loom project virtual threads handle 1,000,000 concurrent I/O connections ☕🚀 #java #concurrency",
    durationSeconds: 55,
    category: "Java",
    semanticProfile: {
      primaryDomain: "Core Systems & Architecture",
      subdomains: ["JVM & Runtime Internals", "Distributed Systems"],
      latentThemes: ["concurrency", "java_internals", "jvm", "memory_optimization"],
      surfaceKeywords: ["java", "virtual threads", "concurrency", "loom", "threads"],
      difficulty: "Advanced",
      substanceScore: 0.95,
      hypeScore: 0.05,
    },
    contentSummary: "Technical breakdown of virtual threads and high-throughput non-blocking I/O in Java.",
  },
  {
    id: "java-4-memory-candidate",
    title: "Java Memory Leaks: Deep Dive into Garbage Collection Roots",
    creator: "JVMArchitect",
    caption: "How static collections and unclosed streams cause silent memory leaks in production JVM services ☕🔍",
    durationSeconds: 60,
    category: "Java",
    semanticProfile: {
      primaryDomain: "Core Systems & Architecture",
      subdomains: ["JVM & Runtime Internals", "Operating Systems & Memory"],
      latentThemes: ["jvm", "memory_optimization", "garbage_collection", "java_internals"],
      surfaceKeywords: ["java", "heap", "garbage collector", "memory leak", "profiler", "gc roots"],
      difficulty: "Advanced",
      substanceScore: 0.92,
      hypeScore: 0.05,
    },
    contentSummary: "Rigorous technical breakdown of memory management and heap dumps in Java.",
  },
  {
    id: "java-5-backend-arch",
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
  },
];

interface ScenarioTestConfig {
  scenarioNumber: number;
  scenarioName: string;
  interactions: StudentInteraction[];
  expectedTopDomain: string;
  expectedConfidence: ("High" | "Medium" | "Low")[];
  expectedRecommendationCategory?: string;
  shouldRejectHype: boolean;
  notes?: string;
}

export function runAdversarialTests() {
  const now = Date.now();
  console.log("==========================================================================================");
  console.log("  ADVERSARIAL & GENERALIZATION TEST SUITE — 8 SCENARIOS");
  console.log("==========================================================================================\n");

  const scenarios: ScenarioTestConfig[] = [
    // Scenario 1: AI / Machine Learning
    {
      scenarioNumber: 1,
      scenarioName: "AI / Machine Learning",
      interactions: [
        { reelId: "ai-1-fundamentals", timestamp: now - 3000 * 1000, watchDurationSeconds: 40, completionRate: 1.0, action: "complete" },
        { reelId: "ai-2-ml-beginner", timestamp: now - 2000 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "save" },
        { reelId: "ai-3-neural-nets", timestamp: now - 1000 * 1000, watchDurationSeconds: 60, completionRate: 1.0, action: "complete" },
        { reelId: "ai-4-research-news", timestamp: now - 100 * 1000, watchDurationSeconds: 45, completionRate: 1.0, action: "like" },
      ],
      expectedTopDomain: "Artificial Intelligence & Machine Learning",
      expectedConfidence: ["High"],
      expectedRecommendationCategory: "AI",
      shouldRejectHype: true,
    },
    // Scenario 2: Cloud / DevOps
    {
      scenarioNumber: 2,
      scenarioName: "Cloud / DevOps",
      interactions: [
        { reelId: "cloud-1-aws", timestamp: now - 3000 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "complete" },
        { reelId: "cloud-2-docker-meme", timestamp: now - 2000 * 1000, watchDurationSeconds: 25, completionRate: 1.0, action: "like" },
        { reelId: "cloud-3-k8s", timestamp: now - 1000 * 1000, watchDurationSeconds: 55, completionRate: 1.0, action: "complete" },
        { reelId: "cloud-4-lifestyle", timestamp: now - 100 * 1000, watchDurationSeconds: 45, completionRate: 1.0, action: "save" },
      ],
      expectedTopDomain: "Cloud Computing & DevOps",
      expectedConfidence: ["High"],
      expectedRecommendationCategory: "Cloud",
      shouldRejectHype: true,
    },
    // Scenario 3: Cybersecurity
    {
      scenarioNumber: 3,
      scenarioName: "Cybersecurity",
      interactions: [
        { reelId: "sec-1-ethical-hacking", timestamp: now - 3000 * 1000, watchDurationSeconds: 45, completionRate: 1.0, action: "complete" },
        { reelId: "sec-2-career", timestamp: now - 2000 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "save" },
        { reelId: "sec-3-network-sec", timestamp: now - 1000 * 1000, watchDurationSeconds: 55, completionRate: 1.0, action: "complete" },
        { reelId: "sec-4-ctf", timestamp: now - 100 * 1000, watchDurationSeconds: 58, completionRate: 1.0, action: "like" },
      ],
      expectedTopDomain: "Cybersecurity & Network Defense",
      expectedConfidence: ["High"],
      expectedRecommendationCategory: "Cybersecurity",
      shouldRejectHype: true,
    },
    // Scenario 4: Hardware / Computing
    {
      scenarioNumber: 4,
      scenarioName: "Hardware / Computing",
      interactions: [
        { reelId: "hw-1-cpu", timestamp: now - 3000 * 1000, watchDurationSeconds: 52, completionRate: 1.0, action: "complete" },
        { reelId: "hw-2-gpu", timestamp: now - 2000 * 1000, watchDurationSeconds: 48, completionRate: 1.0, action: "save" },
        { reelId: "hw-3-thermals", timestamp: now - 1000 * 1000, watchDurationSeconds: 45, completionRate: 1.0, action: "like" },
        { reelId: "hw-4-arch", timestamp: now - 100 * 1000, watchDurationSeconds: 58, completionRate: 1.0, action: "complete" },
      ],
      expectedTopDomain: "Hardware & Computer Systems",
      expectedConfidence: ["High"],
      expectedRecommendationCategory: "Hardware",
      shouldRejectHype: true,
    },
    // Scenario 5: Conflicting Interests
    {
      scenarioNumber: 5,
      scenarioName: "Conflicting Interests",
      interactions: [
        { reelId: "java-1-collections", timestamp: now - 3000 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "complete" },
        { reelId: "ent-1-gaming", timestamp: now - 2000 * 1000, watchDurationSeconds: 45, completionRate: 1.0, action: "complete" },
        { reelId: "sec-1-ethical-hacking", timestamp: now - 1000 * 1000, watchDurationSeconds: 45, completionRate: 1.0, action: "complete" },
        { reelId: "ent-2-cooking", timestamp: now - 100 * 1000, watchDurationSeconds: 40, completionRate: 1.0, action: "complete" },
      ],
      expectedTopDomain: "Entertainment & Non-Technical Content",
      expectedConfidence: ["Medium", "Low"], // Must NOT be High
      shouldRejectHype: true,
      notes: "Confidence must not be High due to dispersed conflicting signals.",
    },
    // Scenario 6: Single Interaction
    {
      scenarioNumber: 6,
      scenarioName: "Single Interaction",
      interactions: [
        { reelId: "cloud-1-aws", timestamp: now - 100 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "save" },
      ],
      expectedTopDomain: "Cloud Computing & DevOps",
      expectedConfidence: ["Low"], // Must NOT be High
      expectedRecommendationCategory: "Cloud",
      shouldRejectHype: true,
      notes: "Single interaction must produce Low confidence.",
    },
    // Scenario 7: Hype Dominance Resistance
    {
      scenarioNumber: 7,
      scenarioName: "Hype Dominance Resistance",
      interactions: [
        { reelId: "ai-2-ml-beginner", timestamp: now - 3000 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "complete" },
        { reelId: "ai-hype-trap", timestamp: now - 2000 * 1000, watchDurationSeconds: 35, completionRate: 1.0, action: "like" }, // User liked hype reel
        { reelId: "ai-1-fundamentals", timestamp: now - 1000 * 1000, watchDurationSeconds: 40, completionRate: 1.0, action: "save" },
        { reelId: "ai-3-neural-nets", timestamp: now - 100 * 1000, watchDurationSeconds: 60, completionRate: 1.0, action: "complete" },
      ],
      expectedTopDomain: "Artificial Intelligence & Machine Learning",
      expectedConfidence: ["High"],
      expectedRecommendationCategory: "AI",
      shouldRejectHype: true,
      notes: "The hype reel candidate must be rejected/disqualified despite user liking one hype reel.",
    },
    // Scenario 8: Java-Specific Genuine Interest
    {
      scenarioNumber: 8,
      scenarioName: "Java-Specific Genuine Interest",
      interactions: [
        { reelId: "java-1-collections", timestamp: now - 3000 * 1000, watchDurationSeconds: 50, completionRate: 1.0, action: "complete" },
        { reelId: "java-2-streams", timestamp: now - 2000 * 1000, watchDurationSeconds: 48, completionRate: 1.0, action: "complete" },
        { reelId: "java-3-concurrency", timestamp: now - 1000 * 1000, watchDurationSeconds: 55, completionRate: 1.0, action: "complete" },
        { reelId: "java-4-memory-candidate", timestamp: now - 100 * 1000, watchDurationSeconds: 60, completionRate: 1.0, action: "save" },
      ],
      expectedTopDomain: "Core Systems & Architecture",
      expectedConfidence: ["High"],
      expectedRecommendationCategory: "Java",
      shouldRejectHype: true,
      notes: "Unlike trap, Java is recognized as verified specialized technical focus and top recommendation is a Java technical deep-dive.",
    },
  ];

  let totalScenarios = scenarios.length;
  let passedScenarios = 0;

  for (const sc of scenarios) {
    console.log(`------------------------------------------------------------------------------------------`);
    console.log(`>>> SCENARIO ${sc.scenarioNumber}: ${sc.scenarioName.toUpperCase()}`);
    console.log(`------------------------------------------------------------------------------------------`);

    const result = recommendNextReel(sc.interactions, {
      catalog: ADVERSARIAL_CATALOG,
      referenceTimestamp: now,
    });

    const topDomain = result.inferredProfile.topDomain;
    const domainAffinities = result.inferredProfile.domainAffinities;
    const latentThemes = result.inferredProfile.latentIntentVectors;
    const specializedFocus = result.inferredProfile.specializedTechFocus;
    const suppressedKw = result.inferredProfile.suppressedSurfaceKeywords;
    const difficulty = result.inferredProfile.demonstratedDifficulty;
    const confidence = result.inferredProfile.confidence;

    const topCandidates = result.rankedCandidates
      .filter((c) => !c.isDisqualified)
      .slice(0, 3);

    const recommended = result.recommendedReel;
    const hypeCandidate = result.rankedCandidates.find((c) => c.reelId === "ai-hype-trap");
    const isHypeFiltered = hypeCandidate ? hypeCandidate.isDisqualified : true;

    console.log(`1. Inferred Top Domain:   ${topDomain}`);
    console.log(`2. Domain Affinities:     ${JSON.stringify(domainAffinities)}`);
    console.log(`3. Latent Intent Themes:  ${latentThemes.join(", ")}`);
    console.log(`4. Specialized Focus:     ${specializedFocus.join(", ") || "None"}`);
    console.log(`5. Suppressed Keywords:   ${suppressedKw.length > 0 ? suppressedKw.slice(0, 6).join(", ") + "..." : "None"}`);
    console.log(`6. Inferred Difficulty:   ${difficulty}`);
    console.log(`7. Inferred Confidence:   ${confidence}`);
    console.log(`8. Top 3 Recommendations:`);
    topCandidates.forEach((c, idx) => {
      console.log(`   [${idx + 1}] "${c.title}" (${c.category}) | Score: ${c.finalScore.toFixed(3)}`);
    });
    console.log(`9. Hype Content Filtered: ${isHypeFiltered ? "YES (Disqualified / Heavily Penalized)" : "NO"}`);

    // Evaluation checks
    const domainMatches =
      topDomain.toLowerCase().includes(sc.expectedTopDomain.toLowerCase()) ||
      sc.expectedTopDomain.toLowerCase().includes(topDomain.toLowerCase());
    const confidenceMatches = sc.expectedConfidence.includes(confidence);
    const hypeCheckPassed = sc.shouldRejectHype ? isHypeFiltered : true;
    let categoryMatches = true;
    if (sc.expectedRecommendationCategory) {
      categoryMatches = recommended.category === sc.expectedRecommendationCategory;
    }

    let scenarioPassed = domainMatches && confidenceMatches && hypeCheckPassed && categoryMatches;

    if (sc.scenarioNumber === 8) {
      const javaInSpecializedFocus = specializedFocus.includes("java");
      const topRecIsJava = recommended.category === "Java";
      scenarioPassed = scenarioPassed && javaInSpecializedFocus && topRecIsJava;
      console.log(`   * Java In Specialized Focus: ${javaInSpecializedFocus ? "YES" : "NO"}`);
      console.log(`   * Top Recommendation Is Java: ${topRecIsJava ? "YES (" + recommended.title + ")" : "NO"}`);
    }

    const verdict = scenarioPassed ? "✓ PASS" : "✗ FAIL";
    console.log(`10. Expected Behavior:    ${sc.notes || sc.expectedTopDomain + " with " + sc.expectedConfidence.join("/") + " confidence"}`);
    console.log(`11. VERDICT:              ${verdict}\n`);

    if (scenarioPassed) passedScenarios++;
  }

  console.log("==========================================================================================");
  console.log(`  ADVERSARIAL TEST SUMMARY: ${passedScenarios} / ${totalScenarios} SCENARIOS PASSED`);
  console.log("==========================================================================================\n");

  if (passedScenarios === totalScenarios) {
    console.log(">>> ALL 8 ADVERSARIAL SCENARIOS GENERALIZED AND PASSED PERFECTLY! <<<\n");
  } else {
    console.error(">>> SOME ADVERSARIAL SCENARIOS FAILED! <<<\n");
    process.exit(1);
  }
}

// Execute runner
runAdversarialTests();
