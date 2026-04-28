export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "stats", label: "Stats" },
  { id: "clients", label: "Clients" },
  { id: "edge", label: "Accredian Edge" },
  { id: "cat", label: "CAT" },
  { id: "how-it-works", label: "How It Works" },
  { id: "faqs", label: "FAQs" },
  { id: "testimonials", label: "Testimonials" },
] as const;


import { Lightbulb, Zap, Users, Database, Settings, Globe, TrendingUp } from "lucide-react";

export const ICON_MAP = {
  Lightbulb,
  Zap,
  Users,
  Database,
  Settings,
  Globe,
  TrendingUp,
} as const;

export const TRACK_RECORDS = [
  {
    value: "10K+",
    detail: "Professionals trained for exceptional career success",
  },
  {
    value: "200+",
    detail: "Sessions delivered with unmatched learning excellence",
  },
  {
    value: "5K+",
    detail: "Active learners engaged in dynamic courses",
  },
] as const;

export const PARTNER_LOGOS = [
  { name: "Reliance", src: "/reliance.png" },
  { name: "HCL", src: "/hcl.png" },
  { name: "IBM", src: "/ibm.png" },
  { name: "L&T", src: undefined },
  { name: "ADP", src: "/adp.svg" },
  { name: "Bayer", src: "/bayer.svg" },
] as const;

export const EDGE_POINTS = [
  {
    title: "Tailored Solutions",
    detail: "Programs customized to your organization's goals and challenges.",
  },
  {
    title: "Expert Guidance",
    detail: "Learn from industry leaders with real-world success.",
  },
  {
    title: "Innovative Framework",
    detail: "Proprietary methods for impactful, application-driven results.",
  },
  {
    title: "Advanced Technology",
    detail: "State-of-the-art LMS for seamless learning experiences.",
  },
  {
    title: "Diverse Offerings",
    detail: "Courses across industries, skill levels, and emerging fields.",
  },
  {
    title: "Proven Impact",
    detail: "Trusted by leading organizations for measurable ROI.",
  },
  {
    title: "Flexible Delivery",
    detail: "Online and offline options tailored to your needs.",
  },
] as const;

export const DOMAINS = [
  { name: "Product & Innovation Hub", icon: "Lightbulb" },
  { name: "Gen-AI Mastery", icon: "Zap" },
  { name: "Leadership Elevation", icon: "Users" },
  { name: "Tech & Data Insights", icon: "Database" },
  { name: "Operations Excellence", icon: "Settings" },
  { name: "Digital Enterprise", icon: "Globe" },
  { name: "Fintech Innovation Lab", icon: "TrendingUp" },
] as const;

export const SEGMENTS = [
  {
    title: "Program Specific",
    detail: "Certificate, Executive, Post Graduate Certificate",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Industry Specific",
    detail: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    image:
      "https://images.unsplash.com/photo-1626379953822-baec19c3accd?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Topic Specific",
    detail: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Level Specific",
    detail: "Senior Leadership, Mid-Career Professionals, Freshers",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80",
  },
] as const;

export const AUDIENCE = [
  {
    title: "Tech Professionals",
    detail: "Enhance expertise, embrace tech, drive innovation.",
  },
  {
    title: "Non-Tech Professionals",
    detail: "Adapt digitally, collaborate in tech environments.",
  },
  {
    title: "Emerging Professionals",
    detail: "Develop powerful skills for rapid career growth.",
  },
  {
    title: "Senior Professionals",
    detail: "Strengthen leadership, enhance strategic decisions.",
  },
] as const;

export const CAT_STEPS = [
  {
    title: "Concept",
    detail: "Foundational knowledge for deep subject understanding.",
  },
  {
    title: "Application",
    detail: "Practical implementation through real-world scenarios.",
  },
  {
    title: "Tools",
    detail: "Resources and techniques for effective skill mastery.",
  },
] as const;

export const DELIVERY_STEPS = [
  {
    title: "Skill Gap Analysis",
    detail: "Assess team skill gaps and developmental needs.",
  },
  {
    title: "Customized Training Plan",
    detail: "Create a tailored roadmap addressing organizational goals.",
  },
  {
    title: "Flexible Program Delivery",
    detail: "Deliver adaptable programs aligned with industry and organizational needs.",
  },
] as const;

export const FAQ_CATEGORIES = [
  {
    name: "General",
    questions: [
      {
        q: "What are the benefits of Accredian's enterprise training?",
        a: "Our training drives measurable ROI through tailored programs, expert guidance, and proven frameworks that enhance team performance.",
      },
      {
        q: "Can I customize training programs for my organization?",
        a: "Yes, all programs are fully customizable based on your team's skills, industry, and career goals.",
      },
      {
        q: "What is the duration of training programs?",
        a: "Durations vary from short-term certifications (2-4 weeks) to comprehensive courses (3-6 months), tailored to your needs.",
      },
    ],
  },
  {
    name: "Delivery",
    questions: [
      {
        q: "What delivery formats are available?",
        a: "We offer online, offline, hybrid, and on-demand formats to suit your team's convenience.",
      },
      {
        q: "Is corporate mentoring included?",
        a: "Yes, all enterprise programs include dedicated mentoring, guidance, and 1-on-1 support.",
      },
      {
        q: "How do you measure training effectiveness?",
        a: "We use comprehensive assessments, real-world projects, and continuous feedback to track and improve learning outcomes.",
      },
    ],
  },
  {
    name: "Support",
    questions: [
      {
        q: "What kind of support do you provide post-training?",
        a: "We offer placement assistance, career guidance, and lifetime alumni support to ensure long-term success.",
      },
      {
        q: "Can employees upskill in emerging technologies?",
        a: "Absolutely, we offer cutting-edge courses in AI, data science, cloud, cybersecurity, and other in-demand fields.",
      },
      {
        q: "How do I get started with Accredian?",
        a: "Simply reach out to our enterprise team, and we'll assess your needs and create a tailored learning roadmap.",
      },
    ],
  },
] as const;

export const TESTIMONIALS = [
  {
    company: "TechCorp",
    quote: "Accredian's programs transformed our team's capabilities. We saw a 40% increase in productivity within 3 months.",
  },
  {
    company: "InnovateLabs",
    quote: "Exceptional training quality and personalized support. Our employees are more engaged and skilled.",
  },
  {
    company: "GlobalFinance",
    quote: "Best investment in our team's future. The ROI has been phenomenal.",
  },
  {
    company: "DataDriven",
    quote: "Outstanding curriculum and expert mentors. Highly recommended for enterprise teams.",
  },
] as const;
