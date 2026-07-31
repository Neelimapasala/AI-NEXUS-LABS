export const pricingPlans = [
  {
    name: "Basic",
    price: "₹4,999",
    period: "one project",
    description: "For students who need a solid, original project fast.",
    features: [
      "1 ML/DL project",
      "Dataset & architecture guidance",
      "Source code with comments",
      "Basic documentation",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Standard",
    price: "₹9,999",
    period: "one project",
    description: "The most popular choice for final-year submissions.",
    features: [
      "Everything in Basic",
      "Full documentation + PPT",
      "Deployment on cloud",
      "GitHub repository",
      "1-on-1 mentorship calls",
      "Viva preparation session",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "₹17,999",
    period: "one project",
    description: "For teams that want research-grade depth and polish.",
    features: [
      "Everything in Standard",
      "Research paper implementation",
      "Publication support",
      "Advanced architecture design",
      "Resume + interview prep",
      "Priority support",
    ],
    highlighted: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "for businesses",
    description: "Custom AI development and consulting for companies.",
    features: [
      "Dedicated engineering team",
      "Production-grade MLOps",
      "SLA-backed support",
      "Ongoing model monitoring",
      "Security & compliance review",
    ],
    highlighted: false,
  },
];

export const whyChooseUs = [
  { title: "Industry-Level Projects", description: "Built to the standard of real deployed products, not classroom demos." },
  { title: "Original Development", description: "Every line is written for your problem. No resale, no recycling." },
  { title: "No Copy-Paste", description: "We don't clone GitHub repos and rebrand them. Ever." },
  { title: "Mentorship", description: "Direct access to engineers who explain the why, not just the how." },
  { title: "Complete Documentation", description: "Reports, diagrams, and technical write-ups ready for submission." },
  { title: "Deployment Support", description: "Your project runs live, not just on a local machine." },
  { title: "GitHub Repository", description: "Clean commit history and a portfolio-ready repository." },
  { title: "Resume Guidance", description: "We help you describe the work the way recruiters read it." },
  { title: "Interview Preparation", description: "Mock technical rounds built around your own project." },
  { title: "Research Assistance", description: "Support structuring your work for academic rigor." },
  { title: "Publication Support", description: "Guidance toward conference and journal submission." },
];

export const testimonials = [
  {
    name: "Ananya Reddy",
    role: "B.Tech CSE, Final Year",
    rating: 5,
    quote:
      "The RAG chatbot project we built together was the strongest thing in my entire portfolio. My interviewers spent half the call asking about it.",
  },
  {
    name: "Karthik Suresh",
    role: "M.Tech AI & Data Science",
    rating: 5,
    quote:
      "Every architecture decision was explained to me, not just handed over. I could actually defend my viva without memorizing a script.",
  },
  {
    name: "Priya Nair",
    role: "MCA Student",
    rating: 5,
    quote:
      "Documentation and deployment were both handled properly. My project ran live during the review instead of being a set of screenshots.",
  },
  {
    name: "Dr. Rajesh Iyer",
    role: "Professor, Dept. of CSE",
    rating: 5,
    quote:
      "Consistently one of the few teams whose student submissions show original thinking instead of templated code.",
  },
  {
    name: "Meera Krishnan",
    role: "Startup Founder",
    rating: 5,
    quote:
      "We hired them for a production RAG system after seeing their student work. The engineering discipline carried over completely.",
  },
  {
    name: "Vishal Kumar",
    role: "B.Tech ECE, Final Year",
    rating: 4,
    quote:
      "Great mentorship on the IoT + AI project. They pushed me to actually understand the sensor pipeline instead of just wiring it up.",
  },
];

export const faqs = [
  {
    question: "Do you provide fully original projects?",
    answer:
      "Yes. Every project is engineered around your specific requirement, dataset, and constraints. We do not resell or rebrand existing repositories.",
  },
  {
    question: "Can I choose my own project topic?",
    answer:
      "Absolutely. You can bring your own idea, or we can help you finalize a topic aligned with current industry and research trends during the free consultation.",
  },
  {
    question: "Will I understand the project well enough for my viva?",
    answer:
      "Yes. Mentorship sessions walk through every architecture decision, and we run a dedicated viva preparation session before your review.",
  },
  {
    question: "Do you help with deployment?",
    answer:
      "Yes. Standard and Premium plans include cloud deployment so your project runs live, not just on a local machine during the demo.",
  },
  {
    question: "What documentation do I receive?",
    answer:
      "You receive a full project report, architecture diagrams, source code with comments, and a presentation deck formatted for panel review.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most academic projects take 2-4 weeks depending on scope and complexity. Enterprise engagements are scoped individually.",
  },
  {
    question: "Do you work with businesses, not just students?",
    answer:
      "Yes. Our Enterprise tier covers custom AI development, MLOps, and consulting for startups and businesses.",
  },
  {
    question: "How do I get started?",
    answer:
      "Book a free consultation through the contact form or WhatsApp, and we'll scope your project within 24 hours.",
  },
];

export const blogPosts = [
  {
    title: "Choosing a Final Year AI Project That Actually Impresses Recruiters",
    excerpt: "Most student projects look identical to a hiring manager. Here's how to pick a problem that signals real engineering judgment.",
    category: "Career",
    date: "2026-06-12",
    readTime: "6 min read",
  },
  {
    title: "RAG Systems Explained: Why Retrieval Beats Fine-Tuning for Most Use Cases",
    excerpt: "A practical breakdown of when retrieval-augmented generation is the right architecture, and when it isn't.",
    category: "Generative AI",
    date: "2026-05-28",
    readTime: "8 min read",
  },
  {
    title: "From Notebook to Production: A Deployment Checklist for ML Projects",
    excerpt: "Turning a Jupyter notebook into a live, demoable application is where most academic projects fall short.",
    category: "MLOps",
    date: "2026-05-09",
    readTime: "7 min read",
  },
  {
    title: "Vector Databases Compared: ChromaDB vs Pinecone vs FAISS",
    excerpt: "Which vector store fits your project's scale, budget, and hosting constraints.",
    category: "Generative AI",
    date: "2026-04-21",
    readTime: "5 min read",
  },
  {
    title: "How to Defend Your Architecture Decisions in a Viva",
    excerpt: "Panel reviewers probe for understanding, not memorization. Here's how to prepare properly.",
    category: "Academics",
    date: "2026-04-02",
    readTime: "5 min read",
  },
  {
    title: "Computer Vision on the Edge: Deploying Models to Low-Power Devices",
    excerpt: "Practical constraints and quantization techniques for real-time inference on IoT hardware.",
    category: "Computer Vision",
    date: "2026-03-18",
    readTime: "9 min read",
  },
];

export const stats = [
  { value: 500, suffix: "+", label: "Students Guided" },
  { value: 100, suffix: "+", label: "AI Projects Delivered" },
  { value: 95, suffix: "%", label: "Client Satisfaction" },
  { value: 20, suffix: "+", label: "AI Technologies" },
];
