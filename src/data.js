export const me = {
  "name": "Zayd Ansari",
  "email": "ahmedansarizayd@gmail.com",
  "links": {
    "GitHub": "https://github.com/AnsariZayd",
    "LinkedIn": "https://www.linkedin.com/in/ansari-zayd-ahmed",
    "LeetCode": "https://leetcode.com/u/Ansari_Zayd/",
    "HackerRank": "https://www.hackerrank.com/profile/ahmedansarizayd",
    "Kaggle": "https://www.kaggle.com/ansarizaydahmed"
  }
}

export const projects = [
  {
    "title": "AI Software Architect",
    "category": "AI & Data",
    "summary": "Five AI agents turn a product brief into a system design, database schema and API proposal.",
    "tools": [
      "Python",
      "FastAPI",
      "AutoGen",
      "React"
    ],
    "gh": "https://github.com/AnsariZayd/AI-Architect",
    "live": "https://ai-architect-gamma.vercel.app",
    "art": "agents",
    "work": "Personal project",
    "task": "How do you catch an incomplete design before an engineer starts building it?",
    "answer": "I split the work between five agents. A critic reviews the draft and sends specific parts back for revision. The app shows the changes and distinguishes multi-agent output from a single model or a local fallback.",
    "result": "18 backend tests passed in a local run covering fallback, refinement and file handling. A successful fallback does not verify a live model call.",
    "example": "Room booking example",
    "steps": [
      [
        "Brief",
        "Students reserve rooms by the hour. Staff can block a room for maintenance."
      ],
      [
        "Design",
        "Model rooms, reservations and maintenance blocks. Check for overlaps before accepting a request."
      ],
      [
        "Review",
        "What if two students reserve the same slot at the same time? Require an atomic availability check and return a conflict for the second request."
      ]
    ],
    "extra": [
      [
        "Workflow PDF",
        "/architect-workflow.pdf"
      ],
      [
        "Backend tests",
        "https://github.com/AnsariZayd/AI-Architect/blob/master/backend/tests/test_generate_extras.py"
      ]
    ]
  },
  {
    "title": "Power BI Assistant",
    "category": "AI & Data",
    "summary": "A local language model turns business questions into validated Power BI tool calls.",
    "tools": [
      "MCP",
      "LoRA",
      "QLoRA",
      "Ollama",
      "Power BI"
    ],
    "art": "model",
    "work": "iLink Digital",
    "task": "How can an analyst create a measure in plain English without guessing the names of tables or columns?",
    "answer": "I fine-tuned 3B–4B language models and served 4-bit GGUF models locally. The assistant uses Model Context Protocol (MCP) to inspect a semantic model, validate tool arguments and handle failed operations.",
    "result": "I tested success, failure and retry paths. Fully local inference incurs ₹0 in third-party API fees per request. Compute and operating costs still apply.",
    "example": "Illustrative sales measure",
    "steps": [
      [
        "Request",
        "“Create a measure for total sales.”"
      ],
      [
        "Inspect",
        "Check that the Sales table exists and Amount is a numeric column. If a required field is missing, ask for clarification."
      ],
      [
        "Measure",
        "Total Sales = SUM(Sales[Amount])"
      ]
    ]
  },
  {
    "title": "Fabric Analytics Pipeline",
    "category": "AI & Data",
    "summary": "Microsoft Fabric pipelines processed 1M+ records for models behind 15+ Power BI dashboards.",
    "tools": [
      "Microsoft Fabric",
      "Data modeling",
      "Power BI"
    ],
    "art": "pipeline",
    "work": "iLink Digital",
    "task": "How do you keep last quarter’s reports accurate when the source data changes today?",
    "answer": "I built ingestion and transformation pipelines across the Bronze, Silver and Gold layers. I added validation and traceability checks, then modeled changes over time using slowly changing dimensions (Type 2).",
    "result": "The pipelines processed over one million records across multiple sources. The dimensional models supported more than fifteen Power BI dashboards.",
    "example": "Illustrative customer change",
    "steps": [
      [
        "Bronze",
        "Store the incoming customer record with its source and arrival time."
      ],
      [
        "Silver",
        "Validate the customer ID and new region. Close the previous record and start a new version with its own effective date."
      ],
      [
        "Gold",
        "Join sales to the version active on the date of each sale. Past orders stay in their original reporting region."
      ]
    ]
  },
  {
    "title": "Enterprise document retrieval",
    "category": "AI & Data",
    "summary": "A four-stage retrieval workflow extracts the question, finds relevant passages, provides context and returns an answer with source references.",
    "tools": [
      "Copilot Studio",
      "Azure SQL",
      "Power Automate",
      "RAG"
    ],
    "work": "iLink Digital"
  },
  {
    "title": "MediBook",
    "category": "Full-Stack",
    "summary": "Appointment scheduling with slot locking, calendar sync and WhatsApp reminders. The clinician portal requires sign-in.",
    "tools": [
      "React",
      "JWT",
      "Google Calendar API",
      "APScheduler",
      "Async"
    ],
    "live": "https://doctor-appointment-automation.vercel.app/doctor/login"
  },
  {
    "title": "Publisher–Subscriber Notification System",
    "category": "Full-Stack",
    "summary": "A Flask API that deduplicates subscribers, lists topics and previews recipients before a notification.",
    "tools": [
      "Python",
      "Flask",
      "Pub/Sub"
    ],
    "gh": "https://github.com/AnsariZayd/Publisher-Subscriber_notification_System"
  },
  {
    "title": "Netflix Movie Recommender",
    "category": "ML & Vision",
    "summary": "A Streamlit app that compares movie descriptions and genres with cosine similarity to recommend five related titles.",
    "tools": [
      "Python",
      "Cosine similarity"
    ],
    "gh": "https://github.com/AnsariZayd/Netflix-Movie-Recommendation-Sysytem-with-simple-GUI"
  },
  {
    "title": "Renewable Energy Trading",
    "category": "Full-Stack",
    "summary": "Renewable energy trading platform built on blockchain.",
    "tools": [
      "Blockchain",
      "JavaScript"
    ],
    "gh": "https://github.com/AnsariZayd/RenewableEnergyTrading"
  },
  {
    "title": "Fabric Data Factory Pipeline",
    "category": "AI & Data",
    "summary": "Practice pipeline built with Microsoft Fabric and Data Factory for dataset ingestion.",
    "tools": [
      "Microsoft Fabric",
      "Data Factory"
    ],
    "gh": "https://github.com/AnsariZayd/Fabric_Practice_dataset-pipeline-Data_Factory-"
  },
  {
    "title": "Synthetic chest X-ray generation",
    "category": "ML & Vision",
    "tools": [
      "PyTorch",
      "LoRA",
      "Streamlit",
      "Flask"
    ],
    "summary": "An academic Stable Diffusion experiment with adjustable seeds, sampling steps and batch sizes. The images have no clinical validation."
  },
  {
    "title": "Expense Splitter",
    "category": "Full-Stack",
    "summary": "Simple expense-splitting web application for personal use.",
    "tools": [
      "JavaScript",
      "Web"
    ],
    "gh": "https://github.com/AnsariZayd/Expense-Splitter"
  },
  {
    "title": "House Price Prediction",
    "category": "ML & Vision",
    "summary": "ML model on the California housing dataset, with a mobile app as the front end.",
    "tools": [
      "Machine Learning",
      "Jupyter"
    ],
    "gh": "https://github.com/AnsariZayd/HousePricePrediction"
  },
  {
    "title": "Fashion Image Classification",
    "category": "ML & Vision",
    "summary": "Image classification on the Fashion-MNIST dataset using Keras (TensorFlow).",
    "tools": [
      "Keras",
      "TensorFlow"
    ],
    "gh": "https://github.com/AnsariZayd/ImageClassification"
  },
  {
    "title": "Microgrid Simulation",
    "category": "Systems & Embedded",
    "summary": "An Arduino simulation explores switching between solar, biogas and grid power as source availability changes.",
    "tools": [
      "Arduino",
      "C++"
    ],
    "gh": "https://github.com/AnsariZayd/SimulationOfMicroGrid"
  },
  {
    "title": "Personalized Wireshark GUI",
    "category": "Systems & Embedded",
    "summary": "Simplified Wireshark-style packet analysis GUI for teaching purposes, built with Tkinter.",
    "tools": [
      "Python",
      "Tkinter",
      "Networking"
    ],
    "gh": "https://github.com/AnsariZayd/Personalized_Wireshark_GUI"
  },
  {
    "title": "Heart Rate Monitoring System",
    "category": "Systems & Embedded",
    "summary": "Heart rate monitoring using a pulse sensor and Arduino Uno.",
    "tools": [
      "Arduino",
      "C++",
      "Sensors"
    ],
    "gh": "https://github.com/AnsariZayd/HeartRateMonitoring"
  },
  {
    "title": "Movie Ticket Management System",
    "category": "Systems & Embedded",
    "summary": "Ticket booking desktop application built with Java Swing and MySQL.",
    "tools": [
      "Java",
      "Swing",
      "MySQL"
    ],
    "gh": "https://github.com/AnsariZayd/MovieTicketManagementSystem"
  }
]

