import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Monitor,
  Code2,
  ShieldCheck,
  Search,
  PenTool,
  Cog,
  Rocket,
  Target,
  LifeBuoy,
  Zap,
  Layers,
} from "lucide-react";
import HeroIllustration from "@/components/HeroIllustration";
import { useSEO, useScrollReveal } from "@/lib/seo";

const services = [
  {
    icon: Monitor,
    iconColor: "#00C2FF",
    title: "IT Services & Consulting",
    body: "We provide comprehensive IT infrastructure support, network management, cloud setup, and strategic technology consulting to keep your business running at peak performance.",
    testid: "home-service-it",
  },
  {
    icon: Code2,
    iconColor: "#FF6B2B",
    title: "Custom Product Development",
    body: "From MVPs to enterprise-grade platforms, we engineer custom web apps, mobile apps, SaaS products, CRMs, and automation tools tailored to your exact business logic.",
    testid: "home-service-product",
  },
  {
    icon: ShieldCheck,
    iconColor: "#1B3FE4",
    title: "Annual Maintenance Contracts",
    body: "Keep your software and IT systems in optimal health with our structured AMC plans — covering bug fixes, updates, security patches, uptime monitoring, and priority support.",
    testid: "home-service-amc",
  },
];

const whyUs = [
  { icon: Target, title: "Business-First Approach", body: "We understand your ROI goals first, then engineer the solution." },
  { icon: LifeBuoy, title: "Post-Launch Support", body: "We don't disappear after go-live. AMC plans keep your systems healthy." },
  { icon: Zap, title: "Agile Delivery", body: "2-week sprint cycles. Continuous updates. Full transparency." },
  { icon: Layers, title: "Flexible Engagement", body: "Fixed cost, dedicated team, or team extension — you choose." },
];

const process = [
  { icon: Search, title: "Discovery & Scoping", body: "We understand your business goals, technical requirements, and budget, then create a detailed project blueprint." },
  { icon: PenTool, title: "Design & Architecture", body: "Our team designs the UI/UX and system architecture before writing a single line of code." },
  { icon: Cog, title: "Development & Testing", body: "We build in agile sprints with regular demos and QA testing at each stage." },
  { icon: Rocket, title: "Launch & Maintain", body: "We deploy seamlessly and offer AMC plans to ensure continued performance." },
];

