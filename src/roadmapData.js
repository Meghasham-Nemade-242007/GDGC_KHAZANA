export const TRACKS = [
  {
    id: "web-dev",
    name: "Web Development",
    shortName: "Web Dev",
    icon: "Globe",
    tone: "cyan",
    badge: "Full Stack",
    summary: "Master frontend to backend engineering, modern React, databases, and scalable server architectures.",
    stageCount: 6,
    status: "Active Curriculum"
  },
  {
    id: "cloud",
    name: "Cloud Computing",
    shortName: "Cloud",
    icon: "Cloud",
    tone: "sky",
    badge: "DevOps & GCP",
    summary: "Master Linux, Docker, Kubernetes, CI/CD pipelines, Google Cloud Platform, and infrastructure as code.",
    stageCount: 6,
    status: "Active Curriculum"
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    shortName: "DSA",
    icon: "Binary",
    tone: "amber",
    badge: "Problem Solving",
    summary: "Conquer core data structures, algorithmic patterns, LeetCode mastery, and technical interview problem solving.",
    stageCount: 6,
    status: "Active Curriculum"
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    shortName: "Cybersecurity",
    icon: "ShieldAlert",
    tone: "rose",
    badge: "InfoSec & Defense",
    summary: "Learn ethical hacking, network penetration testing, OWASP web vulnerabilities, and blue-team defense.",
    stageCount: 6,
    status: "Active Curriculum"
  },
  {
    id: "aiml",
    name: "AI & Machine Learning",
    shortName: "AIML",
    icon: "Brain",
    tone: "violet",
    badge: "AI & Data Science",
    summary: "Explore Python data science, machine learning models, neural networks, Deep Learning, and Generative AI / LLMs.",
    stageCount: 6,
    status: "Active Curriculum"
  },
  {
    id: "android",
    name: "Android Development",
    shortName: "Android",
    icon: "Smartphone",
    tone: "emerald",
    badge: "Mobile Apps",
    summary: "Build production Android applications using Kotlin, Jetpack Compose, MVVM architecture, and Room database.",
    stageCount: 6,
    status: "Active Curriculum"
  }
];