export const roles = [
  [
    "Software Engineer",
    "Dec 2026 – Present",
    "I build a Power BI assistant that can inspect tables, create DAX measures and define relationships. I fine-tuned 3B–4B models with LoRA and QLoRA and deployed them locally with Ollama."
  ],
  [
    "Software Engineer Trainee",
    "Oct 2025 – Dec 2026",
    "I connected FastAPI services to Azure SQL, embeddings and semantic search. The retrieval workflow returns source references with its answers. I also built an Azure AI test suite for visual and behavioral checks."
  ],
  [
    "Intern",
    "Feb – Sep 2025",
    "I built Microsoft Fabric pipelines that processed 1M+ records and dimensional models that supported 15+ Power BI dashboards. I used SCD Type 2 to preserve history."
  ],
  [
    "Machine Learning and Data Science Intern",
    "Jun – Jul 2023",
    "I trained a Random Forest classifier to recognize handwritten digits. It achieved 91.05% accuracy on unseen samples.",
    "YBI Foundation"
  ],
  [
    "Machine Learning Intern",
    "Oct – Nov 2022",
    "I contributed to a thesis on natural language processing and helped raise funds for the foundation.",
    "Suvidha Foundation"
  ]
]

export const research = [
  [
    "Patent · South Africa · 2025",
    "A Simulation of Microgrid System Using Microcontroller",
    "Co-inventor · 2024/09335 · CIPC journal, page 214",
    "https://iponline.cipc.co.za/Publications/PublishedJournals/E_Journal_July%202025%20Part%202.pdf#page=214"
  ],
  [
    "IJRES · 2025",
    "Artificial intelligence driven robotic control system for personalized elderly care and foot massage",
    "Co-author · Vol. 14, No. 1, pp. 35–47",
    "https://ijres.iaescore.com/index.php/IJRES/article/view/21302"
  ],
  [
    "Elsevier · 2024",
    "Renewable Energy Trading Platform using Blockchain",
    "Co-author · Procedia Computer Science, Vol. 233, pp. 243–253",
    "https://doi.org/10.1016/j.procs.2024.03.214"
  ],
  [
    "IJSREM · 2022",
    "Simulation of Microgrid (Interconnection of Renewable Energy Sources)",
    "Co-author · Vol. 6, Issue 12 · Publication certificate",
    "https://drive.google.com/file/d/1c9r0gRtOu-OaKjICB3Icl_9nJA3qKBG8/view?usp=sharing"
  ]
]

