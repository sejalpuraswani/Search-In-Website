import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Linkedin,
  Instagram,
  Twitter,
  CheckCircle2,
  Lock,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useSEO } from "@/lib/seo";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const SERVICE_OPTIONS = [
  "IT Services & Consulting",
  "Custom Product Development",
  "AMC Plan",
  "Mobile App Development",
  "Web Application",
  "Other",
];

const BUDGET_OPTIONS = [
  "Under ₹1 Lakh",
  "₹1L–₹5L",
  "₹5L–₹15L",
  "₹15L+",
  "Not Sure",
];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  useSEO({
    title: "Contact Us | Get a Free IT Consultation — Search-In",
    description:
      "Have a project in mind? Contact Search-In for a free consultation on IT services, software development, or AMC support.",
  });

  const [form, setForm] = useState({
    full_name: "",
    work_email: "",
    phone: "",
    company: "",
    service_interested: "",
    project_budget: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = "Full name is required";
    if (!form.work_email.trim()) e.work_email = "Work email is required";
    else if (!emailRegex.test(form.work_email.trim())) e.work_email = "Enter a valid email";
    if (!form.service_interested) e.service_interested = "Please choose a service";
    if (!form.message.trim() || form.message.trim().length < 10)
      e.message = "Please share at least a sentence about your project (10+ chars)";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields and try again.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/contact`, {
        ...form,
        full_name: form.full_name.trim(),
        work_email: form.work_email.trim(),
        phone: form.phone.trim() || null,
        company: form.company.trim() || null,
        project_budget: form.project_budget || null,
        message: form.message.trim(),
      });
      setSuccess(true);
      toast.success("Inquiry sent! We'll be in touch within 24 hours.");
      setForm({
        full_name: "",
        work_email: "",
        phone: "",
        company: "",
        service_interested: "",
        project_budget: "",
        message: "",
      });
    } catch (err) {
      const msg =
        err?.response?.data?.detail ||
        "Something went wrong. Please try again or email us directly.";
      toast.error(typeof msg === "string" ? msg : "Could not send inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="page-contact">
      {/* HERO */}
      <section className="hero-glow pt-32 pb-12 md:pt-40 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="container-x relative text-center">
          <span className="eyebrow-pill animate-fade-up">Contact</span>
          <h1
            className="mt-5 font-display font-bold text-4xl sm:text-5xl lg:text-[60px] leading-tight text-white animate-fade-up"
            style={{ animationDelay: "0.1s" }}
            data-testid="contact-hero-title"
          >
            Let's Start a Conversation
          </h1>
          <p
            className="mt-5 text-white/80 max-w-2xl mx-auto text-base md:text-lg animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Tell us about your project or IT needs. We'll get back to you within
            24 hours with a plan.
          </p>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="section pt-12 md:pt-16">
        <div className="container-x grid lg:grid-cols-5 gap-10">
          {/* Left: Details */}
          <aside className="lg:col-span-2 space-y-6" data-testid="contact-details">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 md:p-8 shadow-sm">
              <h2 className="font-display font-semibold text-2xl text-[#0D1B4B]">
                Get in touch
              </h2>
              <p className="mt-2 text-[#5A6478] text-sm">
                We respond to every inquiry — usually within a few business hours.
              </p>

              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-[#1B3FE4]/10 text-[#1B3FE4] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-[#5A6478] uppercase tracking-wider font-medium">Email</p>
                    <a href="mailto:solutions@searchintech.in" className="font-medium text-[#0D1B4B] hover:text-[#1B3FE4] transition" data-testid="contact-email-link">
                      solutions@searchintech.in
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-[#00C2FF]/10 text-[#00C2FF] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-[#5A6478] uppercase tracking-wider font-medium">Phone</p>
                    <a href="tel:+918080109243" className="font-medium text-[#0D1B4B] hover:text-[#1B3FE4] transition" data-testid="contact-phone-link">
                      +91 080801 09243
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-[#FF6B2B]/10 text-[#FF6B2B] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-[#5A6478] uppercase tracking-wider font-medium">Location</p>
                    <p className="font-medium text-[#0D1B4B]">Pune, Maharashtra, India</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-[#0D1B4B]/10 text-[#0D1B4B] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-[#5A6478] uppercase tracking-wider font-medium">Business Hours</p>
                    <p className="font-medium text-[#0D1B4B]">Mon–Sat, 9 AM – 7 PM IST</p>
                  </div>
                </li>
              </ul>

              <div className="mt-7 pt-6 border-t border-[#E2E8F0]">
                <p className="text-xs text-[#5A6478] uppercase tracking-wider font-medium mb-3">
                  Follow us
                </p>
                <div className="flex items-center gap-3">
                  <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" data-testid="contact-social-linkedin" className="w-9 h-9 rounded-md border border-[#E2E8F0] flex items-center justify-center text-[#0D1B4B] hover:border-[#1B3FE4] hover:text-[#1B3FE4] transition">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" data-testid="contact-social-instagram" className="w-9 h-9 rounded-md border border-[#E2E8F0] flex items-center justify-center text-[#0D1B4B] hover:border-[#1B3FE4] hover:text-[#1B3FE4] transition">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" data-testid="contact-social-twitter" className="w-9 h-9 rounded-md border border-[#E2E8F0] flex items-center justify-center text-[#0D1B4B] hover:border-[#1B3FE4] hover:text-[#1B3FE4] transition">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 md:p-10 shadow-sm">
              {success ? (
                <div className="text-center py-10" data-testid="contact-success">
                  <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-semibold text-2xl text-[#0D1B4B]">
                    Thank you!
                  </h3>
                  <p className="mt-2 text-[#5A6478] max-w-md mx-auto">
                    Your inquiry has been received. We'll be in touch within 24
                    hours with a plan tailored to your project.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="mt-7 inline-flex items-center gap-2 text-[#1B3FE4] font-medium hover:gap-3 transition-all"
                    data-testid="contact-send-another"
                  >
                    Send another inquiry <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate data-testid="contact-form" className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Full Name" required error={errors.full_name}>
                      <input
                        type="text"
                        value={form.full_name}
                        onChange={(e) => update("full_name", e.target.value)}
                        className={`input-base ${errors.full_name ? "error" : ""}`}
                        placeholder="Jane Doe"
                        data-testid="contact-input-name"
                      />
                    </Field>
                    <Field label="Work Email" required error={errors.work_email}>
                      <input
                        type="email"
                        value={form.work_email}
                        onChange={(e) => update("work_email", e.target.value)}
                        className={`input-base ${errors.work_email ? "error" : ""}`}
                        placeholder="you@company.com"
                        data-testid="contact-input-email"
                      />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Phone Number" error={errors.phone}>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className="input-base"
                        placeholder="+91 ..."
                        data-testid="contact-input-phone"
                      />
                    </Field>
                    <Field label="Company Name" error={errors.company}>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => update("company", e.target.value)}
                        className="input-base"
                        placeholder="Your company"
                        data-testid="contact-input-company"
                      />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Service Interested In" required error={errors.service_interested}>
                      <select
                        value={form.service_interested}
                        onChange={(e) => update("service_interested", e.target.value)}
                        className={`input-base ${errors.service_interested ? "error" : ""}`}
                        data-testid="contact-select-service"
                      >
                        <option value="">Select a service…</option>
                        {SERVICE_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Project Budget" error={errors.project_budget}>
                      <select
                        value={form.project_budget}
                        onChange={(e) => update("project_budget", e.target.value)}
                        className="input-base"
                        data-testid="contact-select-budget"
                      >
                        <option value="">Select a range…</option>
                        {BUDGET_OPTIONS.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Tell us about your project" required error={errors.message}>
                    <textarea
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      rows={4}
                      className={`input-base resize-y min-h-[120px] ${errors.message ? "error" : ""}`}
                      placeholder="What problem are you trying to solve? Any deadlines, tech preferences, or existing systems?"
                      data-testid="contact-input-message"
                    />
                  </Field>

                  <button
                    type="submit"
                    className="btn-cta w-full justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                    disabled={submitting}
                    data-testid="contact-submit"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send My Inquiry <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="flex items-center justify-center gap-2 text-xs text-[#5A6478]">
                    <Lock className="w-3.5 h-3.5" /> Your information is secure and never shared.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, required, error, children }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-[#0D1B4B] mb-1.5">
        {label}{required && <span className="text-[#FF6B2B] ml-1">*</span>}
      </span>
      {children}
      {error && (
        <span className="block mt-1 text-xs text-red-600" data-testid={`error-${label.toLowerCase().replace(/\s+/g, "-")}`}>
          {error}
        </span>
      )}
    </label>
  );
}
