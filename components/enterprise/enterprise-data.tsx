"use client";

import {
  Lightbulb,
  Zap,
  Users,
  Database,
  Settings,
  Globe,
  TrendingUp,
} from "lucide-react";

export const ICON_MAP: Record<string, React.ReactNode> = {
  Lightbulb: <Lightbulb className="h-8 w-8 text-[#2a72da]" />,
  Zap: <Zap className="h-8 w-8 text-[#2a72da]" />,
  Users: <Users className="h-8 w-8 text-[#2a72da]" />,
  Database: <Database className="h-8 w-8 text-[#2a72da]" />,
  Settings: <Settings className="h-8 w-8 text-[#2a72da]" />,
  Globe: <Globe className="h-8 w-8 text-[#2a72da]" />,
  TrendingUp: <TrendingUp className="h-8 w-8 text-[#2a72da]" />,
};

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
    name: "About the Course",
    questions: [
      {
        q: "What types of corporate training programs does Accredian offer?",
        a: "Accredian offers leadership, product, data, operations, AI, and custom domain programs for enterprise teams.",
      },
      {
        q: "What domain specializations are available?",
        a: "Our specialization tracks include Product, Gen-AI, Leadership, Data, Operations, Digital Transformation, and Fintech.",
      },
      {
        q: "Can programs be tailored for different employee levels?",
        a: "Yes. We build tracks for freshers, mid-career professionals, and senior leadership teams.",
      },
    ],
  },
  {
    name: "About the Delivery",
    questions: [
      {
        q: "Do you offer online and offline delivery modes?",
        a: "Yes. We run virtual, on-site, and hybrid delivery models based on your team's needs.",
      },
      {
        q: "How long does a typical enterprise cohort run?",
        a: "A cohort can range from 2 weeks to 12 weeks depending on depth, assessments, and capstone requirements.",
      },
      {
        q: "How do you measure outcomes?",
        a: "We align learning goals with role-based KPIs, pre-post assessments, and manager feedback loops.",
      },
    ],
  },
  {
    name: "About the Partnership",
    questions: [
      {
        q: "How do we get started with Accredian?",
        a: "Share your business goals, audience, and timeline; our team proposes a custom training blueprint within days.",
      },
      {
        q: "Is there support after course completion?",
        a: "Yes, we provide post-program office hours, progress reviews, and optional advanced learning pathways.",
      },
      {
        q: "Can we run a pilot batch before scaling?",
        a: "Absolutely. Pilot cohorts are a common way to validate impact before enterprise-wide rollout.",
      },
    ],
  },
] as const;

export const TESTIMONIALS = [
  {
    company: "ADP",
    quote:
      "We would like to thank Accredian for the wonderful support and beautiful journey. The team turned our vision into reality with unparalleled dedication and service.",
  },
  {
    company: "BAYER",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded.",
  },
] as const;
