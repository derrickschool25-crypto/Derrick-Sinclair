"use client";

import { motion } from "framer-motion";
import {
  Linkedin,
  Instagram,
  Mail,
  MapPin,
  ArrowDown,
  Sparkles,
  Building2,
  TrendingUp,
  Handshake,
  ExternalLink,
  ChevronRight,
  GraduationCap,
  BookOpen,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const interests = [
  { name: "Commercial RE", category: "Focus" },
  { name: "Market Analysis", category: "Skill" },
  { name: "Financial Modeling", category: "Skill" },
  { name: "Brand Strategy", category: "Marketing" },
  { name: "Consumer Behavior", category: "Marketing" },
  { name: "Operations Mgmt", category: "Business" },
  { name: "Negotiation", category: "Skill" },
  { name: "Excel & Sheets", category: "Tool" },
  { name: "Canva", category: "Design" },
  { name: "Public Speaking", category: "Soft Skill" },
  { name: "Networking", category: "Growth" },
  { name: "Investment Analysis", category: "Focus" },
];

const highlights = [
  {
    title: "Academic Excellence",
    description:
      "Maintaining a 3.54 GPA as a Marketing & Management double-focus student at Valdosta State University, consistently performing at a high level across business coursework.",
    tags: ["Marketing", "Management", "3.54 GPA"],
    link: "#",
  },
  {
    title: "Commercial Real Estate",
    description:
      "Building foundational knowledge in commercial real estate — from property valuation and market trends to lease analysis and investment strategies that drive long-term value.",
    tags: ["Real Estate", "Investment", "Analysis"],
    link: "#",
  },
  {
    title: "Leadership & Growth",
    description:
      "Active in campus life and professional development, seeking every opportunity to grow as a future business leader and expand my network in the industry.",
    tags: ["Leadership", "Networking", "Growth"],
    link: "#",
  },
];

const timeline = [
  {
    period: "Now",
    title: "Sophomore at Valdosta State University",
    description:
      "Pursuing a degree in Marketing & Management with a 3.54 GPA. Deepening knowledge in business strategy, consumer behavior, and commercial real estate markets.",
  },
  {
    period: "Freshman Year",
    title: "Foundation Building",
    description:
      "Completed foundational business courses, joined student organizations, and discovered a strong passion for commercial real estate and investment strategy.",
  },
  {
    period: "High School",
    title: "Getting Started",
    description:
      "Graduated high school with a drive to succeed in business. Developed early interests in marketing, entrepreneurship, and understanding how value is created.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden noise-bg">
      {/* Background effects */}
      <div className="fixed inset-0 radial-glow pointer-events-none z-0" />
      <div className="fixed inset-0 radial-glow-bottom pointer-events-none z-0" />

      {/* Ambient orbs */}
      <div
        className="fixed top-32 left-[5%] w-80 h-80 rounded-full blur-[120px] animate-pulse-glow pointer-events-none z-0"
        style={{ background: "oklch(0.80 0.12 85 / 6%)" }}
      />
      <div
        className="fixed bottom-32 right-[5%] w-96 h-96 rounded-full blur-[140px] animate-pulse-glow pointer-events-none z-0"
        style={{ background: "oklch(0.70 0.10 340 / 4%)", animationDelay: "2s" }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/50 backdrop-blur-2xl"
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <span className="text-sm font-bold gradient-text">DS</span>
            </div>
            <span className="font-semibold tracking-tight text-sm">
              Derrick <span className="text-primary/80">Sinclair</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">
              About
            </a>
            <a href="#interests" className="hover:text-foreground transition-colors">
              Interests
            </a>
            <a href="#highlights" className="hover:text-foreground transition-colors">
              Highlights
            </a>
            <a href="#journey" className="hover:text-foreground transition-colors">
              Journey
            </a>
            <a href="#contact" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
          <a href="#contact">
            <Button size="sm" className="rounded-full px-5 text-xs font-medium">
              Connect
            </Button>
          </a>
        </div>
      </motion.nav>

      {/* Main content */}
      <main className="flex-1 pt-16 relative z-10">
        {/* ───── Hero Section ───── */}
        <section className="relative min-h-[92vh] flex items-center justify-center px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeInUp} custom={0}>
                <Badge
                  variant="outline"
                  className="rounded-full px-4 py-1.5 text-xs font-medium border-primary/25 bg-primary/5 text-primary/90"
                >
                  <Sparkles className="w-3 h-3 mr-1.5" />
                  Valdosta State University &apos;28
                </Badge>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                custom={1}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]"
              >
                <span className="text-foreground">Derrick</span>
                <br />
                <span className="gradient-text">Sinclair</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                custom={2}
                className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              >
                Marketing & Management student at VSU with a passion for
                commercial real estate. Building the foundation for something great.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                custom={3}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <a href="#highlights">
                  <Button
                    size="lg"
                    className="rounded-full px-8 text-sm font-medium gap-2"
                  >
                    See My Highlights
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </a>
                <a href="#about">
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-full px-8 text-sm font-medium"
                  >
                    About Me
                  </Button>
                </a>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                custom={4}
                className="flex justify-center gap-3 pt-2"
              >
                {[
                  { icon: Linkedin, href: "#", label: "LinkedIn" },
                  { icon: Instagram, href: "#", label: "Instagram" },
                  { icon: Mail, href: "mailto:derrick@example.com", label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-full border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
              <a
                href="#about"
                className="flex flex-col items-center gap-2 text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors"
              >
                <span className="text-[10px] uppercase tracking-[0.2em]">
                  Scroll
                </span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* ───── About Section ───── */}
        <section id="about" className="py-24 sm:py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 gap-12 md:gap-16 items-center"
            >
              {/* Image placeholder */}
              <motion.div variants={fadeInUp} custom={0}>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden glass-card">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-primary/3 flex items-center justify-center">
                    <div className="text-center space-y-4 p-8">
                      <div className="w-28 h-28 rounded-full bg-primary/8 border border-primary/15 mx-auto flex items-center justify-center">
                        <span className="text-4xl font-bold gradient-text">
                          DS
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground/60">
                        Add your photo here
                      </p>
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-xl bg-primary/3 border border-primary/8 -z-10" />
                  <div className="absolute -top-4 -left-4 w-24 h-24 rounded-xl bg-primary/3 border border-primary/8 -z-10" />
                </div>
              </motion.div>

              {/* About text */}
              <motion.div variants={fadeInUp} custom={1} className="space-y-6">
                <div className="space-y-2">
                  <Badge
                    variant="outline"
                    className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] border-primary/25 text-primary/80"
                  >
                    About Me
                  </Badge>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                    Driven by ambition,{" "}
                    <span className="gradient-text">grounded in purpose</span>
                  </h2>
                </div>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    I&apos;m Derrick Sinclair, a 19-year-old sophomore at Valdosta
                    State University studying Marketing and Management. I&apos;m
                    building a strong academic foundation with a 3.54 GPA while
                    pursuing my passion for commercial real estate and investment
                    strategy.
                  </p>
                  <p>
                    Beyond the classroom, I&apos;m focused on developing the
                    skills and network needed to succeed in the business world.
                    Whether it&apos;s analyzing market trends, understanding
                    consumer behavior, or exploring real estate opportunities, I
                    bring curiosity and dedication to everything I do.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Valdosta, Georgia</span>
                </div>
                <Separator className="bg-border/40" />
                <div className="grid grid-cols-3 gap-6 pt-2">
                  {[
                    { label: "GPA", value: "3.54" },
                    { label: "Year", value: "Sophomore" },
                    { label: "Age", value: "19" },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <div className="text-2xl font-bold gradient-text">
                        {value}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ───── Interests & Skills Section ───── */}
        <section id="interests" className="py-24 sm:py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              <motion.div
                variants={fadeInUp}
                custom={0}
                className="text-center space-y-3"
              >
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] border-primary/25 text-primary/80"
                >
                  Interests & Skills
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  What I&apos;m <span className="gradient-text">about</span>
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  The areas I&apos;m focused on growing in
                </p>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                custom={1}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
              >
                {interests.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.4 }}
                  >
                    <Card className="glass-card rounded-xl hover:scale-105 transition-all duration-300 cursor-default group">
                      <CardContent className="p-4 text-center">
                        <div className="text-sm font-medium group-hover:text-primary transition-colors">
                          {skill.name}
                        </div>
                        <div className="text-[10px] text-muted-foreground mt-1">
                          {skill.category}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>

              {/* Focus area cards */}
              <motion.div
                variants={fadeInUp}
                custom={2}
                className="grid sm:grid-cols-3 gap-6 pt-8"
              >
                {[
                  {
                    icon: Building2,
                    title: "Commercial Real Estate",
                    description:
                      "Exploring property valuation, lease analysis, cap rates, and the fundamentals of commercial real estate investment and development.",
                  },
                  {
                    icon: TrendingUp,
                    title: "Marketing Strategy",
                    description:
                      "Understanding brand positioning, digital marketing, consumer psychology, and data-driven strategies that connect businesses with their audiences.",
                  },
                  {
                    icon: Handshake,
                    title: "Management & Leadership",
                    description:
                      "Developing leadership skills, understanding organizational behavior, and learning how to build and manage high-performing teams.",
                  },
                ].map((item) => (
                  <Card
                    key={item.title}
                    className="glass-card rounded-2xl group hover:scale-[1.02] transition-all duration-300"
                  >
                    <CardContent className="p-6 space-y-4">
                      <div className="w-11 h-11 rounded-xl bg-primary/8 border border-primary/15 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-base">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ───── Highlights Section ───── */}
        <section id="highlights" className="py-24 sm:py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              <motion.div
                variants={fadeInUp}
                custom={0}
                className="text-center space-y-3"
              >
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] border-primary/25 text-primary/80"
                >
                  Highlights
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  What I&apos;ve been{" "}
                  <span className="gradient-text">up to</span>
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  Key areas of focus and accomplishment
                </p>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                custom={1}
                className="grid md:grid-cols-3 gap-6"
              >
                {highlights.map((project, i) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                    <Card className="glass-card rounded-2xl group hover:scale-[1.02] transition-all duration-300 h-full flex flex-col">
                      <div className="h-44 rounded-t-2xl bg-gradient-to-br from-primary/6 via-accent/6 to-primary/2 flex items-center justify-center border-b border-border/20">
                        <div className="text-center">
                          <BookOpen className="w-8 h-8 text-primary/20 mx-auto mb-2" />
                          <span className="text-xs text-muted-foreground/40">
                            Add image
                          </span>
                        </div>
                      </div>
                      <CardContent className="p-6 space-y-4 flex-1 flex flex-col">
                        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {project.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="rounded-full px-2.5 py-0.5 text-[10px] font-medium"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <a
                          href={project.link}
                          className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline mt-auto pt-2"
                        >
                          Learn More
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ───── Journey / Timeline Section ───── */}
        <section id="journey" className="py-24 sm:py-32 px-6">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              <motion.div
                variants={fadeInUp}
                custom={0}
                className="text-center space-y-3"
              >
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] border-primary/25 text-primary/80"
                >
                  My Path
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  The <span className="gradient-text">journey</span> so far
                </h2>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                custom={1}
                className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-px before:bg-border/40"
              >
                {timeline.map((item, i) => (
                  <motion.div
                    key={item.period}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    className="relative pl-14"
                  >
                    <div className="absolute left-3 top-1 w-5 h-5 rounded-full border-2 border-primary/40 bg-background flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <Card className="glass-card rounded-xl">
                      <CardContent className="p-5 space-y-2">
                        <Badge
                          variant="outline"
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-medium border-primary/25 text-primary/80"
                        >
                          {item.period}
                        </Badge>
                        <h3 className="font-semibold text-base">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ───── Education Detail Section ───── */}
        <section className="py-24 sm:py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div
                variants={fadeInUp}
                custom={0}
                className="text-center space-y-3"
              >
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] border-primary/25 text-primary/80"
                >
                  Education
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Valdosta State{" "}
                  <span className="gradient-text">University</span>
                </h2>
              </motion.div>

              <motion.div variants={fadeInUp} custom={1}>
                <Card className="glass-card rounded-2xl">
                  <CardContent className="p-8 sm:p-10">
                    <div className="flex flex-col sm:flex-row gap-8">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-2xl bg-primary/8 border border-primary/15 flex items-center justify-center">
                          <GraduationCap className="w-8 h-8 text-primary" />
                        </div>
                      </div>
                      <div className="space-y-4 flex-1">
                        <div>
                          <h3 className="text-xl font-semibold">
                            Bachelor of Business Administration
                          </h3>
                          <p className="text-muted-foreground mt-1">
                            Marketing & Management Concentration
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <Target className="w-3.5 h-3.5 text-primary" />
                            3.54 GPA
                          </span>
                          <span className="flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-primary" />
                            Sophomore
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-primary" />
                            Valdosta, GA
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Focused on building a comprehensive understanding of
                          business principles, from marketing strategy and
                          consumer behavior to organizational management and
                          leadership. Actively seeking opportunities to apply
                          classroom knowledge to real-world business challenges,
                          particularly in the commercial real estate sector.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ───── Contact Section ───── */}
        <section id="contact" className="py-24 sm:py-32 px-6">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div
                variants={fadeInUp}
                custom={0}
                className="text-center space-y-4"
              >
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] border-primary/25 text-primary/80"
                >
                  Get in Touch
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Let&apos;s <span className="gradient-text">connect</span>
                </h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Interested in connecting? Whether it&apos;s about real estate,
                  business, or opportunities — I&apos;d love to hear from you.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} custom={1}>
                <Card className="glass-card rounded-2xl">
                  <CardContent className="p-8 space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Name
                        </label>
                        <input
                          type="text"
                          placeholder="Your name"
                          className="w-full rounded-lg bg-secondary/40 border border-border/40 px-4 py-2.5 text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary/40 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Email
                        </label>
                        <input
                          type="email"
                          placeholder="your@email.com"
                          className="w-full rounded-lg bg-secondary/40 border border-border/40 px-4 py-2.5 text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary/40 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Message
                      </label>
                      <textarea
                        rows={5}
                        placeholder="What's on your mind?"
                        className="w-full rounded-lg bg-secondary/40 border border-border/40 px-4 py-2.5 text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary/40 transition-all resize-none"
                      />
                    </div>
                    <Button className="w-full rounded-lg py-2.5 text-sm font-medium">
                      Send Message
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/30 py-8 px-6 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground/60">
              &copy; {new Date().getFullYear()} Derrick Sinclair
            </span>
          </div>
          <div className="flex items-center gap-4">
            {[
              { icon: Linkedin, href: "#" },
              { icon: Instagram, href: "#" },
              { icon: Mail, href: "mailto:derrick@example.com" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground/40 hover:text-foreground transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}