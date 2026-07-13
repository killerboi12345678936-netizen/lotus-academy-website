"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Brain,
  Calculator,
  FlaskConical,
  Users,
  Sparkles,
  Star,
  Download,
  ArrowRight,
  ChevronRight,
  PenLine,
  Phone,
  User,
  Hash,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRef, useState, useEffect } from "react";
import { toast } from "sonner";

/* ─── Animation Variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

/* ─── Floating Math Symbols ─── */
const floatingSymbols = [
  { symbol: "\u03C0", x: "10%", y: "20%", delay: 0, size: 28, className: "animate-float" },
  { symbol: "\u2211", x: "85%", y: "15%", delay: 1, size: 24, className: "animate-float-slow" },
  { symbol: "\u222B", x: "75%", y: "70%", delay: 2, size: 32, className: "animate-float-reverse" },
  { symbol: "\u0394", x: "15%", y: "75%", delay: 0.5, size: 22, className: "animate-float" },
  { symbol: "\u221E", x: "90%", y: "45%", delay: 1.5, size: 26, className: "animate-float-slow" },
  { symbol: "\u2207", x: "5%", y: "50%", delay: 2.5, size: 20, className: "animate-float-reverse" },
  { symbol: "\u03BB", x: "50%", y: "8%", delay: 0.8, size: 24, className: "animate-float" },
  { symbol: "\u03B8", x: "60%", y: "85%", delay: 1.8, size: 22, className: "animate-float-slow" },
];

const goldStars = [
  { x: "20%", y: "30%", delay: 0, size: 8 },
  { x: "70%", y: "20%", delay: 0.5, size: 6 },
  { x: "80%", y: "60%", delay: 1, size: 10 },
  { x: "30%", y: "80%", delay: 1.5, size: 7 },
  { x: "55%", y: "45%", delay: 0.8, size: 5 },
  { x: "90%", y: "80%", delay: 2, size: 9 },
  { x: "10%", y: "60%", delay: 1.2, size: 6 },
];

/* ─── Pillar Cards Data ─── */
const pillars = [
  {
    icon: Brain,
    title: "Conceptual Mastery",
    description:
      "We go far beyond rote memorization. Our pedagogy is rooted in deep analytical thinking — empowering students to truly understand, connect, and apply knowledge across disciplines.",
    gradient: "from-[#E8B8C8]/20 to-[#5B5282]/10",
    span: "md:col-span-2",
  },
  {
    icon: Calculator,
    title: "The Mathematics Core",
    description:
      "World-class math training designed to build formidable problem-solving instincts. From fundamentals to advanced competition-level rigor.",
    gradient: "from-[#D4AF37]/15 to-[#E8B8C8]/10",
    span: "md:col-span-1",
  },
  {
    icon: FlaskConical,
    title: "Foundations in Science",
    description:
      "Cultivating scientific curiosity and logical reasoning through hands-on conceptual learning, experiments, and real-world application.",
    gradient: "from-[#5B5282]/15 to-[#E8B8C8]/10",
    span: "md:col-span-1",
  },
  {
    icon: Users,
    title: "Elite Mentorship",
    description:
      "A calm, premium learning environment engineered exclusively for student focus and high achievement — with dedicated mentors who guide every step.",
    gradient: "from-[#E8B8C8]/15 to-[#D4AF37]/10",
    span: "md:col-span-2",
  },
];

/* ─── Curriculum Data ─── */
const curriculums = [
  {
    grades: "Grades 1 to 10",
    label: "Core Foundations",
    icon: PenLine,
    features: [
      "Rigorous, structured training in Mathematics & Science",
      "Comprehensive school exam preparation",
      "Strong competitive base building for Olympiads & NTSE",
      "Regular assessments and progress tracking",
      "Interactive problem-solving workshops",
    ],
    accent: "lotus-lavender",
  },
];

