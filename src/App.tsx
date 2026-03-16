/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, 
  Cpu, 
  Bot, 
  Workflow, 
  Zap, 
  Code, 
  ExternalLink, 
  Award, 
  BookOpen, 
  Mail, 
  Linkedin, 
  Github,
  ChevronRight,
  GraduationCap,
  Wand2,
  Folder,
  FolderOpen,
  ChevronDown,
  ChevronUp,
  Sun,
  Moon
} from 'lucide-react';

import EmailPolisherTool from './components/EmailPolisherTool';
import CodeExplainerTool from './components/CodeExplainerTool';
import ExplainLikeIm5Tool from './components/ExplainLikeIm5Tool';
import ResumeTailorerTool from './components/ResumeTailorerTool';
import RecipeGeneratorTool from './components/RecipeGeneratorTool';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [showAITools, setShowAITools] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setFormStatus('submitting');
    
    // Construct mailto link with form data
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    
    // Open email client
    window.location.href = `mailto:altaanqureshi756@gmail.com?subject=${subject}&body=${body}`;
    
    setFormStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormStatus('idle'), 3000);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let current = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id') || '';
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-mono font-bold text-xl tracking-tighter flex items-center gap-2">
            <Terminal className="w-5 h-5 text-blue-500" />
            <span>altaan<span className="text-blue-500">.ai</span></span>
          </div>
          <div className="flex items-center gap-4 md:gap-8">
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-muted">
              {['About', 'Skills', 'Projects', 'Education', 'Journey', 'Contact'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className={`hover:text-text-strong transition-colors ${activeSection === item.toLowerCase() ? 'text-text-strong' : ''}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-surface-hover transition-colors text-text-muted hover:text-text-strong"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6 max-w-6xl mx-auto space-y-40">
        
        {/* 1. Hero Section */}
        <section id="home" className="min-h-[70vh] flex items-center pt-20">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-mono text-blue-400 mb-8">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  AI Generalist in Progress
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
                  Hi, I'm <span className="text-text-strong">Altaan Qureshi</span> <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                    Building the future with AI.
                  </span>
                </h1>
                <p className="text-xl text-text-muted max-w-xl mb-10 leading-relaxed">
                  I'm a student exploring the frontiers of AI tools, prompt engineering, and workflow automation to build powerful digital systems.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button 
                    onClick={() => scrollTo('projects')}
                    className="px-6 py-3 bg-inverted-bg text-inverted-text font-medium rounded-lg hover:bg-surface-hover transition-colors flex items-center gap-2"
                  >
                    View Projects <ChevronRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => scrollTo('contact')}
                    className="px-6 py-3 bg-surface border border-border text-text-strong font-medium rounded-lg hover:bg-surface-hover transition-colors"
                  >
                    Let's Connect
                  </button>
                </div>
              </div>
              <div className="order-1 md:order-2 relative flex justify-center md:justify-end">
                <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-border shadow-2xl shadow-blue-500/20 bg-surface">
                  <img 
                    src="/profile.jpeg" 
                    alt="Altaan Qureshi" 
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-500/20 to-indigo-500/20 blur-3xl rounded-full"></div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* 2. About Me */}
        <section id="about" className="scroll-mt-32">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Cpu className="w-8 h-8 text-blue-500" />
                  My Journey
                </h2>
                <div className="space-y-4 text-text-muted leading-relaxed">
                  <p>
                    My fascination with Artificial Intelligence began not just as a consumer of technology, but as a builder. I realized that AI isn't just a tool; it's a new paradigm for solving problems and automating the mundane.
                  </p>
                  <p>
                    As a student, I've dedicated myself to becoming an <strong>AI Generalist</strong>. This means I don't just focus on one narrow aspect of machine learning. Instead, I explore the entire ecosystem—from crafting precise prompts that yield high-quality outputs, to connecting disparate AI tools into seamless, automated workflows.
                  </p>
                  <p>
                    My goal is to bridge the gap between complex AI capabilities and practical, everyday productivity.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-border p-8 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                  <div className="font-mono text-sm text-text-muted">
                    <div className="text-blue-400 mb-2">// Current Focus</div>
                    <div>&gt; Prompt Engineering</div>
                    <div>&gt; Workflow Automation</div>
                    <div>&gt; AI Productivity Systems</div>
                    <div className="mt-4 animate-pulse">_</div>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold text-text-strong">100%</div>
                    <div className="text-sm text-text-muted">Dedication to Learning</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* 3 & 4. Skills & AI Tools Stack */}
        <section id="skills" className="scroll-mt-32">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Skills & Tool Stack</h2>
              <p className="text-text-muted max-w-2xl mx-auto">
                The core competencies and technologies I use to build AI-driven solutions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Core Skills */}
              <div className="bg-surface border border-border rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-500" /> Core Skills
                </h3>
                <div className="space-y-6">
                  {[
                    { name: 'Prompt Engineering', desc: 'Crafting precise inputs for optimal LLM outputs.' },
                    { name: 'Workflow Automation', desc: 'Connecting APIs and tools to eliminate manual tasks.' },
                    { name: 'AI Productivity', desc: 'Leveraging AI to accelerate learning and execution.' },
                    { name: 'Systems Thinking', desc: 'Designing scalable and robust digital architectures.' }
                  ].map((skill, i) => (
                    <div key={i} className="group">
                      <div className="font-medium text-text-strong mb-1 group-hover:text-blue-400 transition-colors">{skill.name}</div>
                      <div className="text-sm text-text-muted">{skill.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tool Stack */}
              <div className="bg-surface border border-border rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <Bot className="w-5 h-5 text-blue-500" /> AI Tool Stack
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'ChatGPT', category: 'LLM / Reasoning' },
                    { name: 'Gemini', category: 'Multimodal AI' },
                    { name: 'Perplexity', category: 'AI Research' },
                    { name: 'Make / Zapier', category: 'Automation' },
                    { name: 'Claude', category: 'Coding / Writing' },
                    { name: 'Cursor', category: 'AI Code Editor' },
                    { name: 'Notion AI', category: 'Knowledge Base' },
                    { name: 'Midjourney', category: 'Image Generation' }
                  ].map((tool, i) => (
                    <div key={i} className="p-4 rounded-xl bg-bg border border-border hover:border-blue-500/50 transition-colors">
                      <div className="font-medium text-text-strong text-sm mb-1">{tool.name}</div>
                      <div className="text-xs text-text-muted">{tool.category}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* 5. Projects */}
        <section id="projects" className="scroll-mt-32">
          <FadeIn>
            <div className="mb-16">
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <Code className="w-8 h-8 text-blue-500" />
                Featured Projects
              </h2>
              <p className="text-text-muted max-w-2xl">
                Practical applications of my AI learning journey.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'AI Productivity Assistant',
                  desc: 'A custom GPT configured with specific system instructions to act as a daily planner, summarizer, and learning coach.',
                  tags: ['Prompt Engineering', 'ChatGPT', 'Productivity'],
                  icon: <Bot className="w-6 h-6" />
                },
                {
                  title: 'Content Automation Workflow',
                  desc: 'An automated pipeline that takes raw notes, uses an LLM to structure them into a blog post, and drafts it in a CMS.',
                  tags: ['Make.com', 'Gemini API', 'Automation'],
                  icon: <Workflow className="w-6 h-6" />
                },
                {
                  title: 'Prompt Engineering Lab',
                  desc: 'A documented series of experiments testing different prompting frameworks (Zero-shot, Few-shot, Chain-of-Thought) across models.',
                  tags: ['Research', 'LLMs', 'Evaluation'],
                  icon: <Terminal className="w-6 h-6" />
                }
              ].map((project, i) => (
                <div key={i} className="group bg-surface border border-border rounded-2xl p-6 hover:bg-surface transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-6">
                    {project.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                  <p className="text-text-muted text-sm mb-6 leading-relaxed">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 text-xs font-mono rounded bg-surface-hover text-text">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* 5.2 AI Tools I Built */}
        <section id="ai-tools" className="scroll-mt-32">
          <FadeIn>
            <div className="mb-16">
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <Wand2 className="w-8 h-8 text-blue-500" />
                AI Tools I Built
              </h2>
              <p className="text-text-muted max-w-2xl">
                Interactive AI-powered micro-apps built with Google Gemini API. Try them out!
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <button 
                onClick={() => setShowAITools(!showAITools)}
                className="w-full bg-surface border border-border hover:border-blue-500/50 transition-all rounded-2xl p-6 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500 group-hover:scale-110 transition-transform">
                    {showAITools ? <FolderOpen className="w-6 h-6" /> : <Folder className="w-6 h-6" />}
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-semibold text-text-strong">AI Micro-Apps Collection</h3>
                    <p className="text-sm text-text-muted mt-1">5 Interactive Projects inside</p>
                  </div>
                </div>
                <div className="text-text-muted group-hover:text-text-strong transition-colors">
                  {showAITools ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                </div>
              </button>

              <AnimatePresence>
                {showAITools && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-12 space-y-12">
                      <EmailPolisherTool />
                      <CodeExplainerTool />
                      <ExplainLikeIm5Tool />
                      <ResumeTailorerTool />
                      <RecipeGeneratorTool />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </section>

        {/* 5.5. Education */}
        <section id="education" className="scroll-mt-32">
          <FadeIn>
            <div className="mb-16">
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <GraduationCap className="w-8 h-8 text-blue-500" />
                Education
              </h2>
              <p className="text-text-muted max-w-2xl">
                My academic background and technical qualifications.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Technical Education */}
              <div className="bg-surface border border-border rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                <h3 className="text-xl font-semibold mb-6 text-text-strong">Technical Education</h3>
                <div className="space-y-6">
                  <div className="relative pl-6 border-l border-border">
                    <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[6.5px] top-1.5 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                    <div className="font-medium text-text-strong text-lg">Diploma in Computer Science & Engineering</div>
                    <div className="text-blue-400 text-sm mb-2">Pursuing</div>
                    <div className="text-text-muted">PK Polytechnic</div>
                  </div>
                </div>
              </div>

              {/* School Education */}
              <div className="bg-surface border border-border rounded-2xl p-8 relative overflow-hidden">
                <h3 className="text-xl font-semibold mb-6 text-text-strong">School Education</h3>
                <div className="space-y-8">
                  <div className="relative pl-6 border-l border-border">
                    <div className="absolute w-3 h-3 bg-surface-hover rounded-full -left-[6.5px] top-1.5"></div>
                    <div className="font-medium text-text-strong text-lg">12th (Intermediate)</div>
                    <div className="text-text-muted mt-1">Uttar Pradesh Board of High School and Intermediate Education</div>
                  </div>
                  <div className="relative pl-6 border-l border-border">
                    <div className="absolute w-3 h-3 bg-surface-hover rounded-full -left-[6.5px] top-1.5"></div>
                    <div className="font-medium text-text-strong text-lg">10th (High School)</div>
                    <div className="text-text-muted mt-1">Uttar Pradesh Board of High School and Intermediate Education</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* 6. Certificates */}
        <section id="certificates" className="scroll-mt-32">
          <FadeIn>
            <div className="bg-gradient-to-r from-[#111] to-[#0a0a0a] border border-border rounded-3xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                    <Award className="w-8 h-8 text-blue-500" />
                    Certifications
                  </h2>
                  <p className="text-text-muted mb-8">
                    Validating my knowledge through structured learning paths and industry-recognized certifications.
                  </p>
                  <div className="space-y-4">
                    {[
                      { name: 'Foundation of Cyber Security', issuer: 'Coursera', date: 'Dec 2025', link: 'https://www.coursera.org/account/accomplishments/verify/5ECCMXEOTFCV' },
                      { name: 'AI Tools Workshop', issuer: 'Be10x', date: 'Feb 2026', link: 'https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09971030545' },
                      { name: 'Phase 1.1 : AI Fundamentals & Ecosystem Mastery C10', issuer: 'House Of Edtech', date: 'Feb 2026', link: 'https://app.aicareeraccelerator.in/certificate/GQfPw64J5b6yqBW' }
                    ].map((cert, i) => (
                      <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-bg border border-border group hover:border-blue-500/50 transition-colors">
                        <div>
                          <div className="font-medium text-text-strong">{cert.name}</div>
                          <div className="text-sm text-text-muted">{cert.issuer}</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-sm font-mono text-text-muted">{cert.date}</div>
                          {cert.link && (
                            <a 
                              href={cert.link} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-surface hover:bg-surface-hover rounded-lg text-blue-400"
                              title="View Certificate"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="w-full md:w-1/3 flex justify-center">
                  <div className="relative w-48 h-48">
                    <div className="absolute inset-0 border-2 border-dashed border-border rounded-full animate-[spin_20s_linear_infinite]"></div>
                    <div className="absolute inset-4 border-2 border-blue-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Award className="w-16 h-16 text-blue-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* 7. Blog / Learning Journey */}
        <section id="journey" className="scroll-mt-32">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
                <BookOpen className="w-8 h-8 text-blue-500" />
                Learning Journey
              </h2>
              <p className="text-text-muted max-w-2xl mx-auto">
                I believe in building in public. I regularly share my insights, experiments, and progress as I navigate the world of AI.
              </p>
            </div>
            
            <div className="max-w-3xl mx-auto bg-surface border border-border rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-bg border border-border rounded-full flex items-center justify-center mx-auto mb-6">
                <Linkedin className="w-8 h-8 text-[#0A66C2]" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Follow my updates on LinkedIn</h3>
              <p className="text-text-muted mb-8">
                I post weekly about new AI tools I'm testing, prompt engineering techniques I've discovered, and automation workflows that save time. Join the conversation!
              </p>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A66C2] text-white font-medium rounded-lg hover:bg-[#004182] transition-colors"
              >
                Connect on LinkedIn <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </FadeIn>
        </section>

        {/* 8. Contact Section */}
        <section id="contact" className="scroll-mt-32">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl font-bold mb-6">Let's build something together.</h2>
                <p className="text-text-muted text-lg mb-8">
                  Whether you want to discuss AI trends, collaborate on a project, or just say hi, I'm always open to connecting with like-minded individuals.
                </p>
                <div className="space-y-4">
                  <a href="mailto:altaanqureshi756@gmail.com" className="flex items-center gap-4 text-text-muted hover:text-text-strong transition-colors p-4 rounded-xl bg-surface border border-border w-fit">
                    <Mail className="w-5 h-5 text-blue-500" />
                    <span>altaanqureshi756@gmail.com</span>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-text-muted hover:text-text-strong transition-colors p-4 rounded-xl bg-surface border border-border w-fit">
                    <Linkedin className="w-5 h-5 text-blue-500" />
                    <span>linkedin.com/in/altaan</span>
                  </a>
                </div>
              </div>
              <div className="bg-surface border border-border rounded-2xl p-8">
                <form className="space-y-4" onSubmit={handleContactSubmit}>
                  <div>
                    <label className="block text-sm font-medium text-text-muted mb-2">Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-bg border border-border rounded-lg px-4 py-3 text-text-strong focus:outline-none focus:border-blue-500 transition-colors" 
                      placeholder="John Doe" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-muted mb-2">Email</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-bg border border-border rounded-lg px-4 py-3 text-text-strong focus:outline-none focus:border-blue-500 transition-colors" 
                      placeholder="john@example.com" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-muted mb-2">Message</label>
                    <textarea 
                      rows={4} 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-bg border border-border rounded-lg px-4 py-3 text-text-strong focus:outline-none focus:border-blue-500 transition-colors resize-none" 
                      placeholder="How can we collaborate?"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    disabled={formStatus === 'submitting' || formStatus === 'success'}
                    className="w-full px-6 py-3 bg-inverted-bg text-inverted-text font-medium rounded-lg hover:bg-surface-hover transition-colors mt-4 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {formStatus === 'submitting' ? (
                      <><div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div> Sending...</>
                    ) : formStatus === 'success' ? (
                      'Message Sent!'
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              </div>
            </div>
          </FadeIn>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-text-muted text-sm">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Altaan. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-text-strong transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="hover:text-text-strong transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="mailto:altaanqureshi756@gmail.com" className="hover:text-text-strong transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
