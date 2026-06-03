import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Server,
  Network,
  Cloud,
  ShieldAlert,
  Lightbulb,
  Cpu,
  Smartphone,
  Globe,
  LayoutGrid,
  PlugZap,
  Rocket,
  Star,
} from "lucide-react";
import { useSEO, useScrollReveal } from "@/lib/seo";

const itServices = [
  { icon: Server, label: "IT Infrastructure Setup & Management" },
  { icon: Network, label: "Network Configuration & Security" },
  { icon: Cloud, label: "Cloud Migration & Setup (AWS, Azure, GCP)" },
  { icon: ShieldAlert, label: "Cybersecurity Audits & Implementation" },
  { icon: Lightbulb, label: "IT Strategy & Technology Consulting" },
  { icon: Cpu, label: "Hardware Procurement & Support" },
];

const prodServices = [
  { icon: Globe, label: "Web Application Development (React, Next.js, Node.js)" },
  { icon: Smartphone, label: "Mobile App Development (Flutter, React Native — iOS & Android)" },
  { icon: LayoutGrid, label: "SaaS Platform Engineering" },
  { icon: Server, label: "CRM & CMS Development" },
  { icon: PlugZap, label: "API Development & Third-party Integrations" },
  { icon: Rocket, label: "MVP & Rapid Prototyping" },
];

