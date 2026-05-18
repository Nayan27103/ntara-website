import {
  Brain,
  Globe,
  Smartphone,
  Cloud,
  Palette,
  Cog,
  Layers,
  Shield,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

export const COMPANY = {
  name: "NTara Technology",
  tagline: "Innovate. Build. Transform.",
  email: "hello@ntaratech.com",
  phone: "+91 9165814637",
  address: "Silicon Valley Innovation Hub, CA 94025",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/pricing", label: "Pricing" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const SERVICES: Service[] = [
  { id: "ai", title: "AI Development", description: "Custom LLM solutions, RAG pipelines, and intelligent automation powered by cutting-edge AI.", icon: Brain },
  { id: "web", title: "Web Development", description: "Scalable, performant web applications with modern frameworks and best practices.", icon: Globe },
  { id: "mobile", title: "Mobile App Development", description: "Native and cross-platform mobile experiences that users love.", icon: Smartphone },
  { id: "cloud", title: "Cloud Solutions", description: "AWS, Azure, and GCP architecture designed for scale and reliability.", icon: Cloud },
  { id: "uiux", title: "UI/UX Design", description: "Human-centered design that converts visitors into loyal customers.", icon: Palette },
  { id: "automation", title: "Automation", description: "Streamline operations with intelligent workflows and integrations.", icon: Cog },
  { id: "saas", title: "SaaS Development", description: "End-to-end SaaS platforms from MVP to enterprise scale.", icon: Layers },
  { id: "security", title: "Cybersecurity", description: "Penetration testing, compliance, and security-first architecture.", icon: Shield },
  { id: "analytics", title: "Data Analytics", description: "Transform raw data into actionable business intelligence.", icon: BarChart3 },
];

export const TECHNOLOGIES = [
  "React", "Node.js", "Python", "Django", "Flask", "AWS",
  "Docker", "MongoDB", "MySQL", "TensorFlow", "LangChain", "OpenAI", "Gemini API",
];

export const PORTFOLIO = [
  { id: "1", title: "NeuralFlow AI", category: "AI", description: "Enterprise AI platform with real-time inference", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80" },
  { id: "2", title: "CloudVault Pro", category: "Cloud", description: "Secure multi-tenant cloud infrastructure", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80" },
  { id: "3", title: "FinEdge Mobile", category: "Mobile", description: "Next-gen fintech mobile banking app", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80" },
  { id: "4", title: "DataPulse Analytics", category: "Analytics", description: "Real-time business intelligence dashboard", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" },
  { id: "5", title: "SecureShield", category: "Security", description: "Zero-trust cybersecurity platform", image: "/images/portfolio/cybersecurity.png" },
  { id: "6", title: "AutoScale SaaS", category: "SaaS", description: "Multi-tenant SaaS automation platform", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" },
];

export const WHY_CHOOSE_US = [
  { title: "99.9% Uptime", value: "99.9%", label: "Infrastructure reliability" },
  { title: "500+ Projects", value: "500+", label: "Successfully delivered" },
  { title: "98% Satisfaction", value: "98%", label: "Client satisfaction rate" },
  { title: "24/7 Support", value: "24/7", label: "Dedicated support team" },
];

export const TESTIMONIALS = [
  { name: "Sarah Chen", role: "CTO, TechVentures", content: "NTara Technology transformed our entire digital infrastructure. Their AI solutions increased our efficiency by 340%.", avatar: "/images/testimonials/sarah.png" },
  { name: "Marcus Johnson", role: "CEO, DataFlow Inc", content: "The most professional team we've worked with. They delivered our SaaS platform ahead of schedule with exceptional quality.", avatar: "/images/testimonials/marcus.png" },
  { name: "Elena Rodriguez", role: "VP Engineering, CloudNine", content: "Outstanding cybersecurity implementation. NTara's expertise gave us enterprise-grade protection from day one.", avatar: "/images/testimonials/elena.png" },
  { name: "David Kim", role: "Founder, AI Labs", content: "Their LangChain and OpenAI integration expertise is unmatched. They built our AI product in record time.", avatar: "/images/testimonials/david.png" },
];

export const PROCESS_STEPS = [
  { step: "01", title: "Discovery", description: "Deep dive into your vision, goals, and technical requirements." },
  { step: "02", title: "Planning", description: "Architecture design, roadmap creation, and resource allocation." },
  { step: "03", title: "Development", description: "Agile sprints with continuous integration and transparent progress." },
  { step: "04", title: "Testing", description: "Rigorous QA, security audits, and performance optimization." },
  { step: "05", title: "Deployment", description: "Seamless launch with zero-downtime deployment strategies." },
  { step: "06", title: "Support", description: "Ongoing maintenance, updates, and 24/7 technical support." },
];

export const TEAM = [
  { name: "Alex Rivera", role: "CEO & Founder", image: "/images/team/alex.png" },
  { name: "Maya Patel", role: "CTO", image: "/images/team/maya.png" },
  { name: "James Wilson", role: "Lead AI Engineer", image: "/images/team/james.png" },
  { name: "Sophie Laurent", role: "Head of Design", image: "/images/team/sophie.png" },
];

export const PRICING_PLANS = [
  { name: "Starter", monthly: 999, yearly: 9990, features: ["Up to 3 projects", "Basic AI integration", "Email support", "5 team members", "Monthly reports"], highlighted: false },
  { name: "Professional", monthly: 2499, yearly: 24990, features: ["Unlimited projects", "Advanced AI & ML", "Priority 24/7 support", "20 team members", "Custom integrations", "Weekly strategy calls"], highlighted: true },
  { name: "Enterprise", monthly: 4999, yearly: 49990, features: ["Everything in Pro", "Dedicated account manager", "On-premise deployment", "Unlimited team members", "SLA guarantee", "Custom development"], highlighted: false },
];

export const BLOG_POSTS = [
  { id: "1", title: "The Future of AI in Enterprise Software", excerpt: "How large language models are reshaping business applications.", category: "AI", date: "May 15, 2026", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80" },
  { id: "2", title: "Building Scalable Cloud Architecture", excerpt: "Best practices for multi-region cloud deployments.", category: "Cloud", date: "May 10, 2026", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80" },
  { id: "3", title: "Cybersecurity Trends 2026", excerpt: "Zero-trust architecture and AI-powered threat detection.", category: "Security", date: "May 5, 2026", image: "/images/portfolio/cybersecurity.png" },
];

export const TIMELINE = [
  { year: "2018", title: "Founded", description: "NTara Technology was born with a vision to democratize AI." },
  { year: "2020", title: "Series A", description: "Raised $12M to expand our AI research division." },
  { year: "2022", title: "Global Expansion", description: "Opened offices in London, Singapore, and Dubai." },
  { year: "2024", title: "AI Pioneer", description: "Launched proprietary LLM integration platform." },
  { year: "2026", title: "Industry Leader", description: "500+ enterprise clients and counting." },
];

export const CAREERS = [
  { title: "Senior AI Engineer", department: "Engineering", location: "Remote", type: "Full-time" },
  { title: "Full Stack Developer", department: "Engineering", location: "San Francisco", type: "Full-time" },
  { title: "UI/UX Designer", department: "Design", location: "Remote", type: "Full-time" },
  { title: "DevOps Engineer", department: "Infrastructure", location: "New York", type: "Full-time" },
  { title: "Product Manager", department: "Product", location: "Remote", type: "Full-time" },
];
