"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Linkedin,
  Instagram,
  Mail,
  MapPin,
  ArrowDown,
  Sparkles,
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
  { name: "Hard Working", category: "Trait" },
  { name: "Team Player", category: "Trait" },
  { name: "Coachable", category: "Trait" },
  { name: "Marketing", category: "Major" },
  { name: "Management", category: "Major" },
  { name: "Communication", category: "Skill" },
  { name: "Problem Solving", category: "Skill" },
  { name: "Time Management", category: "Skill" },
  { name: "Adaptable", category: "Trait" },
  { name: "Reliable", category: "Trait" },
  { name: "Positive Attitude", category: "Trait" },
  { name: "Eager to Learn", category: "Trait" },
];

const highlights = [
  {
    title: "Valdosta State University",
    description:
      "Currently a sophomore studying Marketing and Management. Holding a 3.54 GPA while being a full-time student and staying involved on campus.",
    tags: ["Marketing", "Management", "3.54 GPA"],
    link: "#",
  },
  {
    title: "Lowndes High School",
    description:
      "Graduated from Lowndes High School right here in Valdosta. Those years helped shape who I am and pushed me to take the next step.",
    tags: ["Lowndes High", "Valdosta", "Graduate"],
    link: "#",
  },
  {
    title: "What Drives Me",
    description:
      "I want to make something of myself and make the people around me proud. Still figuring out the details, but the work ethic is there.",
    tags: ["Driven", "Growing", "Focused"],
    link: "#",
  },
];

const timeline = [
  {
    period: "Now",
    title: "Sophomore at Valdosta State University",
    description:
      "Studying Marketing & Management with a 3.54 GPA. Taking business classes, meeting new people, and figuring out what comes next.",
  },
  {
    period: "Freshman Year",
    title: "First Year of College",
    description:
      "Got adjusted to college life, knocked out gen-ed courses, and started learning the basics of business and marketing.",
  },
  {
    period: "High School",
    title: "Lowndes High School",
    description:
      "Graduated from Lowndes High School in Valdosta, GA. Made good memories and got ready for the next chapter.",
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
                Marketing & Management student at VSU. Hard-working,
                driven, and always looking to grow.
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
                  { icon: Linkedin, href: "https://www.linkedin.com/search/results/people/?keywords=Derrick%20Sinclair%20Valdosta%20Georgia", label: "LinkedIn" },
                  { icon: Instagram, href: "https://www.instagram.com/derrick10s/", label: "Instagram" },
                  { icon: Mail, href: "mailto:derrickschool25@gmail.com", label: "Email" },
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
                  <Image
                    src="/derrick-photo.PNG"
                    alt="Derrick Sinclair"
                    fill
                    className="object-cover object-top"
                    priority
                  />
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
                    Just a guy{" "}
                    <span className="gradient-text">putting in the work</span>
                  </h2>
                </div>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    I&apos;m Derrick Sinclair, a 19-year-old sophomore at
                    Valdosta State University studying Marketing and Management.
                    I graduated from Lowndes High School right here in Valdosta
                    and decided to stay close to home for college.
                  </p>
                  <p>
                    I&apos;m a hard worker who shows up and puts in the effort,
                    whether that&apos;s in class or wherever else I need to be.
                    I get along with people, I&apos;m coachable, and I try to
                    keep a positive attitude no matter what&apos;s going on.
                    I&apos;m still figuring out exactly what career I want,
                    but I know I want to do something I can be proud of.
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
                    icon: Target,
                    title: "Hard Working",
                    description:
                      "I believe in showing up and putting in the effort, even when nobody is watching. That is just how I was raised.",
                  },
                  {
                    icon: Handshake,
                    title: "Team Player",
                    description:
                      "I work well with others and know that most things worth doing are better done together. I try to pull my weight.",
                  },
                  {
                    icon: TrendingUp,
                    title: "Always Growing",
                    description:
                      "I am not perfect, but I try to learn from my mistakes and get a little better every day. College has been a big part of that.",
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
                          Learning the fundamentals of business,
                          from marketing principles to management concepts
                          and how organizations operate. Still early in the
                          program, but enjoying it and doing my best to
                          take it seriously.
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
              { icon: Linkedin, href: "https://www.linkedin.com/search/results/people/?keywords=Derrick%20Sinclair%20Valdosta%20Georgia" },
              { icon: Instagram, href: "https://www.instagram.com/derrick10s/" },
              { icon: Mail, href: "mailto:derrickschool25@gmail.com" },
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