/* ═══════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Our Pillars", href: "#pillars" },
    { label: "Curriculum", href: "#curriculum" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass shadow-lg shadow-[#5B5282]/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 shrink-0">
          {/* Logo */}
          <button
            onClick={() => scrollTo("#hero")}
            className="flex items-center gap-3 group"
          >
            <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden ring-2 ring-[#D4AF37]/30 group-hover:ring-[#D4AF37]/60 transition-all duration-300 group-hover:scale-105">
              <img
                src="/assets/lotus-logo.png"
                alt="Lotus Academy Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold tracking-tight text-foreground font-[family-name:var(--font-playfair)]">
                Lotus Academy
              </span>
              <span className="text-[10px] md:text-xs text-muted-foreground tracking-widest uppercase">
                Excellence in Education
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 rounded-lg hover:bg-[#E8B8C8]/10"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Button
              onClick={() => scrollTo("#contact")}
              suppressHydrationWarning
              className="hidden sm:flex btn-fill bg-[#D4AF37] hover:bg-[#B8941F] text-white font-semibold shadow-md hover:shadow-lg hover:shadow-[#D4AF37]/20 transition-all duration-300 hover:scale-105"
            >
              <Download className="w-4 h-4 mr-2" />
              Download App
            </Button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#5B5282]/10 transition-colors"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center gap-[5px]">
                <span
                  className={`block h-[2.5px] w-full rounded-full transition-all duration-300 origin-center ${
                    mobileOpen
                      ? "rotate-45 translate-y-[7px] bg-[#3D3660]"
                      : "bg-[#3D3660]"
                  }`}
                />
                <span
                  className={`block h-[2.5px] w-full rounded-full transition-all duration-300 ${
                    mobileOpen ? "opacity-0 scale-x-0" : "bg-[#3D3660]"
                  }`}
                />
                <span
                  className={`block h-[2.5px] w-full rounded-full transition-all duration-300 origin-center ${
                    mobileOpen
                      ? "-rotate-45 -translate-y-[7px] bg-[#3D3660]"
                      : "bg-[#3D3660]"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#5B5282] border-t border-[#D4AF37]/20 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="block w-full text-left px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => scrollTo("#contact")}
                suppressHydrationWarning
                className="w-full mt-3 btn-fill bg-[#D4AF37] hover:bg-[#B8941F] text-white font-bold text-sm"
              >
                <Download className="w-4 h-4 mr-2" />
                Download App
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ═══════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════ */
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-20 -left-32 w-96 h-96 bg-[#E8B8C8]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-32 w-96 h-96 bg-[#5B5282]/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-3xl" />

        {/* Floating math symbols */}
        {floatingSymbols.map((item, i) => (
          <span
            key={i}
            className={`absolute text-[#5B5282]/20 font-mono select-none ${item.className}`}
            style={{
              left: item.x,
              top: item.y,
              fontSize: item.size,
              animationDelay: `${item.delay}s`,
            }}
          >
            {item.symbol}
          </span>
        ))}

        {/* Gold stars */}
        {goldStars.map((star, i) => (
          <Star
            key={`star-${i}`}
            className="absolute text-lotus-gold/20 animate-sparkle fill-[#D4AF37]/20"
            style={{
              left: star.x,
              top: star.y,
              width: star.size,
              height: star.size,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}

        {/* Geometric shapes */}
        <div className="absolute top-32 right-20 w-24 h-24 border border-lotus-gold/15 rounded-2xl rotate-12 animate-spin-slow" />
        <div className="absolute bottom-40 left-16 w-16 h-16 border border-[#E8B8C8]/15 rounded-full animate-float-slow" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-[#D4AF37]/25 rounded-full animate-sparkle" />
      </div>

      <motion.div style={{ y, opacity }} className="relative w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Left: Text Content */}
            <div>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="space-y-6 md:space-y-8"
              >
                <motion.div variants={fadeUp} custom={0}>
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#B8941F] text-xs font-semibold tracking-wider uppercase">
                    <Sparkles className="w-3.5 h-3.5" />
                    Grades 1 – 10
                  </span>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  custom={1}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] font-[family-name:var(--font-playfair)]"
                >
                  <span className="text-gradient-lotus">Where Academic</span>
                  <br />
                  <span className="text-gradient-gold">Excellence</span>
                  <br />
                  <span className="text-foreground">Blooms.</span>
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  custom={2}
                  className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed"
                >
                  Empowering young minds with a world-class foundation in{" "}
                  <span className="font-semibold text-foreground">
                    Mathematics
                  </span>{" "}
                  and{" "}
                  <span className="font-semibold text-foreground">Science</span>.
                  Designed for grades 1–10, with a focus on deep conceptual mastery.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  custom={3}
                  className="flex flex-wrap gap-4 pt-2"
                >
                  <Button
                    onClick={() =>
                      document
                        .querySelector("#curriculum")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    size="lg"
                    suppressHydrationWarning
                    className="btn-fill bg-[#D4AF37] hover:bg-[#B8941F] text-white font-semibold shadow-lg hover:shadow-xl hover:shadow-[#D4AF37]/20 transition-all duration-300 hover:scale-105 group"
                  >
                    Explore Programs
                    <Sparkles className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform" />
                  </Button>
                  <Button
                    onClick={() =>
                      document
                        .querySelector("#pillars")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    size="lg"
                    variant="outline"
                    suppressHydrationWarning
                    className="border-[#5B5282]/20 hover:border-[#5B5282]/40 hover:bg-[#E8B8C8]/5 text-foreground font-semibold transition-all duration-300 group"
                  >
                    Our Approach
                  </Button>
                </motion.div>

                {/* Trust indicators */}
                <motion.div
                  variants={fadeUp}
                  custom={4}
                  className="flex flex-wrap items-center gap-6 pt-4"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map((n) => (
                        <div
                          key={n}
                          className="w-8 h-8 rounded-full bg-gradient-to-br from-[#E8B8C8] to-[#5B5282] border-2 border-background flex items-center justify-center"
                        >
                          <User className="w-3.5 h-3.5 text-white" />
                        </div>
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">100+</span>{" "}
                      Students
                    </span>
                  </div>
                  <div className="h-6 w-px bg-border" />
                  <div className="flex items-center gap-1.5">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]"
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">4.9</span>{" "}
                      Rating
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PILLARS SECTION
   ═══════════════════════════════════════════ */
function PillarsSection() {
  return (
    <section id="pillars" className="relative py-24 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-lotus-cream/50 to-background" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16 md:mb-20"
        >
          <motion.span
            variants={fadeUp}
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lotus-pink/10 border border-[#E8B8C8]/20 text-lotus-lavender text-xs font-semibold tracking-wider uppercase mb-6"
          >
            <Star className="w-3.5 h-3.5" />
            What Sets Us Apart
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-4"
          >
            The Pillars of Our{" "}
            <span className="text-gradient-gold">Academy</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg"
          >
            Four foundational principles that define the Lotus Academy experience
            and drive unparalleled student outcomes.
          </motion.p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6"
        >
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                variants={scaleIn}
                custom={i}
                className={`${pillar.span} group`}
              >
                <div className="relative h-full glass rounded-2xl p-6 md:p-8 pink-glow-hover transition-all duration-500 hover:-translate-y-1 border border-transparent hover:border-[#D4AF37]/20 overflow-hidden">
                  {/* Background gradient on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
                  />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#E8B8C8]/10 flex items-center justify-center mb-5 group-hover:from-lotus-gold/30 group-hover:to-lotus-pink/20 transition-all duration-300 group-hover:scale-110">
                      <Icon className="w-7 h-7 text-[#B8941F]" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl font-bold font-[family-name:var(--font-playfair)] mb-3 text-foreground group-hover:text-gradient-lotus transition-all duration-300">
                      {pillar.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                      {pillar.description}
                    </p>

                    {/* Decorative corner accent */}
                    <div className="absolute top-4 right-4 w-16 h-16 border border-[#D4AF37]/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   CURRICULUM SECTION
   ═══════════════════════════════════════════ */
function CurriculumSection() {
  const curriculum = curriculums[0];

  return (
    <section id="curriculum" className="relative py-24 md:py-32">
      <div className="absolute bottom-0 left-0 right-0 section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeUp}
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5B5282]/10 border border-[#5B5282]/20 text-[#5B5282] text-xs font-semibold tracking-wider uppercase mb-6"
          >
            <PenLine className="w-3.5 h-3.5" />
            Tailored Learning
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-4"
          >
            Our <span className="text-gradient-gold">Curriculum</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg"
          >
            Meticulously designed programs for Grades 1–10 — building a
            world-class foundation in Mathematics and Science.
          </motion.p>
        </motion.div>

        {/* Curriculum Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative glass rounded-3xl p-8 md:p-12 overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full blur-3xl opacity-20 bg-lotus-lavender" />

            <div className="relative z-10">
              <div className="flex items-start gap-5 mb-8">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 bg-gradient-to-br from-[#5B5282] to-[#7B72A2] shadow-lg">
                  <curriculum.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-foreground mb-1">
                    {curriculum.label}
                  </h3>
                  <p className="text-muted-foreground">
                    {curriculum.grades}
                  </p>
                </div>
              </div>

              <ul className="space-y-4">
                {curriculum.features.map((feature, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + j * 0.1, duration: 0.4 }}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-1 w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-[#5B5282]/10 text-lotus-lavender">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-foreground/80 text-sm md:text-base leading-relaxed">
                      {feature}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-border">
                <Button
                  onClick={() =>
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  suppressHydrationWarning
                  className="btn-fill bg-[#5B5282] hover:bg-[#3D3660] text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 group"
                >
                  Enroll Now
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   FOOTER / CONTACT SECTION
   ═══════════════════════════════════════════ */
function FooterSection({ onOpenLegal }: { onOpenLegal: (type: 'privacy' | 'terms') => void }) {
  const [formState, setFormState] = useState({
    name: "",
    grade: "",
    phone: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.grade || !formState.phone) {
      toast.error("Please fill in all fields");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          grade: formState.grade.replace("grade-", ""),
          phone: formState.phone,
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      toast.success("Thank you! We'll be in touch soon.");
      setFormState({ name: "", grade: "", phone: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer id="contact" className="relative pt-24 md:pt-32 pb-8">
      {/* Top gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3D3660] via-[#5B5282] to-[#3D3660]" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-[#E8B8C8] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-[#D4AF37] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-16 md:mb-20">
            {/* Left: App Showcase */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
            >
              <motion.span
                variants={fadeUp}
                custom={0}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-[#E4C967] text-xs font-semibold tracking-wider uppercase mb-6"
              >
                <SmartphoneIcon className="w-3.5 h-3.5" />
                Mobile Experience
              </motion.span>
              <motion.h2
                variants={fadeUp}
                custom={1}
                className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4"
              >
                Take Lotus Academy{" "}
                <span className="text-gradient-gold">Anywhere.</span>
              </motion.h2>
              <motion.p
                variants={fadeUp}
                custom={2}
                className="text-[#F2D4DE]/80 max-w-md mb-8 text-base md:text-lg leading-relaxed"
              >
                Access world-class Mathematics and Science learning on the go.
                Track progress, attend live sessions, and practice with AI-powered
                tools — all from your phone.
              </motion.p>

              {/* App Mockup */}
              <motion.div variants={fadeUp} custom={3} className="relative mb-8">
                <div className="relative w-56 md:w-64 mx-auto lg:mx-0 rounded-3xl overflow-hidden shadow-2xl shadow-black/30 ring-1 ring-white/10">
                  <img
                    src="/assets/app-mockup.png"
                    alt="Lotus Academy App"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3D3660]/40 via-transparent to-transparent" />
                </div>
                {/* Decorative dots around mockup */}
                <div className="absolute -top-4 -right-4 w-3 h-3 bg-[#D4AF37] rounded-full animate-sparkle" />
                <div className="absolute top-1/2 -left-6 w-2 h-2 bg-[#E8B8C8] rounded-full animate-sparkle" style={{ animationDelay: "0.5s" }} />
                <div className="absolute -bottom-3 right-1/4 w-2.5 h-2.5 bg-[#D4AF37] rounded-full animate-sparkle" style={{ animationDelay: "1s" }} />
              </motion.div>

              {/* Download Badges */}
              <motion.div variants={fadeUp} custom={4} className="flex flex-wrap gap-4">
                <button suppressHydrationWarning className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-lg shadow-black/10">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.9 2.318A5 5 0 0 0 14.56.5H9.44A5 5 0 0 0 6.1 2.318L2.318 6.1A5 5 0 0 0 .5 9.44v5.12a5 5 0 0 0 1.818 3.34L6.1 21.682A5 5 0 0 0 9.44 23.5h5.12a5 5 0 0 0 3.34-1.818l3.782-3.782A5 5 0 0 0 23.5 14.56V9.44a5 5 0 0 0-1.818-3.34L17.9 2.318ZM8 13V7l5 3-5 3Z" />
                  </svg>
                  <div className="text-left">
                    <p className="text-[10px] text-gray-500 leading-none">
                      GET IT ON
                    </p>
                    <p className="text-sm font-bold text-gray-900 leading-tight">
                      Google Play
                    </p>
                  </div>
                </button>
                <button suppressHydrationWarning className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-lg shadow-black/10">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 21.99 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 21.99C7.79 22.03 6.8 20.68 5.96 19.47C4.25 16.56 2.93 11.3 4.7 7.72C5.57 5.94 7.36 4.86 9.28 4.84C10.56 4.82 11.78 5.72 12.55 5.72C13.33 5.72 14.8 4.62 16.36 4.8C17.02 4.83 18.82 5.07 20 6.72C19.89 6.8 17.65 8.12 17.68 10.88C17.72 14.22 20.55 15.27 20.58 15.28C20.55 15.35 20.13 16.78 19.12 18.24L18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
                  </svg>
                  <div className="text-left">
                    <p className="text-[10px] text-gray-500 leading-none">
                      Download on the
                    </p>
                    <p className="text-sm font-bold text-gray-900 leading-tight">
                      App Store
                    </p>
                  </div>
                </button>
              </motion.div>
            </motion.div>

            {/* Right: Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
              className="flex flex-col justify-center"
            >
              <motion.h3
                variants={fadeUp}
                custom={0}
                className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-2"
              >
                Get Started Today
              </motion.h3>
              <motion.p
                variants={fadeUp}
                custom={1}
                className="text-[#F2D4DE]/70 mb-8"
              >
                Fill in your details and our team will reach out with a
                personalized learning plan.
              </motion.p>

              <motion.form
                variants={fadeUp}
                custom={2}
                onSubmit={handleSubmit}
                className="space-y-5"
                suppressHydrationWarning
              >
                {/* Name */}
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-[#F2D4DE]/80 text-sm font-medium"
                  >
                    Student&apos;s Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]/50" />
                    <Input
                      id="name"
                      suppressHydrationWarning
                      placeholder="Enter full name"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className="pl-11 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20 input-gold rounded-xl h-12 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Grade */}
                <div className="space-y-2">
                  <Label
                    htmlFor="grade"
                    className="text-[#F2D4DE]/80 text-sm font-medium"
                  >
                    Grade
                  </Label>
                  <div className="relative">
                    <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]/50" />
                    <Select
                      value={formState.grade}
                      onValueChange={(v) =>
                        setFormState({ ...formState, grade: v })
                      }
                    >
                      <SelectTrigger suppressHydrationWarning className="pl-11 bg-white/5 border-white/10 text-white data-[placeholder]:text-white/30 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20 input-gold rounded-xl h-12 transition-all duration-300">
                        <SelectValue placeholder="Select grade" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#3D3660] border-white/10 text-white">
                        {Array.from({ length: 10 }, (_, i) => (
                          <SelectItem
                            key={i + 1}
                            value={`grade-${i + 1}`}
                            className="text-white focus:bg-white/10 focus:text-white"
                          >
                            Grade {i + 1}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label
                    htmlFor="phone"
                    className="text-[#F2D4DE]/80 text-sm font-medium"
                  >
                    Contact Number
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]/50" />
                    <Input
                      id="phone"
                      type="tel"
                      suppressHydrationWarning
                      placeholder="Enter phone number"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState({ ...formState, phone: e.target.value })
                      }
                      className="pl-11 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20 input-gold rounded-xl h-12 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={submitting}
                  suppressHydrationWarning
                  className="w-full h-13 bg-[#D4AF37] hover:bg-[#B8941F] text-white font-bold text-base rounded-xl shadow-lg hover:shadow-xl hover:shadow-[#D4AF37]/20 transition-all duration-300 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed btn-fill"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Submitting...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Request Callback
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </motion.form>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg overflow-hidden ring-1 ring-[#D4AF37]/30">
                  <img
                    src="/assets/lotus-logo.png"
                    alt="Lotus Academy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm text-[#F2D4DE]/60">
                  &copy; {new Date().getFullYear()} Lotus Academy. All rights
                  reserved.
                </span>
              </div>
              <div className="flex items-center gap-6 text-xs text-[#F2D4DE]/50">
                <a href="tel:7893807007" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                  <Phone className="w-3 h-3" />
                  7893807007
                </a>
                <button
                  onClick={() => onOpenLegal('privacy')}
                  suppressHydrationWarning
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => onOpenLegal('terms')}
                  suppressHydrationWarning
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Terms of Service
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════ */
function SmartphoneIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  );
}

export default function Home() {
  const [legalModal, setLegalModal] = useState<null | 'privacy' | 'terms'>(null);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PillarsSection />
        <CurriculumSection />
      </main>
      <FooterSection onOpenLegal={setLegalModal} />

      {/* Legal Modal — rendered at page root, not inside footer */}
      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4"
            onClick={() => setLegalModal(null)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-white sm:rounded-2xl rounded-t-2xl shadow-2xl w-full sm:max-w-lg max-h-[85vh] sm:max-h-[80vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Handle bar for mobile */}
              <div className="sm:hidden flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full bg-[#5B5282]/20" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-5 sm:px-6 py-3 sm:py-4 border-b border-border">
                <h3 className="text-base sm:text-lg font-bold font-[family-name:var(--font-playfair)] text-[#5B5282]">
                  {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
                </h3>
                <button
                  onClick={() => setLegalModal(null)}
                  className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#5B5282]/10 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-[#5B5282]" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-4 sm:py-5 text-sm text-foreground/80 leading-relaxed space-y-4 -webkit-overflow-scrolling-touch">
                {legalModal === 'privacy' ? (
                  <>
                    <p className="font-semibold text-foreground">Last updated: July 2025</p>
                    <p>Lotus Academy ("we", "us", "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit our website or use our services.</p>
                    <h4 className="font-semibold text-foreground text-base pt-1">Information We Collect</h4>
                    <p>We may collect the following information when you interact with us:</p>
                    <ul className="list-disc list-inside space-y-1.5 pl-2">
                      <li>Student name and contact number submitted through our enrollment form</li>
                      <li>Grade level preference</li>
                      <li>Basic usage data such as pages visited and time spent on our website</li>
                    </ul>
                    <h4 className="font-semibold text-foreground text-base pt-1">How We Use Your Information</h4>
                    <p>Your information is used to:</p>
                    <ul className="list-disc list-inside space-y-1.5 pl-2">
                      <li>Respond to your enrollment inquiry and provide personalized learning plans</li>
                      <li>Improve our website and educational services</li>
                      <li>Communicate important updates about our programs</li>
                    </ul>
                    <h4 className="font-semibold text-foreground text-base pt-1">Data Security</h4>
                    <p>We implement appropriate security measures to protect your personal information. Your data is stored securely and is never sold to third parties.</p>
                    <h4 className="font-semibold text-foreground text-base pt-1">Contact Us</h4>
                    <p>If you have questions about this Privacy Policy, contact us at <span className="font-semibold text-[#5B5282]">7893807007</span>.</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-foreground">Last updated: July 2025</p>
                    <p>These Terms of Service ("Terms") govern your use of the Lotus Academy website and services. By accessing our website, you agree to these Terms.</p>
                    <h4 className="font-semibold text-foreground text-base pt-1">Services</h4>
                    <p>Lotus Academy provides online and in-person educational services in Mathematics and Science for students in Grades 1 through 10. All program details, schedules, and pricing are communicated directly through our team.</p>
                    <h4 className="font-semibold text-foreground text-base pt-1">Enrollment</h4>
                    <p>By submitting the contact form on our website, you are requesting information about our programs. Enrollment is confirmed only after direct communication with our team and payment of applicable fees.</p>
                    <h4 className="font-semibold text-foreground text-base pt-1">Intellectual Property</h4>
                    <p>All content on this website — including text, images, logos, and branding — is the property of Lotus Academy and is protected by copyright law. You may not reproduce or distribute our content without written permission.</p>
                    <h4 className="font-semibold text-foreground text-base pt-1">Limitation of Liability</h4>
                    <p>Lotus Academy strives for accuracy in all information presented. However, we are not liable for any indirect, incidental, or consequential damages arising from the use of our website or services.</p>
                    <h4 className="font-semibold text-foreground text-base pt-1">Changes to Terms</h4>
                    <p>We may update these Terms from time to time. Continued use of our website after changes constitutes acceptance of the updated Terms.</p>
                    <h4 className="font-semibold text-foreground text-base pt-1">Contact Us</h4>
                    <p>For questions about these Terms, contact us at <span className="font-semibold text-[#5B5282]">7893807007</span>.</p>
                  </>
                )}
              </div>

              {/* Footer close button */}
              <div className="px-5 sm:px-6 py-3 sm:py-4 border-t border-border bg-[#FDF8F0]/50 safe-area-bottom">
                <button
                  onClick={() => setLegalModal(null)}
                  suppressHydrationWarning
                  className="w-full py-3 bg-[#5B5282] hover:bg-[#3D3660] text-white font-semibold rounded-xl transition-colors text-sm sm:text-base"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}