export default function Home() {
  useSEO({
    title: "Search-In | IT Services, Product Development & AMC",
    description:
      "Search-In offers IT consulting, custom software development, mobile apps, and Annual Maintenance Contracts for businesses across India.",
  });
  useScrollReveal();

  return (
    <div data-testid="page-home">
      {/* HERO */}
      <section className="hero-glow relative pt-28 md:pt-32 pb-20 md:min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-40" />
        <div className="container-x relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7 text-white">
            <span className="eyebrow-pill animate-fade-up" data-testid="hero-eyebrow">
              IT Services · Product Dev · AMC
            </span>
            <h1
              className="mt-6 font-display font-bold leading-[1.05] text-4xl sm:text-5xl lg:text-[64px] animate-fade-up"
              style={{ animationDelay: "0.1s" }}
              data-testid="hero-headline"
            >
              We Build Software That{" "}
              <span className="bg-gradient-to-r from-[#00C2FF] to-[#1B3FE4] bg-clip-text text-transparent">
                Solves Real Business Problems
              </span>
            </h1>
            <p
              className="mt-6 text-white/75 max-w-xl text-base md:text-lg animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              From custom web & mobile apps to AI-powered tools and Annual
              Maintenance Contracts — Search-In delivers end-to-end IT
              solutions for businesses that want to grow.
            </p>

            <div
              className="mt-8 flex flex-wrap gap-4 animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              <Link to="/contact" className="btn-cta" data-testid="hero-cta-start-project">
                Start a Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/services" className="btn-ghost" data-testid="hero-cta-view-services">
                View Our Services
              </Link>
            </div>

            <div
              className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80 animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              {["50+ Projects Delivered", "5+ Years Experience", "24/7 AMC Support"].map((t) => (
                <div key={t} className="flex items-center gap-2" data-testid={`hero-trust-${t.split(" ")[0].toLowerCase()}`}>
                  <CheckCircle2 className="w-4 h-4 text-[#00C2FF]" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="lg:col-span-5 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section bg-[#F8F9FF]" data-testid="home-services-section">
        <div className="container-x">
          <div className="max-w-2xl reveal">
            <h2 className="font-display font-semibold text-3xl md:text-[44px] leading-tight text-[#0D1B4B]">
              What We Do
            </h2>
            <p className="mt-4 text-[#5A6478] text-base md:text-lg">
              End-to-end IT services built around your business goals.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, idx) => (
              <div
                key={s.title}
                className="feature-card reveal"
                style={{ transitionDelay: `${idx * 80}ms` }}
                data-testid={s.testid}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: `${s.iconColor}15`, color: s.iconColor }}
                >
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-semibold text-xl text-[#0D1B4B] mb-3">
                  {s.title}
                </h3>
                <p className="text-[#5A6478] text-[15px] leading-relaxed">{s.body}</p>
                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center gap-1.5 text-[#1B3FE4] font-medium text-sm hover:gap-2.5 transition-all"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section bg-[#0D1B4B] text-white relative overflow-hidden" data-testid="home-why-section">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#1B3FE4]/30 blur-3xl" />
        <div className="container-x relative grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <h2 className="font-display font-semibold text-3xl md:text-[44px] leading-tight">
              Why Businesses Choose Search-In
            </h2>
            <p className="mt-4 text-white/80 text-lg max-w-lg">
              More agile than a big agency. More reliable than freelancers.
            </p>
            <p className="mt-4 text-white/65 max-w-lg">
              We act as your dedicated technology partner — combining senior
              engineering talent, transparent processes, and flexible engagement
              models to deliver software that grows with your business.
            </p>
            <Link to="/contact" className="btn-cta mt-8" data-testid="why-cta-talk">
              Talk to Our Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {whyUs.map((w, i) => (
              <div
                key={w.title}
                className="reveal p-6 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm hover:border-[#00C2FF]/40 transition"
                style={{ transitionDelay: `${i * 70}ms` }}
                data-testid={`why-card-${i}`}
              >
                <w.icon className="w-7 h-7 text-[#00C2FF] mb-3" />
                <h3 className="font-display font-semibold text-lg">{w.title}</h3>
                <p className="mt-2 text-white/70 text-sm leading-relaxed">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section bg-[#F8F9FF]" data-testid="home-process-section">
        <div className="container-x">
          <div className="max-w-2xl reveal">
            <h2 className="font-display font-semibold text-3xl md:text-[44px] leading-tight text-[#0D1B4B]">
              Our Process
            </h2>
            <p className="mt-4 text-[#5A6478] text-base md:text-lg">
              From idea to launch — here's how we work.
            </p>
          </div>

          <div className="mt-14 relative">
            <div className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-0.5 process-line" />
            <div className="grid lg:grid-cols-4 gap-8">
              {process.map((p, i) => (
                <div key={p.title} className="reveal" style={{ transitionDelay: `${i * 100}ms` }} data-testid={`process-step-${i + 1}`}>
                  <div className="relative w-14 h-14 rounded-full bg-white border border-[#E2E8F0] shadow-md flex items-center justify-center mb-5">
                    <p.icon className="w-6 h-6 text-[#1B3FE4]" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#FF6B2B] text-white font-mono text-xs flex items-center justify-center font-bold">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-lg text-[#0D1B4B] mb-2">
                    {p.title}
                  </h3>
                  <p className="text-[#5A6478] text-sm leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="section">
        <div className="container-x">
          <div className="mesh-banner rounded-3xl p-10 md:p-16 text-white text-center relative overflow-hidden reveal" data-testid="home-cta-banner">
            <div className="absolute inset-0 bg-dots opacity-40" />
            <div className="relative">
              <h2 className="font-display font-bold text-3xl md:text-[44px] leading-tight max-w-3xl mx-auto">
                Ready to Build Something Great?
              </h2>
              <p className="mt-4 text-white/90 max-w-xl mx-auto text-base md:text-lg">
                Let's discuss your project. Get a free consultation and
                technical roadmap from our team.
              </p>
              <Link to="/contact" className="btn-cta mt-8" data-testid="home-cta-quote">
                Get a Free Quote Today <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="mt-4 text-white/80 text-sm">
                No commitment required · Response within 24 hours
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