export const trackRoadmaps = {
  "web-dev": [
    {
      id: "html",
      order: 1,
      title: "HTML",
      subtitle: "Structure of Web Pages",
      icon: "FileCode",
      tone: "cyan",
      summary: "HTML (HyperText Markup Language) is the foundation of every website. It defines the structure of web pages.",
      resources: [
        {
          channel: "CodeWithHarry",
          title: "Complete HTML Tutorial in Hindi",
          url: "https://www.youtube.com/watch?v=k2DSi1zGEc8&feature=youtu.be"
        },
        {
          channel: "Apna College",
          title: "HTML One Shot Tutorial",
          url: "https://www.youtube.com/watch?v=HcOc7P5BMi4&feature=youtu.be"
        },
        {
          channel: "Prashant Sir",
          title: "HTML Full Course",
          url: "https://www.youtube.com/watch?v=rklidcZ-aLU"
        }
      ]
    },
    {
      id: "css",
      order: 2,
      title: "CSS",
      subtitle: "Styling & Responsive Design",
      icon: "Palette",
      tone: "blue",
      summary: "CSS controls the visual design, typography, layout, and appearance of websites.",
      resources: [
        {
          channel: "Prashant Sir",
          title: "CSS Full Course Tutorial",
          url: "https://www.youtube.com/watch?v=OpWjt_wbV4E&feature=youtu.be"
        },
        {
          channel: "Apna College",
          title: "CSS Complete Tutorial in One Video",
          url: "https://www.youtube.com/watch?v=ESnrn1kAD4E&pp=ygUDY3Nz"
        }
      ]
    },
    {
      id: "javascript",
      order: 3,
      title: "JavaScript",
      subtitle: "Interactivity & Logic",
      icon: "Code",
      tone: "amber",
      summary: "JavaScript makes websites interactive. Without JavaScript, websites would be static.",
      resources: [
        {
          channel: "Prashant Sir",
          title: "JavaScript Full Course",
          url: "https://www.youtube.com/watch?v=cpoXLj24BDY&pp=ygUKSmF2YXNjcmlwdNIHCQkoCwGHKiGM7w%3D%3D"
        },
        {
          channel: "Apna College",
          title: "JavaScript Complete Playlist / Course",
          url: "https://www.youtube.com/watch?v=VlPiVmYuoqw&pp=ygUKSmF2YXNjcmlwdA%3D%3D"
        },
        {
          channel: "College Wallah",
          title: "JavaScript Course for Beginners",
          url: "https://www.youtube.com/watch?v=427pAhy9dI8"
        },
        {
          channel: "Chai aur Code",
          title: "JavaScript Full Playlist with Projects",
          url: "https://www.youtube.com/watch?v=Hr5iLG7sUa0&list=PLu71SKxNbfoBuX3f4EOACle2y-tRC5Q37"
        }
      ]
    },
    {
      id: "git-github",
      order: 4,
      title: "Git and GitHub",
      subtitle: "Version Control & Collaboration",
      icon: "GitBranch",
      tone: "rose",
      summary: "Git is a version control system. GitHub allows developers to store, manage, and collaborate on code online.",
      resources: [
        {
          channel: "Sheryians Coding School",
          title: "Git & GitHub Complete Tutorial in Hindi",
          url: "https://www.youtube.com/watch?v=r8QQOAicu8Y"
        }
      ]
    },
    {
      id: "react",
      order: 5,
      title: "React",
      subtitle: "Modern Frontend UI Library",
      icon: "Layers",
      tone: "cyan",
      summary: "React is one of the most popular frontend libraries used by modern companies to build web applications.",
      resources: [
        {
          channel: "Sheryians Coding School",
          title: "Modern React Full Course",
          url: "https://www.youtube.com/watch?v=3LRZRSIh_KE&pp=ygUFUmVhY3TSBwkJKAsBhyohjO8%3D"
        },
        {
          channel: "Chai aur Code",
          title: "Chai aur React with Projects Playlist",
          url: "https://www.youtube.com/watch?v=vz1RlUyrc3w&list=PLu71SKxNbfoDqgPchmvIsL4hTnJIrtige"
        },
        {
          channel: "Prashant Sir",
          title: "React Complete Tutorial",
          url: "https://www.youtube.com/watch?v=eILUmCJhl64"
        }
      ]
    },
    {
      id: "backend",
      order: 6,
      title: "Backend Development",
      subtitle: "Choose Node.js or Java FullStack",
      icon: "Server",
      tone: "violet",
      summary: "Once you're comfortable with frontend development, move to backend technologies. Choose either Node.js or Java FullStack.",
      isBackend: true,
      options: [
        {
          name: "Node.js",
          subtitle: "JavaScript Server-Side Stack",
          desc: "Build scalable network applications using JavaScript on the backend with Express.js.",
          resources: [
            {
              channel: "Chai aur Code",
              title: "Node.js & Backend Series Playlist",
              url: "https://youtube.com/playlist?list=PLu71SKxNbfoBGh_8p_NS-ZAh6v7HhYqHW&si=WxSabfDLya91jK1q"
            },
            {
              channel: "Piyush Garg",
              title: "Complete Node.js Full Course Playlist",
              url: "https://youtube.com/playlist?list=PLinedj3B30sDby4Al-i13hQJGQoRQDfPo&si=wTVJXKBTfB_41LIq"
            }
          ]
        },
        {
          name: "Java FullStack",
          subtitle: "Enterprise Java Stack",
          desc: "Enterprise-grade backend development with Core Java, Spring Boot, and robust architectures.",
          resources: [
            {
              channel: "Telusko",
              title: "Java FullStack Course",
              url: "https://youtu.be/q6z_UCBM5Ek"
            }
          ]
        }
      ]
    }
  ],

  "cloud": [
    {
      id: "cloud-foundations",
      order: 1,
      title: "Cloud & Linux Foundations",
      subtitle: "Operating Systems & Networking",
      icon: "Terminal",
      tone: "sky",
      summary: "Master Linux shell commands, file systems, user management, and essential networking concepts (TCP/IP, DNS, SSH).",
      resources: []
    },
    {
      id: "virtualization-iaas",
      order: 2,
      title: "Virtualization & Compute",
      subtitle: "Virtual Machines & VPC Networking",
      icon: "Cpu",
      tone: "indigo",
      summary: "Learn hypervisors, VM provisioning, subnets, firewalls, routing tables, and security groups in modern cloud platforms.",
      resources: []
    },
    {
      id: "docker-containers",
      order: 3,
      title: "Docker & Containerization",
      subtitle: "Image Building & Multi-stage Containers",
      icon: "Box",
      tone: "cyan",
      summary: "Containerize microservices with Docker, write optimized Dockerfiles, manage volumes, networks, and multi-container Docker Compose.",
      resources: []
    },
    {
      id: "kubernetes",
      order: 4,
      title: "Kubernetes Orchestration",
      subtitle: "Pods, Services & Cluster Management",
      icon: "Boxes",
      tone: "blue",
      summary: "Deploy resilient container workloads using Kubernetes: Pods, Deployments, Services, ConfigMaps, Secrets, Ingress, and Helm charts.",
      resources: []
    },
    {
      id: "cicd-terraform",
      order: 5,
      title: "CI/CD & Terraform (IaC)",
      subtitle: "Automated Pipelines & Infrastructure as Code",
      icon: "Workflow",
      tone: "amber",
      summary: "Automate delivery using GitHub Actions or GitLab CI, and provision declarative infrastructure using HashiCorp Terraform.",
      resources: []
    },
    {
      id: "gcp-cloud-architecture",
      order: 6,
      title: "Google Cloud & Serverless",
      subtitle: "GCP Architecture & Observability",
      icon: "CloudRain",
      tone: "emerald",
      summary: "Master Google Cloud Platform (GKE, Cloud Run, Cloud Functions, Pub/Sub) and implement enterprise monitoring with Cloud Logging and Prometheus.",
      resources: []
    }
  ],

  "dsa": [
    {
      id: "complexity-basics",
      order: 1,
      title: "Complexity & Basic Math",
      subtitle: "Time, Space & Asymptotic Analysis",
      icon: "Gauge",
      tone: "amber",
      summary: "Master Big-O, Big-Theta, Big-Omega notation, recursion fundamentals, bit manipulation, and math foundations for algorithmic speed.",
      resources: []
    },
    {
      id: "arrays-strings",
      order: 2,
      title: "Arrays, Strings & Pointers",
      subtitle: "Sliding Window & Two Pointers",
      icon: "AlignLeft",
      tone: "cyan",
      summary: "Conquer core linear structures, sliding window techniques, two pointers, prefix sums, and fast substring pattern matching.",
      resources: []
    },
    {
      id: "linked-lists-stacks",
      order: 3,
      title: "Linked Lists, Stacks & Queues",
      subtitle: "Linear ADTs & Monotonic Stacks",
      icon: "ListOrdered",
      tone: "violet",
      summary: "Master singly & doubly linked lists, cycle detection, stack evaluation, queue simulations, and monotonic stack algorithms.",
      resources: []
    },
    {
      id: "trees-bst",
      order: 4,
      title: "Trees & Binary Search",
      subtitle: "Hierarchical Structures & Heaps",
      icon: "GitFork",
      tone: "emerald",
      summary: "Binary trees, BST traversal (pre/in/post/level order), lowest common ancestors, priority queues, and binary heap operations.",
      resources: []
    },
    {
      id: "graphs",
      order: 5,
      title: "Graphs & Graph Algorithms",
      subtitle: "BFS, DFS & Shortest Path",
      icon: "Network",
      tone: "rose",
      summary: "Adjacency representations, breadth-first search, depth-first search, topological sort, Dijkstra's algorithm, and Disjoint Set Union (DSU).",
      resources: []
    },
    {
      id: "dynamic-programming",
      order: 6,
      title: "Dynamic Programming",
      subtitle: "Memoization, Tabulation & DP Patterns",
      icon: "Sparkles",
      tone: "indigo",
      summary: "Master 1D & 2D Dynamic Programming, 0/1 Knapsack, Longest Common Subsequence, Grid paths, and recursive backtracking.",
      resources: []
    }
  ],

  "cybersecurity": [
    {
      id: "security-fundamentals",
      order: 1,
      title: "Security & Network Principles",
      subtitle: "CIA Triad & Protocol Fundamentals",
      icon: "Shield",
      tone: "rose",
      summary: "Understand the CIA triad, OSI layer security, TCP/IP handshakes, packet analysis with Wireshark, and threat modeling fundamentals.",
      resources: []
    },
    {
      id: "linux-recon",
      order: 2,
      title: "Linux & Reconnaissance",
      subtitle: "Kali Linux & Information Gathering",
      icon: "Search",
      tone: "amber",
      summary: "Learn Kali Linux utilities, passive & active OSINT, network scanning with Nmap, banner grabbing, and vulnerability mapping.",
      resources: []
    },
    {
      id: "web-security-owasp",
      order: 3,
      title: "Web Security & OWASP Top 10",
      subtitle: "Injection, XSS, CSRF & Broken Auth",
      icon: "Bug",
      tone: "violet",
      summary: "Exploit and mitigate SQL Injection, Cross-Site Scripting (XSS), CSRF, SSRF, IDOR, and authentication bypasses using Burp Suite.",
      resources: []
    },
    {
      id: "pentesting",
      order: 4,
      title: "Penetration Testing & Exploitation",
      subtitle: "System Hacking & Metasploit",
      icon: "Crosshair",
      tone: "rose",
      summary: "Hands-on penetration testing methodologies, Metasploit framework, payload crafting, privilege escalation (Linux/Windows), and lateral movement.",
      resources: []
    },
    {
      id: "cryptography",
      order: 5,
      title: "Cryptography & PKI",
      subtitle: "Symmetric, Asymmetric & Hashes",
      icon: "Key",
      tone: "cyan",
      summary: "Symmetric (AES) and asymmetric (RSA/ECC) encryption, hash algorithms (SHA-256), digital signatures, TLS/SSL handshakes, and Public Key Infrastructure.",
      resources: []
    },
    {
      id: "defensive-soc",
      order: 6,
      title: "Defensive Security & SOC Ops",
      subtitle: "SIEM, Blue Teaming & Incident Response",
      icon: "ShieldCheck",
      tone: "emerald",
      summary: "Log analysis, SIEM tools (Splunk, Wazuh), firewall & IDS/IPS configurations, threat hunting, and modern incident response playbooks.",
      resources: []
    }
  ],

  "aiml": [
    {
      id: "python-datascience",
      order: 1,
      title: "Python & Data Foundations",
      subtitle: "NumPy, Pandas & Visualization",
      icon: "FileSpreadsheet",
      tone: "violet",
      summary: "Master Python scientific libraries: vectorized computing with NumPy, data wrangling with Pandas, and exploratory data analysis with Matplotlib & Seaborn.",
      resources: []
    },
    {
      id: "math-for-ai",
      order: 2,
      title: "Mathematics for Machine Learning",
      subtitle: "Linear Algebra & Statistics",
      icon: "Binary",
      tone: "indigo",
      summary: "Linear algebra (vectors, matrices, eigenvalues), multivariable calculus, gradient descent optimization, probability distributions, and statistical hypothesis testing.",
      resources: []
    },
    {
      id: "machine-learning",
      order: 3,
      title: "Supervised & Unsupervised ML",
      subtitle: "Scikit-Learn & Classical Algorithms",
      icon: "Cpu",
      tone: "cyan",
      summary: "Linear/Logistic Regression, Decision Trees, Random Forests, SVMs, K-Means Clustering, PCA, and model evaluation metrics (ROC/AUC, Cross-Validation).",
      resources: []
    },
    {
      id: "deep-learning",
      order: 4,
      title: "Deep Learning & Neural Networks",
      subtitle: "PyTorch, TensorFlow & Backpropagation",
      icon: "Brain",
      tone: "pink",
      summary: "Artificial Neural Networks (ANNs), forward & backward propagation, activation functions, regularization techniques, and PyTorch model building.",
      resources: []
    },
    {
      id: "cv-nlp",
      order: 5,
      title: "Computer Vision & NLP",
      subtitle: "CNNs, RNNs & Transformers",
      icon: "Eye",
      tone: "amber",
      summary: "Convolutional Neural Networks (CNNs) for image classification and object detection; Recurrent Neural Networks (LSTMs), tokenization, and self-attention Transformer architectures.",
      resources: []
    },
    {
      id: "genai-llms",
      order: 6,
      title: "Generative AI & LLM Systems",
      subtitle: "RAG, LangChain & Fine-tuning",
      icon: "Sparkles",
      tone: "emerald",
      summary: "Large Language Models, prompt engineering, Retrieval-Augmented Generation (RAG) with vector databases, LangChain orchestration, and PEFT / LoRA fine-tuning.",
      resources: []
    }
  ],

  "android": [
    {
      id: "kotlin-foundations",
      order: 1,
      title: "Kotlin Language & OOP",
      subtitle: "Modern Idiomatic Kotlin",
      icon: "Code",
      tone: "emerald",
      summary: "Master modern Kotlin: null safety, data classes, extension functions, lambdas, higher-order functions, and Object-Oriented Programming for mobile.",
      resources: []
    },
    {
      id: "jetpack-compose",
      order: 2,
      title: "Android Studio & Jetpack Compose",
      subtitle: "Declarative UI & Theming",
      icon: "Smartphone",
      tone: "cyan",
      summary: "Set up Android Studio, build beautiful responsive user interfaces with Jetpack Compose, Material Design 3, modifiers, and custom components.",
      resources: []
    },
    {
      id: "navigation-lifecycle",
      order: 3,
      title: "Navigation, Lifecycle & State",
      subtitle: "State Hoisting & Compose Navigation",
      icon: "Compass",
      tone: "blue",
      summary: "Manage screen state, understand Android Activity/Composable lifecycles, and implement single-activity navigation using Jetpack Compose Navigation.",
      resources: []
    },
    {
      id: "room-storage",
      order: 4,
      title: "Local Data & Room Database",
      subtitle: "SQLite, DAOs & DataStore",
      icon: "Database",
      tone: "amber",
      summary: "Persist offline data using Room ORM (Entities, DAOs, Migrations) and store user preferences with Jetpack DataStore.",
      resources: []
    },
    {
      id: "networking-coroutines",
      order: 5,
      title: "Networking, APIs & Coroutines",
      subtitle: "Retrofit, Kotlin Coroutines & Flow",
      icon: "Radio",
      tone: "violet",
      summary: "Consume REST APIs using Retrofit and OkHttp, parse JSON, manage asynchronous operations using Kotlin Coroutines, and stream reactive data with StateFlow.",
      resources: []
    },
    {
      id: "architecture-launch",
      order: 6,
      title: "MVVM Architecture & Play Store",
      subtitle: "Hilt Dependency Injection & Deployment",
      icon: "Rocket",
      tone: "rose",
      summary: "Structure enterprise apps using MVVM, Clean Architecture, Dependency Injection with Hilt, write unit tests, generate signed App Bundles, and deploy to Google Play.",
      resources: []
    }
  ]
};

// Backwards compatibility
export const staticRoadmap = trackRoadmaps["web-dev"];
