import { Link } from "react-router-dom";
import {
  ArrowRight,
  Target,
  Eye,
  Lightbulb,
  Handshake,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import AboutIllustration from "@/components/AboutIllustration";
import { useSEO, useScrollReveal } from "@/lib/seo";

const values = [
  { icon: Lightbulb, color: "#FF6B2B", title: "Innovation", body: "We stay ahead of technology trends so our clients always have a competitive edge." },
  { icon: Handshake, color: "#1B3FE4", title: "Partnership", body: "We don't work for clients — we work with them as true technology partners." },
  { icon: ShieldCheck, color: "#00C2FF", title: "Reliability", body: "Our AMC model reflects our commitment to long-term support, not one-time deliveries." },
  { icon: TrendingUp, color: "#0D1B4B", title: "Growth-Focused", body: "Every solution we build is designed to scale as your business grows." },
];

export default function About() {
  useSEO({
    title: "About Us | Search-In — IT Solutions Partner",
    description:
      "Learn about Search-In — our mission, team, and commitment to delivering high-quality IT solutions and long-term support.",
  });
  useScrollReveal();

  return (
    <div data-testid="page-about">
      {/* HERO */}
      <section className="hero-glow pt-32 pb-16 md:pt-40 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="container-x relative text-center">
          <span className="eyebrow-pill animate-fade-up">About Us</span>
          <h1
            className="mt-5 font-display font-bold text-4xl sm:text-5xl lg:text-[60px] leading-tight text-white animate-fade-up"
            style={{ animationDelay: "0.1s" }}
            data-testid="about-hero-title"
          >
            About Search-In
          </h1>
          <p
            className="mt-5 text-white/80 max-w-2xl mx-auto text-base md:text-lg animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            We are a team of engineers, designers, and strategists building
            technology that drives real business outcomes.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="section bg-[#F8F9FF]" data-testid="about-story-section">
        <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="reveal">
            <span className="eyebrow-pill !text-[#1B3FE4] !border-[#1B3FE4]/40">Our Story</span>
            <h2 className="mt-4 font-display font-semibold text-3xl md:text-[40px] leading-tight text-[#0D1B4B]">
              From a small engineering team to a trusted IT partner.
            </h2>
            <div className="mt-6 space-y-5 text-[#5A6478] text-base md:text-[17px] leading-relaxed">
              <p>
                Search-In was founded with a single mission: to make
                high-quality IT services and custom software accessible to
                businesses of all sizes. We started as a small team of
                passionate engineers and have grown into a full-service
                technology partner trusted by startups, SMBs, and enterprises
                across India.
              </p>
              <p>
                We believe technology should solve real problems. Every line of
                code we write, every system we maintain, and every product we
                build is guided by your business goals — not just technical
                requirements.
              </p>
            </div>
          </div>
          <div className="reveal">
            <AboutIllustration />
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="section bg-[#0D1B4B] text-white relative overflow-hidden" data-testid="about-mv-section">
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#1B3FE4]/30 blur-3xl" />
        <div className="container-x relative grid md:grid-cols-2 gap-6">
          <div className="reveal p-8 md:p-10 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm" data-testid="about-mission-card">
            <div className="w-12 h-12 rounded-xl bg-[#FF6B2B]/15 text-[#FF6B2B] flex items-center justify-center mb-5">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-display font-semibold text-2xl mb-3">Our Mission</h3>
            <p className="text-white/75 leading-relaxed">
              To deliver reliable, scalable, and innovative IT solutions that
              help businesses grow — through excellent engineering, transparent
              processes, and long-term partnerships.
            </p>
          </div>
          <div className="reveal p-8 md:p-10 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm" data-testid="about-vision-card">
            <div className="w-12 h-12 rounded-xl bg-[#00C2FF]/15 text-[#00C2FF] flex items-center justify-center mb-5">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="font-display font-semibold text-2xl mb-3">Our Vision</h3>
            <p className="text-white/75 leading-relaxed">
              To be the most trusted IT partner for businesses in India, known
              for quality, integrity, and the ability to turn complex
              challenges into elegant technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="section bg-[#F8F9FF]" data-testid="about-values-section">
        <div className="container-x">
          <div className="max-w-2xl reveal">
            <h2 className="font-display font-semibold text-3xl md:text-[44px] leading-tight text-[#0D1B4B]">
              What We Stand For
            </h2>
            <p className="mt-4 text-[#5A6478] text-base md:text-lg">
              The principles that guide every project, partnership, and product
              we ship.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="feature-card reveal"
                style={{ transitionDelay: `${i * 70}ms` }}
                data-testid={`about-value-${v.title.toLowerCase()}`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${v.color}15`, color: v.color }}
                >
                  <v.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-semibold text-lg text-[#0D1B4B]">
                  {v.title}
                </h3>
                <p className="mt-2 text-[#5A6478] text-sm leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-x">
          <div className="mesh-banner rounded-3xl p-10 md:p-16 text-white text-center relative overflow-hidden reveal" data-testid="about-cta-banner">
            <div className="absolute inset-0 bg-dots opacity-40" />
            <div className="relative">
              <h2 className="font-display font-bold text-3xl md:text-[44px] leading-tight max-w-3xl mx-auto">
                Let's build something together.
              </h2>
              <p className="mt-4 text-white/90 max-w-xl mx-auto text-base md:text-lg">
                Whether you have a clear roadmap or just an idea, we'll help
                you turn it into a working product.
              </p>
              <Link to="/contact" className="btn-cta mt-8" data-testid="about-cta-start-project">
                Start a Project <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