export const credentials = [
  {
    "t": "Databricks Certified Generative AI Engineer Associate",
    "by": "Databricks",
    "d": "Oct 2025",
    "c": "AI & ML",
    "url": "https://credentials.databricks.com/955870f5-a3bc-4767-b912-2e45e2e7b4ff"
  },
  {
    "t": "Microsoft Certified: Fabric Analytics Engineer Associate",
    "by": "Microsoft",
    "d": "Jun 2025",
    "c": "Microsoft",
    "url": "https://learn.microsoft.com/en-us/users/zaydansari-7528/credentials/e58359b6ce8295d9"
  },
  {
    "t": "Microsoft Certified: Fabric Data Engineer Associate",
    "by": "Microsoft",
    "d": "Aug 2026",
    "c": "Microsoft"
  },
  {
    "t": "Microsoft Certified: Power BI Data Analyst Associate",
    "by": "Microsoft",
    "d": "Oct 2025",
    "c": "Microsoft",
    "url": "https://learn.microsoft.com/en-us/users/zaydansari-7528/credentials/6f2e8b6eaf43d222"
  },
  {
    "t": "GitHub Copilot",
    "by": "GitHub",
    "d": "May 2026",
    "c": "GitHub"
  },
  {
    "t": "IBM Data Science Specialization",
    "by": "IBM",
    "d": "Aug 2024",
    "c": "AI & ML"
  },
  {
    "t": "Deep Learning Specialization",
    "by": "DeepLearning.AI",
    "d": "Jun 2025",
    "c": "AI & ML"
  },
  {
    "t": "Generative AI with LangChain and Hugging Face",
    "by": "Udemy",
    "d": "Apr 2026",
    "c": "AI & ML"
  },
  {
    "t": "Docker for Beginners with Hands-on Labs",
    "by": "KodeKloud",
    "d": "Dec 2024",
    "c": "Cloud & DevOps"
  },
  {
    "t": "AWS Cloud Practitioner Essentials",
    "by": "AWS via Coursera",
    "d": "Nov 2024",
    "c": "Cloud & DevOps"
  },
  {
    "t": "Fundamentals of Deep Learning",
    "by": "NVIDIA",
    "d": "Oct 2023",
    "c": "AI & ML"
  }
]