const amcPlans = [
  {
    name: "Basic AMC",
    fit: "Small businesses / Static websites",
    features: [
      "Monthly Health Checks",
      "Bug Fixes (up to 5 issues/month)",
      "Security Patches",
      "Email Support (48hr response)",
      "Uptime Monitoring",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Standard AMC",
    fit: "Growing businesses / Web apps",
    features: [
      "Everything in Basic",
      "Feature Enhancements (up to 10 hrs/month)",
      "Priority Bug Fixes",
      "Phone + Email Support (24hr response)",
      "Monthly Performance Reports",
      "Database Optimization",
    ],
    cta: "Get Started",
    highlight: true,
  },
  {
    name: "Enterprise AMC",
    fit: "Large platforms / Mission-critical systems",
    features: [
      "Everything in Standard",
      "Unlimited Bug Fixes",
      "Dedicated Support Engineer",
      "4-hour Emergency Response SLA",
      "Quarterly Code Reviews",
      "Server & DevOps Management",
    ],
    cta: "Contact Us",
    highlight: false,
  },
];

const techStack = [
  "React", "Next.js", "Node.js", "Flutter", "React Native", "Python",
  "Django", "Laravel", "MySQL", "PostgreSQL", "MongoDB", "AWS",
  "Azure", "Docker", "Kubernetes", "Firebase", "GraphQL", "REST APIs",
  "WordPress", "Shopify",
];

function ServiceBlock({ id, eyebrow, title, body, items, reverse, illustration }) {
  return (
    <section className="section" data-testid={`services-block-${id}`}>
      <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className={`reveal ${reverse ? "lg:order-2" : ""}`}>
          <span className="eyebrow-pill !text-[#1B3FE4] !border-[#1B3FE4]/40">{eyebrow}</span>
          <h2 className="mt-4 font-display font-semibold text-3xl md:text-[40px] leading-tight text-[#0D1B4B]">
            {title}
          </h2>
          <p className="mt-4 text-[#5A6478] text-base md:text-lg">{body}</p>
          <ul className="mt-6 space-y-3">
            {items.map((it) => (
              <li key={it.label} className="flex items-start gap-3">
                <span className="mt-0.5 w-8 h-8 rounded-lg bg-[#1B3FE4]/10 text-[#1B3FE4] flex items-center justify-center shrink-0">
                  <it.icon className="w-4 h-4" />
                </span>
                <span className="text-[#0D1B4B] text-[15px]">{it.label}</span>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn-cta mt-8 text-sm" data-testid={`services-${id}-cta`}>
            Discuss Your Project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className={`reveal ${reverse ? "lg:order-1" : ""}`}>{illustration}</div>
      </div>
    </section>
  );
}

function GridIllustration({ tone = "blue" }) {
  const palette =
    tone === "blue"
      ? ["#1B3FE4", "#00C2FF", "#0D1B4B", "#FF6B2B"]
      : ["#FF6B2B", "#1B3FE4", "#00C2FF", "#0D1B4B"];
  return (
    <div className="relative aspect-[4/3] w-full max-w-[520px] mx-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-xl p-6 overflow-hidden">
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full" style={{ backgroundColor: `${palette[0]}10` }} />
      <div className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full" style={{ backgroundColor: `${palette[1]}10` }} />
      <div className="relative grid grid-cols-3 gap-3 h-full">
        {[...Array(9)].map((_, i) => {
          const c = palette[i % palette.length];
          return (
            <div
              key={i}
              className="rounded-xl flex items-center justify-center font-mono text-xs font-medium"
              style={{
                backgroundColor: `${c}12`,
                color: c,
                border: `1px solid ${c}30`,
              }}
            >
              {["{ }", "</>", "API", "DB", "UI", "QA", "CI/CD", "AWS", "AI"][i]}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Services() {
  useSEO({
    title: "Our Services | IT, Product Development & AMC — Search-In Technologies",
    description:
      "Explore our full range of IT services, custom web & mobile app development, and AMC plans designed to keep your business technology running.",
  });
  useScrollReveal();

  return (
    <div data-testid="page-services">
      {/* HERO */}
      <section className="hero-glow pt-32 pb-16 md:pt-40 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="container-x relative text-center">
          <span className="eyebrow-pill animate-fade-up">Services</span>
          <h1
            className="mt-5 font-display font-bold text-4xl sm:text-5xl lg:text-[60px] leading-tight text-white animate-fade-up"
            style={{ animationDelay: "0.1s" }}
            data-testid="services-hero-title"
          >
            Our Services
          </h1>
          <p
            className="mt-5 text-white/80 max-w-2xl mx-auto text-base md:text-lg animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Comprehensive IT solutions — from strategy to execution to ongoing
            maintenance.
          </p>
        </div>
      </section>

      <ServiceBlock
        id="it"
        eyebrow="01 · IT Services"
        title="IT Services & Consulting"
        body="We provide end-to-end IT services for businesses of all sizes. Our team manages your technology infrastructure so you can focus on growth."
        items={itServices}
        reverse={false}
        illustration={<GridIllustration tone="blue" />}
      />

      <ServiceBlock
        id="product"
        eyebrow="02 · Product Development"
        title="Custom Product Development"
        body="We build robust, scalable digital products tailored to your specific business logic — from startups needing an MVP to enterprises undergoing digital transformation."
        items={prodServices}
        reverse={true}
        illustration={<GridIllustration tone="orange" />}
      />

      {/* AMC PLANS */}
      <section className="section bg-[#F8F9FF]" data-testid="services-amc-section">
        <div className="container-x">
          <div className="max-w-3xl mx-auto text-center reveal">
            <span className="eyebrow-pill !text-[#1B3FE4] !border-[#1B3FE4]/40">03 · AMC</span>
            <h2 className="mt-4 font-display font-semibold text-3xl md:text-[44px] leading-tight text-[#0D1B4B]">
              Annual Maintenance Contracts
            </h2>
            <p className="mt-4 text-[#5A6478] text-base md:text-lg">
              Our structured AMC plans give your business peace of mind —
              ensuring your software and IT systems remain secure, updated, and
              performing at their best.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amcPlans.map((p, i) => (
              <div
                key={p.name}
                className={`reveal relative rounded-2xl p-8 bg-white transition ${
                  p.highlight
                    ? "border-2 border-[#1B3FE4] shadow-xl lg:-translate-y-3"
                    : "border border-[#E2E8F0] shadow-sm hover:shadow-lg"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
                data-testid={`amc-plan-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#FF6B2B] text-white text-xs font-mono font-medium inline-flex items-center gap-1.5">
                    <Star className="w-3 h-3 fill-white" /> Most Popular
                  </span>
                )}
                <h3 className="font-display font-bold text-xl text-[#0D1B4B] uppercase tracking-wide">
                  {p.name}
                </h3>
                <p className="mt-2 text-[#5A6478] text-sm">Best for: {p.fit}</p>

                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[15px] text-[#0D1B4B]">
                      <CheckCircle2 className="w-5 h-5 text-[#1B3FE4] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact" className="btn-cta mt-8 w-full justify-center" data-testid={`amc-cta-${p.name.toLowerCase().replace(/\s+/g, "-")}`}>
                  {p.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-[#5A6478] text-sm italic">
            Pricing available on request — tailored to your system complexity.
          </p>
        </div>
      </section>

      {/* TECH STACK MARQUEE */}
      <section className="section bg-[#0D1B4B] text-white overflow-hidden" data-testid="services-tech-section">
        <div className="container-x text-center reveal">
          <h2 className="font-display font-semibold text-3xl md:text-[40px] leading-tight">
            Technologies We Work With
          </h2>
          <p className="mt-3 text-white/70 max-w-xl mx-auto">
            A modern, battle-tested stack chosen for performance, scalability,
            and longevity.
          </p>
        </div>

        <div className="mt-12 marquee-mask">
          <div className="flex gap-3 w-max animate-marquee">
            {[...techStack, ...techStack].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.04] font-mono text-sm whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
