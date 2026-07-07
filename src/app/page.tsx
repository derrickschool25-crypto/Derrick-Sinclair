"use client";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  MapPin,
  ArrowDown,
  Code2,
  Sparkles,
  Layers,
  Zap,
  ExternalLink,
  ChevronRight,
  Terminal,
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

const skills = [
  { name: "JavaScript", category: "Language" },
  { name: "TypeScript", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "React", category: "Framework" },
  { name: "Next.js", category: "Framework" },
  { name: "Node.js", category: "Runtime" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Git", category: "Tool" },
  { name: "Docker", category: "Tool" },
  { name: "AWS", category: "Cloud" },
  { name: "Figma", category: "Design" },
];

const projects = [
  {
    title: "Project One",
    description:
      "A full-stack web application built with modern technologies. Features include real-time updates, responsive design, and seamless user experience.",
    tags: ["React", "Node.js", "PostgreSQL"],
    link: "#",
  },
  {
    title: "Project Two",
    description:
      "An AI-powered tool that leverages machine learning to deliver intelligent insights and automate complex workflows with ease.",
    tags: ["Python", "TensorFlow", "FastAPI"],
    link: "#",
  },
  {
    title: "Project Three",
    description:
      "A mobile-first progressive web app with offline support, push notifications, and a beautiful native-like interface.",
    tags: ["Next.js", "PWA", "Tailwind"],
    link: "#",
  },
];

const timeline = [
  {
    period: "Present",
    title: "Current Role",
    description: "Building innovative solutions and pushing the boundaries of modern web development.",
  },
  {
    period: "Previous",
    title: "Previous Experience",
    description: "Gained deep expertise in full-stack development, cloud architecture, and team leadership.",
  },
  {
    period: "Earlier",
    title: "Early Career",
    description: "Started the journey in software development with a focus on clean code and best practices.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 grid-bg pointer-events-none" />
      <div className="fixed inset-0 radial-glow pointer-events-none" />

      {/* Ambient floating orbs */}
      <div className="fixed top-20 left-[10%] w-72 h-72 rounded-full bg-primary/5 blur-[100px] animate-pulse-glow pointer-events-none" />
      <div className="fixed bottom-20 right-[10%] w-96 h-96 rounded-full bg-primary/3 blur-[120px] animate-pulse-glow pointer-events-none" style={{ animationDelay: "1.5s" }} />

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl"
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
              <Terminal className="w-4 h-4 text-primary" />
            </div>
            <span className="font-semibold tracking-tight text-sm">
              derrick<span className="text-primary">.dev</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-foreground transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-foreground transition-colors">
              Projects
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
              Let&apos;s Talk
            </Button>
          </a>
        </div>
      </motion.nav>

      {/* Main content */}
      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-8"
            >
              {/* Status badge */}
              <motion.div variants={fadeInUp} custom={0}>
                <Badge
                  variant="outline"
                  className="rounded-full px-4 py-1.5 text-xs font-medium border-primary/30 bg-primary/5 text-primary/90"
                >
                  <Sparkles className="w-3 h-3 mr-1.5" />
                  Available for opportunities
                </Badge>
              </motion.div>

              {/* Name */}
              <motion.h1
                variants={fadeInUp}
                custom={1}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]"
              >
                <span className="text-foreground">Derrick</span>
                <br />
                <span className="gradient-text">Sinclair</span>
              </motion.h1>

              {/* Tagline */}
              <motion.p
                variants={fadeInUp}
                custom={2}
                className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              >
                Creative developer & digital craftsman. Building elegant
                solutions at the intersection of design and technology.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={fadeInUp}
                custom={3}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <a href="#projects">
                  <Button
                    size="lg"
                    className="rounded-full px-8 text-sm font-medium gap-2"
                  >
                    View My Work
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </a>
                <a href="#about">
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-full px-8 text-sm font-medium"
                  >
                    Learn More
                  </Button>
                </a>
              </motion.div>

              {/* Social links */}
              <motion.div
                variants={fadeInUp}
                custom={4}
                className="flex justify-center gap-3 pt-2"
              >
                {[
                  { icon: Github, href: "https://github.com/derrickschool25-crypto", label: "GitHub" },
                  { icon: Linkedin, href: "#", label: "LinkedIn" },
                  { icon: Twitter, href: "#", label: "Twitter" },
                  { icon: Mail, href: "mailto:hello@derrick.dev", label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
              <a href="#about" className="flex flex-col items-center gap-2 text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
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
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 flex items-center justify-center">
                    <div className="text-center space-y-4 p-8">
                      <div className="w-24 h-24 rounded-full bg-primary/10 border border-primary/20 mx-auto flex items-center justify-center">
                        <span className="text-3xl font-bold gradient-text">DS</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Your photo here
                      </p>
                    </div>
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-xl bg-primary/5 border border-primary/10 -z-10" />
                  <div className="absolute -top-4 -left-4 w-24 h-24 rounded-xl bg-primary/5 border border-primary/10 -z-10" />
                </div>
              </motion.div>

              {/* About text */}
              <motion.div variants={fadeInUp} custom={1} className="space-y-6">
                <div className="space-y-2">
                  <Badge
                    variant="outline"
                    className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] border-primary/30 text-primary/80"
                  >
                    About Me
                  </Badge>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                    Turning ideas into{" "}
                    <span className="gradient-text">digital reality</span>
                  </h2>
                </div>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    I&apos;m Derrick Sinclair, a passionate developer who thrives on
                    building things that live on the internet. I specialize in
                    creating exceptional digital experiences that are fast,
                    accessible, and visually compelling.
                  </p>
                  <p>
                    With a strong foundation in both frontend and backend
                    technologies, I bring ideas to life through clean code and
                    thoughtful design. Every project is an opportunity to push
                    creative boundaries while maintaining technical excellence.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Based somewhere amazing</span>
                </div>
                <Separator className="bg-border/50" />
                <div className="grid grid-cols-3 gap-6 pt-2">
                  {[
                    { label: "Years Exp.", value: "5+" },
                    { label: "Projects", value: "30+" },
                    { label: "Happy Clients", value: "20+" },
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

        {/* Skills Section */}
        <section id="skills" className="py-24 sm:py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              <motion.div variants={fadeInUp} custom={0} className="text-center space-y-3">
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] border-primary/30 text-primary/80"
                >
                  Skills & Tools
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  My <span className="gradient-text">tech stack</span>
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  Technologies and tools I work with to bring ideas to life
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} custom={1} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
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

              {/* What I do cards */}
              <motion.div variants={fadeInUp} custom={2} className="grid sm:grid-cols-3 gap-6 pt-8">
                {[
                  {
                    icon: Code2,
                    title: "Frontend Dev",
                    description:
                      "Crafting pixel-perfect, responsive interfaces with modern frameworks and smooth animations.",
                  },
                  {
                    icon: Layers,
                    title: "Backend Systems",
                    description:
                      "Designing robust APIs, databases, and server architectures that scale effortlessly.",
                  },
                  {
                    icon: Zap,
                    title: "Performance",
                    description:
                      "Optimizing every layer of the stack for blazing fast load times and silky interactions.",
                  },
                ].map((item) => (
                  <Card
                    key={item.title}
                    className="glass-card rounded-2xl group hover:scale-[1.02] transition-all duration-300"
                  >
                    <CardContent className="p-6 space-y-4">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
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

        {/* Projects Section */}
        <section id="projects" className="py-24 sm:py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              <motion.div variants={fadeInUp} custom={0} className="text-center space-y-3">
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] border-primary/30 text-primary/80"
                >
                  Featured Work
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Selected <span className="gradient-text">projects</span>
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  A curated collection of work I&apos;m proud of
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} custom={1} className="grid md:grid-cols-3 gap-6">
                {projects.map((project, i) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                    <Card className="glass-card rounded-2xl group hover:scale-[1.02] transition-all duration-300 h-full flex flex-col">
                      {/* Project image placeholder */}
                      <div className="h-44 rounded-t-2xl bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 flex items-center justify-center border-b border-border/30">
                        <div className="text-center">
                          <Code2 className="w-8 h-8 text-primary/30 mx-auto mb-2" />
                          <span className="text-xs text-muted-foreground/50">
                            Screenshot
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
                          View Project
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

        {/* Journey / Timeline Section */}
        <section id="journey" className="py-24 sm:py-32 px-6">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              <motion.div variants={fadeInUp} custom={0} className="text-center space-y-3">
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] border-primary/30 text-primary/80"
                >
                  Experience
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  My <span className="gradient-text">journey</span>
                </h2>
              </motion.div>

              <motion.div variants={fadeInUp} custom={1} className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-px before:bg-border/50">
                {timeline.map((item, i) => (
                  <motion.div
                    key={item.period}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    className="relative pl-14"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-3 top-1 w-5 h-5 rounded-full border-2 border-primary/50 bg-background flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <Card className="glass-card rounded-xl">
                      <CardContent className="p-5 space-y-2">
                        <div className="flex items-center gap-3">
                          <Badge
                            variant="outline"
                            className="rounded-full px-2.5 py-0.5 text-[10px] font-medium border-primary/30 text-primary/80"
                          >
                            {item.period}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-base">{item.title}</h3>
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

        {/* Contact Section */}
        <section id="contact" className="py-24 sm:py-32 px-6">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeInUp} custom={0} className="text-center space-y-4">
                <Badge
                  variant="outline"
                  className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] border-primary/30 text-primary/80"
                >
                  Get in Touch
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Let&apos;s <span className="gradient-text">connect</span>
                </h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Have a project in mind or just want to chat? I&apos;d love to hear from you.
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
                          className="w-full rounded-lg bg-secondary/50 border border-border/50 px-4 py-2.5 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Email
                        </label>
                        <input
                          type="email"
                          placeholder="your@email.com"
                          className="w-full rounded-lg bg-secondary/50 border border-border/50 px-4 py-2.5 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Message
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Tell me about your project..."
                        className="w-full rounded-lg bg-secondary/50 border border-border/50 px-4 py-2.5 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all resize-none"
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
      <footer className="border-t border-border/40 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary/60" />
            <span className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Derrick Sinclair. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: "https://github.com/derrickschool25-crypto" },
              { icon: Linkedin, href: "#" },
              { icon: Twitter, href: "#" },
              { icon: Mail, href: "mailto:hello@derrick.dev" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground/60 hover:text-foreground transition-colors"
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