export const badges = [
  ["Software Engineer","38bdeb08531a"],
  ["SQL (Advanced)","3c6b5cd7845f"],
  ["REST API (Intermediate)","d6b96263201e"],
  ["JavaScript (Intermediate)","ee9f6128ce47"],
  ["Problem Solving (Intermediate)","d2c1431a7f9d"],
  ["React (Basic)","3a9738fab4bb"]
]

export const skills = {
  "Generative AI": [
    "LLMs",
    "Claude",
    "RAG",
    "Embeddings",
    "Prompt Engineering",
    "AI Agents",
    "Multi-Agent Systems",
    "Tool Calling",
    "MCP",
    "Stateful Agent Orchestration",
    "LLM Evaluation"
  ],
  "ML & LLM Engineering": [
    "LoRA",
    "QLoRA",
    "PEFT",
    "Hugging Face",
    "GGUF",
    "Ollama",
    "AutoGen",
    "4-bit Quantization",
    "Structured Output",
    "Model Serving",
    "Deep Learning",
    "Machine Learning",
    "PyTorch",
    "TensorFlow / Keras"
  ],
  "Microsoft & Cloud": [
    "Copilot Studio",
    "Power Automate",
    "Power BI",
    "Microsoft Fabric",
    "Azure",
    "Azure AI Services",
    "Azure SQL",
    "Enterprise API Integration",
    "Docker"
  ],
  "Data Engineering": [
    "PySpark",
    "Databricks",
    "ETL/ELT Pipelines",
    "Medallion Architecture",
    "SCD Type 2",
    "Data Modeling",
    "Dimensional Modeling",
    "Data Validation & Traceability",
    "Embedding Pipelines"
  ],
  "Software Engineering": [
    "FastAPI",
    "API Development",
    "Async API Design",
    "Debugging & Troubleshooting",
    "Integration & Functional Testing",
    "Modular Architecture",
    "Software Design Principles",
    "Technical Documentation"
  ],
  "Languages & Tools": [
    "Python",
    "SQL",
    "Java",
    "C++",
    "JavaScript",
    "React",
    "Flask",
    "Streamlit",
    "MySQL",
    "Git / GitHub"
  ]
}
