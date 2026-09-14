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
    badge: "Google Cloud & DevOps",
    summary: "Comprehensive 12-phase Google Cloud roadmap: fundamentals, Compute Engine, Firestore, VPC networking, Cloud Run, Docker, CI/CD, BigQuery, GKE, Vertex AI, and capstone portfolio.",
    stageCount: 12,
    unit: "Hands-on Phases",
    status: "12 Phases Complete"
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    shortName: "DSA",
    icon: "Binary",
    tone: "amber",
    badge: "Problem Solving",
    summary: "Conquer core data structures, algorithmic patterns, LeetCode mastery, and technical interview problem solving with the industry's top curated practice sheets.",
    stageCount: 3,
    unit: "Master Sheets",
    status: "3 Master Sheets",
    isSheetsOnly: true,
    featuredSheets: [
      {
        id: "striver-a2z",
        name: "Striver's A2Z DSA Sheet",
        creator: "takeUforward (Raj Vikramaditya)",
        desc: "The comprehensive gold-standard master roadmap from A to Z with step-by-step topics, video explanations, and LeetCode problems.",
        url: "https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z",
        badge: "Comprehensive A-Z",
        features: [
          "16 Step-by-Step Sections (Basics to DP & Graphs)",
          "450+ High-Yield Problems with Video Solutions",
          "Detailed Editorial Articles & Code Snippets",
          "Direct LeetCode & GeeksforGeeks Links"
        ],
        bestFor: "Complete mastery from beginner to FAANG-ready level"
      },
      {
        id: "love-babbar-450",
        name: "Love Babbar 450 DSA Sheet",
        creator: "Love Babbar (Codolio)",
        desc: "The legendary 450 curated coding questions tracker designed specifically to crack top product company technical interviews.",
        url: "https://codolio.com/question-tracker/sheet/love-babbar-sheet",
        badge: "Interview Cracker",
        features: [
          "450 Must-Do Coding Interview Questions",
          "Topic-wise breakdown (Arrays to Graphs & DP)",
          "Live Interactive Progress Tracker with Codolio",
          "Proven checklist for Amazon, Microsoft & Google"
        ],
        bestFor: "High-intensity interview preparation & revision"
      },
      {
        id: "apna-college-dsa",
        name: "Apna College DSA Sheet",
        creator: "Shraddha Khapra (Apna College Alpha)",
        desc: "High-yield problem-solving sheet specially curated for college campus placements, online assessments (OA), and tech interviews.",
        url: "https://dsa.apnacollege.in/sheet/dsa-sheet",
        badge: "Campus Placements",
        features: [
          "Curated for Campus Placements & OA Rounds",
          "Easy-to-Hard Problem Difficulty Progression",
          "Core Data Structures & Algorithmic Patterns",
          "Clean Question Tracker & Bookmark System"
        ],
        bestFor: "Campus placement drives, internships & freshers"
      }
    ]
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    shortName: "Cybersecurity",
    icon: "ShieldAlert",
    tone: "rose",
    badge: "InfoSec & Defense",
    summary: "Complete 15-stage roadmap: computer fundamentals, deep networking, Linux, Windows AD, web security, ethical hacking, SOC operations, cloud defense, and AI security.",
    stageCount: 15,
    status: "15 Stages Complete"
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
      id: "cloud-fundamentals",
      order: 1,
      title: "Cloud Computing Fundamentals",
      subtitle: "IaaS, PaaS, SaaS, Regions, Zones & Elasticity",
      icon: "Cloud",
      tone: "sky",
      summary: "Grasp core cloud concepts: on-premise vs cloud architectures, IaaS, PaaS, and SaaS service models, public/private/hybrid deployments, global regions and zones, scalability, elasticity, and pay-as-you-go economics.",
      procedure: "Learn the concepts → complete beginner material → write a one-page summary → explain IaaS, PaaS and SaaS in your own words.",
      topics: [
        "Cloud Computing Core Concepts",
        "On-Premise vs Cloud Infrastructure",
        "Service Models: IaaS vs PaaS vs SaaS",
        "Deployment Models: Public, Private & Hybrid",
        "Global Architecture: Regions & Availability Zones",
        "High Availability, Scalability & Elasticity",
        "Pay-as-you-go Cloud Economic Model"
      ],
      resources: [
        {
          channel: "Google Cloud Training",
          title: "Google Cloud Training — Cloud Computing Fundamentals",
          url: "https://cloud.google.com/learn/training",
          type: "official"
        },
        {
          channel: "Google Cloud Learn",
          title: "Google Cloud Learn Portal — Cloud Foundations & Guides",
          url: "https://cloud.google.com/learn",
          type: "platform"
        }
      ]
    },
    {
      id: "start-google-cloud",
      order: 2,
      title: "Start with Google Cloud",
      subtitle: "Console, Projects, Billing, APIs & Skills Credits",
      icon: "Compass",
      tone: "indigo",
      summary: "Navigate Google Cloud: project management, billing configurations, enabling APIs, region/zone selection, and leveraging student credits on Google Skills.",
      procedure: "Open the student page → request Google Skills credits if eligible → open Google Skills → start beginner labs → create/access a practice project when required.",
      topics: [
        "Google Cloud Console Navigation",
        "Resource Hierarchy: Organizations, Folders & Projects",
        "Cloud Billing Accounts & Budget Alerts",
        "Enabling & Managing Cloud Service APIs",
        "Selecting Optimal Regions & Zones",
        "Google Skills Boost & Student Credits"
      ],
      resources: [
        {
          channel: "Google Cloud for Students",
          title: "Google Cloud Education — Student Credits & Programs",
          url: "https://cloud.google.com/edu/students",
          type: "official"
        },
        {
          channel: "Google Skills",
          title: "Google Skills Boost — Hands-on Qwiklabs & Cloud Quests",
          url: "https://www.skills.google/",
          type: "practice"
        },
        {
          channel: "Google Cloud Docs",
          title: "Google Cloud Documentation — Getting Started Guides",
          url: "https://cloud.google.com/docs",
          type: "official"
        }
      ]
    },
    {
      id: "compute-engine",
      order: 3,
      title: "Compute Engine (IaaS)",
      subtitle: "Virtual Machines, Machine Types, Disks & SSH",
      icon: "Cpu",
      tone: "blue",
      summary: "Provision and manage virtual machines on Google's infrastructure: machine types, persistent boot disks, secure SSH connectivity, firewall rules, and the complete VM lifecycle.",
      procedure: "Complete a beginner VM lab → create a small VM → connect to it → install a web server → open the required port → serve a simple webpage → stop/delete the VM after practice.",
      topics: [
        "Compute Engine VM Architecture",
        "Machine Families & Custom Machine Types",
        "Persistent Disks & Local SSDs",
        "Secure SSH Access & Cloud Shell",
        "VPC Firewall Rules for HTTP/HTTPS Ports",
        "Web Server Installation (Nginx / Apache)",
        "VM Lifecycle Management (Stop, Start, Delete)"
      ],
      resources: [
        {
          channel: "Compute Engine Docs",
          title: "Compute Engine Documentation — Creating & Managing VMs",
          url: "https://cloud.google.com/compute/docs",
          type: "official"
        },
        {
          channel: "Google Cloud Free Tier",
          title: "Google Cloud Free Tier — Free Monthly e2-micro VM Usage",
          url: "https://cloud.google.com/free",
          type: "platform"
        }
      ]
    },
    {
      id: "storage-and-databases",
      order: 4,
      title: "Storage & Databases",
      subtitle: "Cloud Storage (Buckets), Firestore & Cloud SQL",
      icon: "Database",
      tone: "cyan",
      summary: "Master persistence on GCP: unstructured object storage with Cloud Storage buckets, serverless document NoSQL with Firestore, and managed relational databases with Cloud SQL.",
      procedure: "Create a storage bucket in a lab → upload/download a file → learn access permissions → create a small Firestore dataset → perform basic CRUD operations.",
      topics: [
        "Cloud Storage: Buckets, Objects & Storage Classes",
        "Bucket Access Controls: IAM vs Uniform vs ACLs",
        "Storage Lifecycle Rules (Nearline, Coldline, Archive)",
        "Firestore: Collections & Documents NoSQL Model",
        "Firestore CRUD Operations & Security Rules",
        "Cloud SQL: Managed PostgreSQL / MySQL Relational Data"
      ],
      resources: [
        {
          channel: "Cloud Storage Docs",
          title: "Google Cloud Storage Documentation — Buckets & Objects Guide",
          url: "https://cloud.google.com/storage/docs",
          type: "official"
        },
        {
          channel: "Firestore Docs",
          title: "Cloud Firestore Documentation — Serverless NoSQL Database",
          url: "https://cloud.google.com/firestore/docs",
          type: "official"
        },
        {
          channel: "Cloud SQL Docs",
          title: "Cloud SQL Documentation — Fully Managed Relational Databases",
          url: "https://cloud.google.com/sql/docs",
          type: "official"
        }
      ]
    },
    {
      id: "cloud-networking",
      order: 5,
      title: "VPC Networking & Load Balancing",
      subtitle: "VPCs, Subnets, Firewall Rules & Traffic Distribution",
      icon: "Network",
      tone: "amber",
      summary: "Design resilient cloud networks: Virtual Private Cloud (VPC), subnet allocation, internal/external IP addresses, firewall rule evaluation, static routes, and global HTTP(S) load balancing.",
      procedure: "Create or inspect a VPC in a lab → create a subnet → understand private/public access → study firewall rules → understand how a load balancer distributes traffic.",
      topics: [
        "Virtual Private Cloud (VPC) Global Network Topology",
        "Subnet Creation & CIDR IP Addressing",
        "Private Google Access & Cloud NAT",
        "VPC Firewall Rules (Ingress / Egress)",
        "Routes & Peering between VPCs",
        "Cloud Load Balancing (Global External HTTP(S))",
        "Health Checks & Backend Service Distribution"
      ],
      resources: [
        {
          channel: "VPC Documentation",
          title: "Google Cloud Virtual Private Cloud (VPC) — Official Network Guide",
          url: "https://cloud.google.com/vpc/docs",
          type: "official"
        },
        {
          channel: "Cloud Load Balancing Docs",
          title: "Cloud Load Balancing Documentation — High-Performance Traffic Distribution",
          url: "https://cloud.google.com/load-balancing/docs",
          type: "official"
        }
      ]
    },
    {
      id: "cloud-run",
      order: 6,
      title: "Cloud Run (Serverless Containers)",
      subtitle: "Serverless HTTP Services, Automatic Scaling & Revisions",
      icon: "Zap",
      tone: "emerald",
      summary: "Deploy stateless containers without server overhead. Cloud Run scales automatically from zero to thousands of instances, supports any programming language, and manages revisions seamlessly.",
      procedure: "Start with a simple web/API application → prepare it for deployment → deploy to Cloud Run using a guided lab/tutorial → test the URL → update the application and create a new revision.",
      topics: [
        "Serverless Computing Concepts on GCP",
        "Cloud Run Architecture & Managed Infrastructure",
        "Container Contract: Ports, HTTP & Concurrency",
        "Zero-to-N Autoscaling & Cold Starts",
        "Service Revisions & Rollbacks",
        "Traffic Splitting for Canary Deployments",
        "Custom Domains & Cloud Run HTTPS Endpoints"
      ],
      resources: [
        {
          channel: "Cloud Run Documentation",
          title: "Cloud Run Documentation — Deploying Serverless Containers",
          url: "https://cloud.google.com/run/docs",
          type: "official"
        },
        {
          channel: "Google Cloud Free Tier",
          title: "Google Cloud Free Tier — 2 Million Free Cloud Run Requests/Month",
          url: "https://cloud.google.com/free",
          type: "platform"
        }
      ]
    },
    {
      id: "docker-and-containers",
      order: 7,
      title: "Docker & Containers",
      subtitle: "Images, Dockerfile, Ports & Artifact Registry",
      icon: "Box",
      tone: "cyan",
      summary: "Package applications into immutable, portable units: writing multi-stage Dockerfiles, container port mapping, environment variables, and pushing images to Google Artifact Registry.",
      procedure: "Install Docker → create a Dockerfile → build an image → run the container locally → test the application → learn how images are stored in a registry.",
      topics: [
        "Containerization vs Virtual Machines",
        "Docker Engine Architecture & CLI",
        "Writing Efficient Dockerfiles (FROM, WORKDIR, COPY, RUN, CMD)",
        "Container Ports, Bind Mounts & Volumes",
        "Environment Variables & Configuration Secrets",
        "Google Artifact Registry (Storing & Managing Container Images)",
        "Image Security Scanning & Vulnerability Analysis"
      ],
      resources: [
        {
          channel: "Docker Official Guide",
          title: "Docker Get Started — Official Hands-on Guide",
          url: "https://docs.docker.com/get-started/",
          type: "official"
        },
        {
          channel: "Artifact Registry Docs",
          title: "Google Artifact Registry Documentation — Secure Container Storage",
          url: "https://cloud.google.com/artifact-registry/docs",
          type: "official"
        }
      ]
    },
    {
      id: "cicd-cloud-build",
      order: 8,
      title: "CI/CD & Automated Pipelines",
      subtitle: "Cloud Build, GitHub Triggers & Continuous Deployment",
      icon: "Workflow",
      tone: "violet",
      summary: "Automate code compilation, testing, and deployment: connect GitHub repositories to Cloud Build, write declarative cloudbuild.yaml pipelines, build container images, and trigger automated Cloud Run deployments.",
      procedure: "Push a project to GitHub → create a build workflow → build the application → store the artifact → deploy to Cloud Run → make a code change and verify the updated deployment.",
      topics: [
        "CI/CD Fundamentals & DevOps Principles",
        "Google Cloud Build Architecture & Builders",
        "Writing cloudbuild.yaml Pipeline Definitions",
        "Connecting GitHub Repositories & Automated Triggers",
        "Automated Container Builds & Push to Artifact Registry",
        "Automated Zero-Downtime Deployments to Cloud Run",
        "Verifying Build Logs & Pipeline Diagnostics"
      ],
      resources: [
        {
          channel: "Cloud Build Docs",
          title: "Google Cloud Build Documentation — Automated Build & Deploy Pipelines",
          url: "https://cloud.google.com/build/docs",
          type: "official"
        },
        {
          channel: "Artifact Registry Docs",
          title: "Artifact Registry Documentation — Pipeline Artifact Storage",
          url: "https://cloud.google.com/artifact-registry/docs",
          type: "official"
        },
        {
          channel: "Cloud Run Docs",
          title: "Cloud Run Continuous Deployment — Automated Git Workflows",
          url: "https://cloud.google.com/run/docs",
          type: "official"
        }
      ]
    },
    {
      id: "bigquery-data",
      order: 9,
      title: "Data with BigQuery",
      subtitle: "Serverless Data Warehouse, SQL Analytics & Public Datasets",
      icon: "FileSpreadsheet",
      tone: "indigo",
      summary: "Query petabyte-scale data using Standard SQL: explore Google Cloud public datasets, create datasets and partitioned tables, perform analytical aggregations, and document actionable business insights.",
      procedure: "Open a sample/public dataset → run SELECT queries → filter and aggregate data → create a small analysis → document 3–5 insights.",
      topics: [
        "Cloud Data Warehouses vs Operational Databases",
        "BigQuery Serverless Architecture (Colossus & Dremel)",
        "Exploring Google Cloud Public Datasets",
        "Standard SQL Queries: Aggregations, GROUP BY, Window Functions",
        "Creating Datasets, Tables & Views",
        "Table Partitioning & Clustering for Performance and Cost",
        "Exporting Data & Visualizing Insights"
      ],
      resources: [
        {
          channel: "BigQuery Documentation",
          title: "Google BigQuery Documentation — Serverless Enterprise Analytics",
          url: "https://cloud.google.com/bigquery/docs",
          type: "official"
        },
        {
          channel: "Google Cloud Free Tier",
          title: "BigQuery Free Sandbox — 10 GB Storage & 1 TB Querying/Month Free",
          url: "https://cloud.google.com/free",
          type: "platform"
        }
      ]
    },
    {
      id: "kubernetes-gke",
      order: 10,
      title: "Kubernetes & GKE",
      subtitle: "Pods, Deployments, Services, Clusters & Horizontal Scaling",
      icon: "Boxes",
      tone: "sky",
      summary: "Master enterprise container orchestration with Google Kubernetes Engine (GKE): manage clusters (Autopilot vs Standard), define Pods, Deployments, and Services in YAML, and configure horizontal pod autoscaling.",
      procedure: "Learn basic Docker → complete an introductory Kubernetes lab → understand pods and deployments → deploy a simple container → expose it → practice scaling.",
      topics: [
        "Kubernetes Concepts & Architecture (Control Plane & Worker Nodes)",
        "GKE Autopilot vs Standard Clusters",
        "Pods, ReplicaSets & Deployments",
        "Kubernetes Networking & Services (ClusterIP, NodePort, LoadBalancer)",
        "ConfigMaps, Secrets & Environment Injection",
        "Horizontal Pod Autoscaler (HPA) & Cluster Autoscaling",
        "kubectl CLI Mastery & Cluster Debugging"
      ],
      resources: [
        {
          channel: "GKE Documentation",
          title: "Google Kubernetes Engine (GKE) Documentation — Managed Kubernetes",
          url: "https://cloud.google.com/kubernetes-engine/docs",
          type: "official"
        },
        {
          channel: "Kubernetes.io Tutorials",
          title: "Kubernetes Basics — Official Interactive Hands-on Tutorials",
          url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
          type: "extra"
        }
      ]
    },
    {
      id: "vertex-ai-gemini",
      order: 11,
      title: "AI on Google Cloud",
      subtitle: "Vertex AI Studio, Gemini API, Embeddings & AI Chatbots",
      icon: "Brain",
      tone: "violet",
      summary: "Build intelligent applications on GCP: explore Vertex AI Model Garden, prompt Gemini models via API, build text summarization and classification pipelines, and deploy an AI chatbot.",
      procedure: "Learn basic AI/ML concepts → explore Google Cloud AI resources → try a guided AI lab → build one small AI feature such as summarization, classification or a chatbot.",
      topics: [
        "Google Cloud AI Ecosystem & Vertex AI Architecture",
        "Gemini 1.5 Pro & Flash Foundation Models",
        "Vertex AI Studio: Prompt Engineering & Testing",
        "Integrating Gemini API in Python / Node.js Apps",
        "Building Features: Text Summarization & Semantic Search",
        "Multimodal AI: Text, Vision & Audio Processing",
        "AI Safety Filters & Responsible AI Practices"
      ],
      resources: [
        {
          channel: "Vertex AI Documentation",
          title: "Google Vertex AI Documentation — Enterprise Generative AI Platform",
          url: "https://cloud.google.com/vertex-ai/docs",
          type: "official"
        },
        {
          channel: "Google Cloud AI",
          title: "Google Cloud AI Overview — Models, Tools & Solutions",
          url: "https://cloud.google.com/ai",
          type: "platform"
        },
        {
          channel: "Google Cloud Training",
          title: "Google Cloud Gen AI Training — Hands-on Learning Courses",
          url: "https://cloud.google.com/learn/training",
          type: "official"
        }
      ]
    },
    {
      id: "cloud-capstone-portfolio",
      order: 12,
      title: "Final Project & Portfolio",
      subtitle: "End-to-End Cloud Architecture, Security, GitHub & Resume",
      icon: "Rocket",
      tone: "emerald",
      summary: "Synthesize all cloud services into a full-stack, production-grade cloud solution: design multi-tier architecture, integrate databases and serverless compute, implement IAM security, write an architecture design document, push to GitHub, and showcase on LinkedIn.",
      procedure: "Choose a problem → design the architecture → build → store data → deploy → add basic security → document the architecture → push code to GitHub → add the project to your resume/LinkedIn.",
      topics: [
        "Cloud Architecture Design (Frontend, Backend, DB, Storage)",
        "End-to-End Implementation using Cloud Run, Firestore & Storage",
        "IAM Principle of Least Privilege & Secret Manager Security",
        "Automating Deployment with GitHub Actions or Cloud Build",
        "Drafting Cloud Architecture Diagrams & Design Docs",
        "Publishing Open-Source Code to GitHub with Clean Readme",
        "Showcasing Cloud Credentials on Resume & LinkedIn"
      ],
      resources: [
        {
          channel: "Google Cloud Architecture Center",
          title: "Google Cloud Architecture Center — Reference Architectures & Best Practices",
          url: "https://cloud.google.com/architecture",
          type: "official"
        },
        {
          channel: "Google Cloud Documentation",
          title: "Google Cloud Comprehensive Documentation Portal",
          url: "https://cloud.google.com/docs",
          type: "official"
        },
        {
          channel: "Google Cloud Skill Badges",
          title: "Google Cloud Credentials & Skill Badges — Shareable on LinkedIn",
          url: "https://cloud.google.com/learn/training/credentials",
          type: "platform"
        }
      ]
    }
  ],

  "dsa": [],

  "cybersecurity": [
    {
      id: "computer-fundamentals",
      order: 1,
      title: "Computer Fundamentals",
      subtitle: "Hardware, OS, Processes & Virtualization",
      icon: "Cpu",
      tone: "sky",
      summary: "Master the foundational hardware and operating system mechanics: CPU, RAM, storage, file systems, process handling, client-server models, virtualization, and cloud computing basics.",
      topics: [
        "Computer Hardware Architecture",
        "CPU, RAM & Storage Hierarchies",
        "Operating Systems Architecture",
        "Files & Processes Management",
        "Client-Server Architecture",
        "Virtualization & Hypervisors",
        "Cloud Basics"
      ],
      resources: [
        {
          channel: "TryHackMe",
          title: "TryHackMe Pre-Security Path — Core Computing Foundations",
          url: "https://tryhackme.com/path/outline/presecurity",
          type: "platform"
        },
        {
          channel: "NetworkChuck",
          title: "NetworkChuck — Hardware, CPU, RAM & Server Playlists",
          url: "https://www.youtube.com/@NetworkChuck",
          type: "youtube"
        }
      ]
    },
    {
      id: "networking",
      order: 2,
      title: "Computer Networking",
      subtitle: "OSI, TCP/IP, Subnetting, Wireshark & Nmap",
      icon: "Network",
      tone: "amber",
      isStarred: true,
      starBadge: "Essential Foundation ⭐⭐⭐⭐⭐",
      summary: "The bedrock of cybersecurity. Deep dive into LAN/WAN, IP & MAC addressing, IPv4/IPv6, subnetting, OSI & TCP/IP models, TCP/UDP, DNS, DHCP, routing, firewalls, VPNs, and packet inspection with Wireshark & Nmap.",
      topics: [
        "LAN / WAN Topologies",
        "IP & MAC Addressing",
        "IPv4 / IPv6 Protocol Formats",
        "Subnetting & CIDR Calculation",
        "OSI 7-Layer Model Deep Dive",
        "TCP/IP Model & Packet Flows",
        "TCP 3-Way Handshake vs UDP",
        "DNS, DHCP & NAT Resolution",
        "HTTP / HTTPS & TLS Protocols",
        "SSH / FTP / SMTP Protocols",
        "ARP & ICMP Diagnostics",
        "Routing & Switching Fundamentals",
        "Firewalls, VPNs & Proxy Chaining",
        "Wireshark Packet Analysis",
        "Nmap Port & Service Scanning"
      ],
      resources: [
        {
          channel: "TryHackMe",
          title: "TryHackMe Cybersecurity 101 — Complete Networking Module",
          url: "https://tryhackme.com/path/outline/cybersecurity101",
          type: "platform"
        },
        {
          channel: "Cisco Networking Academy",
          title: "Cisco NetAcad — Official Comprehensive Networking Curriculum",
          url: "https://www.netacad.com/",
          type: "extra"
        },
        {
          channel: "Professor Messer",
          title: "Professor Messer — CompTIA Network+ Training Course",
          url: "https://www.youtube.com/@professormesser",
          type: "youtube"
        },
        {
          channel: "David Bombal",
          title: "David Bombal — Wireshark, Nmap, TCP/IP & Network Hacking",
          url: "https://www.youtube.com/@davidbombal",
          type: "youtube"
        },
        {
          channel: "NetworkChuck",
          title: "NetworkChuck — Subnetting, OSI Model & Wireshark Explained",
          url: "https://www.youtube.com/@NetworkChuck",
          type: "youtube"
        }
      ]
    },
    {
      id: "linux-fundamentals",
      order: 3,
      title: "Linux for Hackers",
      subtitle: "Terminal CLI, Permissions, Bash & System Hardening",
      icon: "Terminal",
      tone: "cyan",
      summary: "Linux runs security infrastructure and servers worldwide. Master terminal commands, filesystem structure, users/groups, permissions, processes, systemd services, bash automation, SSH hardening, and security logs.",
      topics: [
        "Linux CLI & Shell Basics",
        "Filesystem Hierarchy Standard",
        "Users & Groups Management",
        "Permissions (chmod, chown, SUID/SGID)",
        "Process Control (ps, top, kill)",
        "System Services & systemd",
        "Bash Scripting & Automation",
        "Package Management (apt, dpkg)",
        "SSH Remote Access & Key Hardening",
        "System Logs (/var/log/syslog, auth.log)",
        "Linux Security & Hardening"
      ],
      resources: [
        {
          channel: "TryHackMe",
          title: "TryHackMe Cybersecurity 101 — Linux Fundamentals Rooms",
          url: "https://tryhackme.com/path/outline/cybersecurity101",
          type: "platform"
        },
        {
          channel: "Linux Journey",
          title: "Linux Journey — Free Interactive Linux Learning Portal",
          url: "https://linuxjourney.com/",
          type: "extra"
        },
        {
          channel: "NetworkChuck",
          title: "NetworkChuck — Complete Linux for Beginners Series",
          url: "https://www.youtube.com/@NetworkChuck",
          type: "youtube"
        },
        {
          channel: "freeCodeCamp",
          title: "freeCodeCamp — Linux Command Line Full Course",
          url: "https://www.youtube.com/@freecodecamp",
          type: "youtube"
        }
      ]
    },
    {
      id: "windows-active-directory",
      order: 4,
      title: "Windows & Active Directory",
      subtitle: "Architecture, Registry, PowerShell & AD Domains",
      icon: "Layers",
      tone: "blue",
      summary: "Master corporate Windows environments: internal subsystems, user groups, NTFS permissions, Registry hives, PowerShell scripting, Event Viewer forensics, and Active Directory domains & domain controllers.",
      topics: [
        "Windows OS Architecture & Subsystems",
        "Users, Groups & Credential Storage (SAM)",
        "NTFS File Permissions & ACLs",
        "Windows Processes & DLLs",
        "Windows Services Management",
        "Registry Structure (HKLM, HKCU)",
        "PowerShell Scripting & Automation",
        "Event Viewer Forensics & Event IDs",
        "Windows Defender & Endpoint Security",
        "Active Directory Architecture",
        "Domain & Domain Controller (DC) Concepts"
      ],
      resources: [
        {
          channel: "TryHackMe",
          title: "TryHackMe Cybersecurity 101 — Windows & Active Directory Basics",
          url: "https://tryhackme.com/path/outline/cybersecurity101",
          type: "platform"
        },
        {
          channel: "John Hammond",
          title: "John Hammond — Windows Forensics, Sysinternals & Exploitation",
          url: "https://www.youtube.com/@_JohnHammond",
          type: "youtube"
        },
        {
          channel: "The Cyber Mentor",
          title: "TCM Security — Active Directory Exploitation & Domain Pentesting",
          url: "https://www.youtube.com/@TCMSecurityAcademy",
          type: "youtube"
        }
      ]
    },
    {
      id: "programming-for-cybersecurity",
      order: 5,
      title: "Programming for Cybersecurity",
      subtitle: "Python Scripting, Web JavaScript & SQL Injection Mechanics",
      icon: "Code",
      tone: "emerald",
      summary: "Develop code to build custom security tools, automate vulnerability discovery, and inspect exploits: Python for automation & network sockets, JavaScript for client DOM & XSS analysis, and SQL for injection mechanisms.",
      topics: [
        "Python: Variables, Conditions, Loops & Functions",
        "Python: Lists, Dictionaries & File Handling",
        "Python: Exceptions, Modules, Requests & JSON APIs",
        "Python: Raw Network Sockets & Port Scanners",
        "Python: Security Task & Recon Automation",
        "JavaScript: Variables, Functions & DOM Manipulation",
        "JavaScript: HTTP Requests, Cookies & APIs",
        "JavaScript: Session Tokens & Basic Node.js",
        "SQL: Databases, Tables & Schema Design",
        "SQL: SELECT, INSERT, UPDATE, DELETE, WHERE & JOINs",
        "SQL Injection Basics & Query Poisoning"
      ],
      resources: [
        {
          channel: "freeCodeCamp Platform",
          title: "freeCodeCamp.org — Interactive Python, JavaScript & SQL Certifications",
          url: "https://www.freecodecamp.org/",
          type: "platform"
        },
        {
          channel: "freeCodeCamp",
          title: "freeCodeCamp — Python for Beginners & Ethical Hackers Course",
          url: "https://www.youtube.com/@freecodecamp",
          type: "youtube"
        },
        {
          channel: "David Bombal",
          title: "David Bombal — Python for Cyber Security & Network Engineers",
          url: "https://www.youtube.com/@davidbombal",
          type: "youtube"
        }
      ]
    },
    {
      id: "security-fundamentals",
      order: 6,
      title: "Cybersecurity Fundamentals",
      subtitle: "CIA Triad, Threat Modeling, IAM & Defense in Depth",
      icon: "Shield",
      tone: "rose",
      summary: "Understand the core doctrine of information security: CIA triad, threats, vulnerability analysis, risk management, attack surfaces, authentication/authorization, least privilege, MFA, social engineering, malware, and layered defense.",
      topics: [
        "The CIA Triad (Confidentiality, Integrity, Availability)",
        "Threats, Vulnerabilities, Risks & Exploits",
        "Attack Surface Identification & Reduction",
        "Authentication vs Authorization Mechanisms",
        "Principle of Least Privilege (PoLP)",
        "Multi-Factor Authentication (MFA) & IAM",
        "Phishing & Social Engineering Vectors",
        "Malware Taxonomies (Ransomware, Trojans, Worms)",
        "Fundamental Security Architecture Principles",
        "Defense in Depth (Layered Defense Strategies)"
      ],
      resources: [
        {
          channel: "TryHackMe",
          title: "TryHackMe Cybersecurity 101 — Security Principles & Defense in Depth",
          url: "https://tryhackme.com/path/outline/cybersecurity101",
          type: "platform"
        },
        {
          channel: "Professor Messer",
          title: "Professor Messer — CompTIA Security+ Core Lectures",
          url: "https://www.youtube.com/@professormesser",
          type: "youtube"
        },
        {
          channel: "NetworkChuck",
          title: "NetworkChuck — Cyber Security 101, Threats & Defenses",
          url: "https://www.youtube.com/@NetworkChuck",
          type: "youtube"
        }
      ]
    },
    {
      id: "cryptography",
      order: 7,
      title: "Cryptography",
      subtitle: "Symmetric, Asymmetric, Hashing & Public Key Infrastructure",
      icon: "Key",
      tone: "violet",
      summary: "Master the mathematical foundations of security: symmetric (AES) and asymmetric (RSA/ECC) encryption, cryptographic hashing (SHA-256), digital signatures, certificates, PKI, and salted password storage.",
      topics: [
        "Encryption vs Decryption vs Encoding",
        "Symmetric Encryption (AES, DES, Block Ciphers)",
        "Asymmetric Encryption (RSA, ECC, Key Pairs)",
        "Cryptographic Hashing (MD5, SHA-256, SHA-3)",
        "Digital Signatures & Non-Repudiation",
        "X.509 Digital Certificates & CAs",
        "Public Key Infrastructure (PKI) Ecosystem",
        "Password Hashing & Salting (bcrypt, Argon2)"
      ],
      resources: [
        {
          channel: "TryHackMe",
          title: "TryHackMe Cybersecurity 101 — Cryptography & Encryption Labs",
          url: "https://tryhackme.com/path/outline/cybersecurity101",
          type: "platform"
        },
        {
          channel: "Computerphile",
          title: "Computerphile — RSA, Hashes & Cryptography Deep Dives",
          url: "https://www.youtube.com/@Computerphile",
          type: "youtube"
        },
        {
          channel: "Professor Messer",
          title: "Professor Messer — Cryptographic Algorithms & PKI Modules",
          url: "https://www.youtube.com/@professormesser",
          type: "youtube"
        }
      ]
    },
    {
      id: "web-fundamentals",
      order: 8,
      title: "Web Fundamentals",
      subtitle: "HTTP Lifecycle, Cookies, Sessions & Web Architecture",
      icon: "Globe",
      tone: "sky",
      summary: "Understand how websites operate under the hood: client-server architecture, HTTP/HTTPS methods, headers, cookies, sessions, authentication tokens, APIs, HTML DOM, JavaScript runtime, and database integration.",
      topics: [
        "How Websites Work (DNS, Handshake, HTTP)",
        "Client & Server Web Communication",
        "HTTP / HTTPS Request-Response Lifecycle",
        "HTTP Methods (GET, POST, PUT, DELETE, OPTIONS)",
        "HTTP Headers (Host, User-Agent, CORS, Referer)",
        "Cookies, Storage & Security Flags",
        "Sessions, JWT Tokens & Authentication Flow",
        "APIs, JSON Data & Webhooks",
        "HTML, JavaScript & Database Interactions"
      ],
      resources: [
        {
          channel: "TryHackMe",
          title: "TryHackMe Pre-Security — How The Web Works Path",
          url: "https://tryhackme.com/path/outline/presecurity",
          type: "platform"
        },
        {
          channel: "PortSwigger",
          title: "PortSwigger Web Security Academy — Getting Started Labs",
          url: "https://portswigger.net/web-security",
          type: "practice"
        },
        {
          channel: "PortSwigger",
          title: "PortSwigger Official YouTube — Web Security Video Guides",
          url: "https://www.youtube.com/@PortSwigger",
          type: "youtube"
        },
        {
          channel: "freeCodeCamp",
          title: "freeCodeCamp — How the Web Works Full Course",
          url: "https://www.youtube.com/@freecodecamp",
          type: "youtube"
        }
      ]
    },
    {
      id: "web-security-owasp",
      order: 9,
      title: "Web Security & OWASP Top 10",
      subtitle: "SQL Injection, XSS, CSRF, SSRF & Burp Suite",
      icon: "Bug",
      tone: "rose",
      isStarred: true,
      starBadge: "Core Specialization ⭐⭐⭐⭐⭐",
      summary: "The cornerstone of application security. Master the OWASP Top 10 (2025 standard): SQL Injection, Cross-Site Scripting (XSS), CSRF, broken access control, security misconfigurations, SSRF, file uploads, and Burp Suite interception.",
      topics: [
        "OWASP Top 10 (2025 Standard)",
        "SQL Injection (Error, Blind, Union-based)",
        "Cross-Site Scripting (Stored, Reflected, DOM)",
        "Cross-Site Request Forgery (CSRF)",
        "Authentication Vulnerabilities & Bypasses",
        "Broken Access Control & IDOR",
        "Security Misconfiguration & Defaults",
        "Server-Side Request Forgery (SSRF)",
        "File Upload Vulnerabilities & Webshells",
        "API Security & Authorization Flaws",
        "Business Logic Vulnerabilities",
        "Burp Suite Mastery (Proxy, Repeater, Intruder)"
      ],
      resources: [
        {
          channel: "PortSwigger Web Security Academy",
          title: "PortSwigger Academy — The Industry-Standard Web Security Labs (Free)",
          url: "https://portswigger.net/web-security",
          type: "practice"
        },
        {
          channel: "OWASP",
          title: "OWASP Top 10 — Official Global Standard Project (2025)",
          url: "https://owasp.org/www-project-top-ten/",
          type: "official"
        },
        {
          channel: "PortSwigger",
          title: "PortSwigger YouTube — Vulnerability Breakdowns & Lab Walkthroughs",
          url: "https://www.youtube.com/@PortSwigger",
          type: "youtube"
        },
        {
          channel: "The Cyber Mentor",
          title: "TCM Security — Web Application Penetration Testing Full Course",
          url: "https://www.youtube.com/@TCMSecurityAcademy",
          type: "youtube"
        },
        {
          channel: "John Hammond",
          title: "John Hammond — Real-World Web Exploits, Bug Bounty & Burp Tutorials",
          url: "https://www.youtube.com/@_JohnHammond",
          type: "youtube"
        }
      ]
    },
    {
      id: "cybersecurity-tools",
      order: 10,
      title: "Cybersecurity Tools Arsenal",
      subtitle: "Nmap, Wireshark, Burp, Metasploit, Gobuster & Hydra",
      icon: "Wrench",
      tone: "amber",
      summary: "Master the essential command-line and GUI security tools: Linux terminal utilities, Nmap, Wireshark, Burp Suite, Metasploit, Gobuster, SQLMap, Hydra, John the Ripper, CyberChef, and tcpdump.",
      topics: [
        "Linux Terminal Security CLI Utilities",
        "Nmap (Network & Port Discovery)",
        "Wireshark (Deep Packet Inspection)",
        "Burp Suite (HTTP Proxy & Fuzzing)",
        "Metasploit Framework (Exploits & Payloads)",
        "Gobuster (Directory & DNS Brute-Forcing)",
        "SQLMap (Automated SQL Injection)",
        "Hydra (Online Password Brute-Forcing)",
        "John the Ripper (Offline Hash Cracking)",
        "CyberChef (Decoding & Deobfuscation)",
        "tcpdump (Packet Capturing in CLI)"
      ],
      resources: [
        {
          channel: "TryHackMe",
          title: "TryHackMe — Dedicated Tools Rooms (Nmap, Metasploit, Burp)",
          url: "https://tryhackme.com/",
          type: "platform"
        },
        {
          channel: "Hack The Box Academy",
          title: "HTB Academy — Hands-on Security Tools & Environment Practice",
          url: "https://academy.hackthebox.com/",
          type: "practice"
        },
        {
          channel: "David Bombal",
          title: "David Bombal — Cybersecurity Tools Masterclasses & Live Demos",
          url: "https://www.youtube.com/@davidbombal",
          type: "youtube"
        },
        {
          channel: "HackerSploit",
          title: "HackerSploit — In-depth Nmap, Metasploit & Linux Tools Guides",
          url: "https://www.youtube.com/@HackerSploit",
          type: "youtube"
        },
        {
          channel: "John Hammond",
          title: "John Hammond — Tool Deep-Dives, CyberChef & CTF Scripts",
          url: "https://www.youtube.com/@_JohnHammond",
          type: "youtube"
        }
      ]
    },
    {
      id: "ethical-hacking-pentesting",
      order: 11,
      title: "Ethical Hacking / Penetration Testing",
      subtitle: "Reconnaissance, Scanning, Exploitation & Privilege Escalation",
      icon: "Crosshair",
      tone: "rose",
      summary: "Execute offensive security assessments following industry methodology: OSINT reconnaissance, vulnerability scanning, service enumeration, exploitation, reverse shells, Linux/Windows privilege escalation, and Active Directory basics.",
      topics: [
        "Reconnaissance & OSINT",
        "Information Gathering Techniques",
        "Scanning & Service Fingerprinting",
        "Vulnerability Discovery & CVE Mapping",
        "Exploitation Basics & Weaponization",
        "Reverse & Bind Shell Mechanics",
        "Linux Privilege Escalation (SUID, Sudo)",
        "Windows Privilege Escalation Techniques",
        "Password Attacks & Hash Dumping",
        "Web Exploitation Chains",
        "Active Directory Attack Basics"
      ],
      resources: [
        {
          channel: "TryHackMe",
          title: "TryHackMe — Complete Beginner to Offensive Pentesting Career Path",
          url: "https://tryhackme.com/",
          type: "platform"
        },
        {
          channel: "HTB Academy",
          title: "Hack The Box Academy — Certified Penetration Testing Specialist Path",
          url: "https://academy.hackthebox.com/",
          type: "practice"
        },
        {
          channel: "The Cyber Mentor",
          title: "TCM Security — Practical Ethical Hacking (PEH) Training",
          url: "https://www.youtube.com/@TCMSecurityAcademy",
          type: "youtube"
        },
        {
          channel: "John Hammond",
          title: "John Hammond — Box Walkthroughs, Exploits & HackTheBox Series",
          url: "https://www.youtube.com/@_JohnHammond",
          type: "youtube"
        },
        {
          channel: "IppSec",
          title: "IppSec — Legendary HackTheBox Video Walkthrough Library",
          url: "https://www.youtube.com/@ippsec",
          type: "youtube"
        },
        {
          channel: "HackerSploit",
          title: "HackerSploit — Penetration Testing & Post-Exploitation Series",
          url: "https://www.youtube.com/@HackerSploit",
          type: "youtube"
        }
      ]
    },
    {
      id: "defensive-soc",
      order: 12,
      title: "Defensive Security / SOC",
      subtitle: "SIEM, Incident Response, Forensics & Threat Hunting",
      icon: "ShieldCheck",
      tone: "emerald",
      summary: "Protect networks and respond to live intrusions: Security Operations Center (SOC) workflows, SIEM systems (Splunk, Elastic), log analysis, threat intelligence, incident response frameworks, digital forensics, and threat hunting.",
      topics: [
        "Log Aggregation & Analysis",
        "Continuous Security Monitoring",
        "Threat Intelligence & IOCs",
        "SOC Architecture & Roles",
        "SIEM Platforms (Splunk, Wazuh)",
        "Incident Response Playbooks (NIST/SANS)",
        "Digital Forensics Basics (Disk, Memory)",
        "Malware Analysis Fundamentals",
        "Intrusion Detection Systems (IDS/IPS)",
        "Firewalls & Network Defenses",
        "Vulnerability Management Lifecycle",
        "Proactive Threat Hunting (MITRE ATT&CK)"
      ],
      resources: [
        {
          channel: "TryHackMe",
          title: "TryHackMe — Dedicated SOC Level 1 Career Path",
          url: "https://tryhackme.com/path/outline/soclevel1",
          type: "platform"
        },
        {
          channel: "John Hammond",
          title: "John Hammond — Incident Response & Malware Reverse Engineering",
          url: "https://www.youtube.com/@_JohnHammond",
          type: "youtube"
        },
        {
          channel: "13Cubed",
          title: "13Cubed — Premier Digital Forensics & Incident Response (DFIR)",
          url: "https://www.youtube.com/@13Cubed",
          type: "youtube"
        },
        {
          channel: "Simply Cyber",
          title: "Simply Cyber — Daily Cyber Threat Briefings & SOC Career Insights",
          url: "https://www.youtube.com/@SimplyCyber",
          type: "youtube"
        }
      ]
    },
    {
      id: "ctf-practical-practice",
      order: 13,
      title: "CTF & Practical Practice",
      subtitle: "Capture The Flag, Reverse Engineering, Forensics & OSINT",
      icon: "Flag",
      tone: "indigo",
      summary: "Gamify learning through Capture The Flag (CTF) challenges: Linux puzzles, web exploit labs, cryptography decryptions, forensics packet analyses, OSINT challenges, steganography, and reverse engineering fundamentals.",
      topics: [
        "Capture The Flag (Jeopardy & Attack-Defense)",
        "Linux Challenge Environments",
        "Web Exploitation Flag Challenges",
        "Cryptography & Cipher Breaking",
        "Digital Forensics & PCAP Analysis",
        "Open-Source Intelligence (OSINT)",
        "Steganography (Hidden Payloads in Media)",
        "Reverse Engineering Basics (Decompilation)"
      ],
      resources: [
        {
          channel: "picoCTF",
          title: "picoCTF by Carnegie Mellon — Premier Free Beginner CTF Platform",
          url: "https://picoctf.org/",
          type: "platform"
        },
        {
          channel: "TryHackMe",
          title: "TryHackMe — Hands-on Practice Rooms & CTF Challenges",
          url: "https://tryhackme.com/",
          type: "practice"
        },
        {
          channel: "Hack The Box",
          title: "Hack The Box — Advanced Practice Machines & Seasonal Tracks",
          url: "https://www.hackthebox.com/",
          type: "practice"
        },
        {
          channel: "John Hammond",
          title: "John Hammond — CTF Challenge Walkthroughs & Speedruns",
          url: "https://www.youtube.com/@_JohnHammond",
          type: "youtube"
        },
        {
          channel: "IppSec",
          title: "IppSec — HTB Machine Breakdowns & Methodology",
          url: "https://www.youtube.com/@ippsec",
          type: "youtube"
        },
        {
          channel: "LiveOverflow",
          title: "LiveOverflow — Security Research & Binary Exploitation Science",
          url: "https://www.youtube.com/@LiveOverflow",
          type: "youtube"
        }
      ]
    },
    {
      id: "cloud-security",
      order: 14,
      title: "Cloud Security",
      subtitle: "AWS/Azure IAM, Cloud Networking, Containers & Kubernetes",
      icon: "Cloud",
      tone: "sky",
      summary: "Secure cloud-native infrastructure: AWS & Azure security fundamentals, IAM least privilege policies, VPC networking, security groups, cloud storage hardening (S3), audit logging, container security (Docker), and Kubernetes defense.",
      topics: [
        "Cloud Computing Architecture (AWS / Azure)",
        "Identity & Access Management (IAM)",
        "Cloud Networking & VPC Architecture",
        "Security Groups & Network ACLs",
        "Storage Security & Access Controls",
        "Cloud Logging & Monitoring (CloudTrail)",
        "Containers & Docker Security",
        "Kubernetes Hardening & RBAC",
        "Cloud Threats & Misconfigurations"
      ],
      resources: [
        {
          channel: "AWS Training & Certification",
          title: "AWS Training — Official Cloud & Security Foundations Curriculum",
          url: "https://aws.amazon.com/training/",
          type: "official"
        },
        {
          channel: "Microsoft Learn",
          title: "Microsoft Learn — Security, Compliance & Identity Training",
          url: "https://learn.microsoft.com/training/",
          type: "official"
        },
        {
          channel: "NetworkChuck",
          title: "NetworkChuck — Cloud Security, Docker & Kubernetes Series",
          url: "https://www.youtube.com/@NetworkChuck",
          type: "youtube"
        },
        {
          channel: "David Bombal",
          title: "David Bombal — Cloud Security, AWS & Kubernetes Pentesting",
          url: "https://www.youtube.com/@davidbombal",
          type: "youtube"
        }
      ]
    },
    {
      id: "ai-security",
      order: 15,
      title: "AI Security – Future Specialization",
      subtitle: "LLM Security, Prompt Injection, RAG & Supply Chain",
      icon: "Brain",
      tone: "violet",
      summary: "Explore the new frontier of artificial intelligence security: LLM threat models, direct/indirect prompt injection, jailbreaking, RAG data poisoning, autonomous agent security, model stealing, and AI supply-chain integrity.",
      topics: [
        "LLM Security & OWASP Top 10 for LLMs",
        "Direct & Indirect Prompt Injection",
        "RAG Security & Pipeline Poisoning",
        "AI Threat Modeling & Attack Surfaces",
        "Agentic AI Tool-Calling Security",
        "Model Security & Weights Protection",
        "AI Supply-Chain Security & Poisoned Models"
      ],
      resources: [
        {
          channel: "TryHackMe",
          title: "TryHackMe — Emerging AI Security & LLM Hacking Rooms",
          url: "https://tryhackme.com/",
          type: "platform"
        },
        {
          channel: "IBM Technology",
          title: "IBM Technology — AI Security, LLM Risks & Governance Explained",
          url: "https://www.youtube.com/@IBMTechnology",
          type: "youtube"
        },
        {
          channel: "John Hammond",
          title: "John Hammond — Breaking AI Models, Prompt Injection & Red Teaming",
          url: "https://www.youtube.com/@_JohnHammond",
          type: "youtube"
        }
      ]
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
