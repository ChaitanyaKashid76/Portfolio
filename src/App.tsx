/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Github, Linkedin, Mail, Shield, Terminal, ExternalLink, FileText, MapPin, Code2, Cpu, Zap, Send, CheckCircle2, AlertCircle, BookOpen, Award, MessageCircle, Menu, X } from "lucide-react";
import React, { useState, useEffect } from "react";

const PROJECTS = [
  {
    title: "ScanBit",
    description: "SaaS-based digital interaction platform for sharing menus, catalogs, and portfolios via QR codes. Features real-time content management and analytics.",
    tech: "MERN Stack, QR Engine, Analytics",
    type: "SAAS-PLATFORM",
    link: "https://scanbit.in/",
  },
  {
    title: "Fitness Tracker",
    description: "Real-time health telemetry and workout analytics. High-performance data visualization for personal health.",
    tech: "MERN Stack, Recharts",
    type: "HEALTH-TECH",
    link: "#",
  },
];

const SECURITY_RISKS = [
  { id: "M1", title: "Improper Platform Usage", desc: "Abuse of Android features and permissions." },
  { id: "M2", title: "Insecure Data Storage", desc: "Vulnerabilities in local data persistence." },
  { id: "M3", title: "Insecure Communication", desc: "Lack of TLS or improper certificate validation." },
  { id: "M4", title: "Insecure Authentication", desc: "Weak session management or credential storage." },
  { id: "M5", title: "Insufficient Cryptography", desc: "Use of broken or weak encryption algorithms." },
];

export default function App() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error', msg: string }>({ type: 'idle', msg: '' });

  const [copied, setCopied] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const copyEmail = () => {
    navigator.clipboard.writeText("chaitanyarkashid@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading', msg: 'Transmitting data...' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      const contentType = response.headers.get('content-type');
      const text = await response.text();
      
      if (!text) {
        throw new Error(`Server returned an empty response (Status: ${response.status})`);
      }

      let data;
      if (contentType && contentType.includes('application/json')) {
        try {
          data = JSON.parse(text);
        } catch (e) {
          throw new Error('Server returned invalid JSON: ' + text.substring(0, 100));
        }
      } else {
        throw new Error('Server returned non-JSON response: ' + text.substring(0, 100));
      }

      if (response.ok) {
        setStatus({ type: 'success', msg: data.message || 'Message beamed successfully!' });
        setFormState({ name: "", email: "", message: "" });
      } else {
        throw new Error(data.error || `Transmission failed (Status: ${response.status})`);
      }
    } catch (error) {
      setStatus({ type: 'error', msg: error instanceof Error ? error.message : 'System failure' });
    }
  };

  return (
    <div className="min-h-screen selection:bg-accent selection:text-bg font-sans bg-bg text-white overflow-x-hidden">
      {/* Futuristic Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="atmosphere absolute inset-0" />
        <div className="scanline" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-morphism border-x-0 border-t-0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 relative z-50"
          >
            <div className="w-8 h-8 bg-accent rounded-sm rotate-45 flex items-center justify-center">
              <Cpu size={16} className="text-bg -rotate-45" />
            </div>
            <span className="font-mono font-black text-xl tracking-tighter text-glow">C.K</span>
          </motion.div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-10 text-[10px] font-mono uppercase tracking-[0.3em]">
            {['About', 'Education', 'Projects', 'Security', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-accent transition-all relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-300 shadow-[0_0_8px_var(--color-accent)]" />
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden relative z-50 p-2 text-accent"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="fixed inset-0 bg-bg/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 md:hidden"
              >
                {['About', 'Education', 'Projects', 'Security', 'Contact'].map((item, i) => (
                  <motion.a
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl font-black uppercase tracking-widest hover:text-accent transition-all"
                  >
                    {item}
                  </motion.a>
                ))}
                <div className="flex gap-6 mt-8">
                  <a href="https://github.com/ChaitanyaKashid76" target="_blank" rel="noopener noreferrer" className="text-accent"><Github size={24} /></a>
                  <a href="https://www.linkedin.com/in/chaitanya-kashid-866a9b229/" target="_blank" rel="noopener noreferrer" className="text-accent"><Linkedin size={24} /></a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 space-y-24 md:space-y-40">
        {/* Hero Section */}
        <section className="min-h-[70vh] flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 glass-morphism rounded-full text-[9px] md:text-[10px] font-mono uppercase tracking-widest text-accent max-w-full overflow-hidden">
              <Zap size={12} className="animate-pulse shrink-0" />
              <span className="truncate">System Online // MCA Pune // Security Researcher</span>
            </div>
            
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black leading-[0.85] tracking-tighter uppercase italic">
              Chaitanya <br />
              <span className="text-transparent border-text stroke-accent" style={{ WebkitTextStroke: '1px var(--color-accent)' }}>Kashid</span>
            </h1>

            <div className="flex flex-wrap gap-4 md:gap-8 items-center text-base md:text-xl font-mono text-white/50">
              <span className="flex items-center gap-2 md:gap-3"><Terminal size={18} className="text-accent" /> Full-Stack Dev</span>
              <span className="flex items-center gap-2 md:gap-3"><Shield size={18} className="text-accent" /> Bug Hunter</span>
              <span className="flex items-center gap-2 md:gap-3"><MapPin size={18} className="text-accent" /> Pune, IN</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-6">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-accent text-bg font-black uppercase tracking-widest text-xs rounded-none shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] transition-all w-full sm:w-auto"
              >
                Initiate Protocol
              </motion.button>
              <div className="flex gap-3 justify-center sm:justify-start">
                <a href="https://github.com/ChaitanyaKashid76" target="_blank" rel="noopener noreferrer" className="w-12 h-12 glass-morphism flex items-center justify-center hover:text-accent transition-all"><Github size={20} /></a>
                <a href="https://www.linkedin.com/in/chaitanya-kashid-866a9b229/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 glass-morphism flex items-center justify-center hover:text-accent transition-all"><Linkedin size={20} /></a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-accent/20 blur-3xl rounded-full" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="relative glass-morphism p-6 md:p-10 space-y-6 md:space-y-8"
            >
              <h2 className="text-xs font-mono uppercase tracking-[0.4em] text-accent">// Identity_Core</h2>
              <p className="text-lg md:text-2xl leading-relaxed font-light italic">
                "I am a Full-Stack Developer and Security Enthusiast currently pursuing my Master’s in Computer Applications (MCA) in Pune. My journey started in Sangli, where I developed Farama Tools to solve real-world agricultural challenges. Today, I focus on building scalable web applications using the MERN stack while researching the deep technicalities of Android Security."
              </p>
              <div className="flex items-center gap-4 text-[10px] font-mono text-white/40">
                <span className="w-8 md:w-12 h-[1px] bg-white/20" />
                TRANSITIONING FROM BCA SANGLI TO MCA PUNE
              </div>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Frontend', items: ['React', 'Next.js', 'Tailwind'] },
              { label: 'Backend', items: ['Node', 'Express', 'MongoDB'] },
              { label: 'Security', items: ['Bug Bounty', 'Android', 'RE'] },
              { label: 'Mobile', items: ['Android', 'Java', 'Kotlin'] },
            ].map((skill, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-morphism p-6 hover:border-accent/50 transition-all group"
              >
                <h3 className="text-[10px] font-mono uppercase text-accent mb-4 tracking-widest">{skill.label}</h3>
                <ul className="space-y-2 text-sm font-light text-white/60">
                  {skill.items.map(item => <li key={item} className="group-hover:text-white transition-colors">{item}</li>)}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="space-y-12 md:space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-4">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter">Academic_Log</h2>
            <p className="font-mono text-[9px] md:text-[10px] text-white/40 uppercase tracking-widest mb-2">Education // Certifications</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Academic Path */}
            <div className="space-y-8">
              <div className="flex items-center gap-3 text-accent">
                <BookOpen size={24} />
                <h3 className="text-xl font-bold uppercase tracking-wider">Academic_Path</h3>
              </div>
              
              <div className="space-y-8">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="glass-morphism p-6 relative group"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-accent opacity-20 group-hover:opacity-100 transition-all" />
                  <span className="text-[10px] font-mono text-accent mb-2 block">2024 — PRESENT</span>
                  <h4 className="text-lg font-bold">MCA (Master of Computer Applications)</h4>
                  <p className="text-sm text-white/60">Second Year // SPPU Pune</p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-morphism p-6 relative group"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-accent opacity-20 group-hover:opacity-100 transition-all" />
                  <span className="text-[10px] font-mono text-accent mb-2 block">2021 — 2024</span>
                  <h4 className="text-lg font-bold">BCA (Bachelor of Computer Applications)</h4>
                  <p className="text-sm text-white/60">Shivaji University Kolhapur</p>
                </motion.div>
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-8">
              <div className="flex items-center gap-3 text-accent">
                <Award size={24} />
                <h3 className="text-xl font-bold uppercase tracking-wider">Certifications</h3>
              </div>

              <div className="space-y-8">
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="glass-morphism p-6 border-l-0 border-r-2 border-r-accent/20 hover:border-r-accent transition-all text-right"
                >
                  <span className="text-[10px] font-mono text-accent mb-2 block">MICROSOFT EDUNET</span>
                  <h4 className="text-lg font-bold uppercase">MERN Stack Development</h4>
                  <p className="text-sm text-white/60">Full-Stack Web Specialization</p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-morphism p-6 border-l-0 border-r-2 border-r-accent/20 hover:border-r-accent transition-all text-right"
                >
                  <span className="text-[10px] font-mono text-accent mb-2 block">GENERATION INDIA</span>
                  <h4 className="text-lg font-bold uppercase">Java Full Stack</h4>
                  <p className="text-sm text-white/60">Enterprise Application Development</p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-12 md:space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter">Project_Archive</h2>
            <p className="font-mono text-[9px] md:text-[10px] text-white/40 uppercase tracking-widest mb-2">Total_Deployments: 03</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {PROJECTS.map((project, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="glass-morphism p-8 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                  <Cpu size={40} className="text-accent" />
                </div>
                <span className="text-[9px] font-mono text-accent border border-accent/30 px-2 py-0.5 rounded-full mb-6 inline-block">
                  {project.type}
                </span>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-sm text-white/50 mb-8 leading-relaxed">{project.description}</p>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.split(', ').map(t => (
                      <span key={t} className="text-[9px] font-mono bg-white/5 px-2 py-1 rounded-sm">{t}</span>
                    ))}
                  </div>
                  <a href={project.link} className="flex items-center gap-2 text-[10px] font-mono uppercase text-accent hover:underline pt-4">
                    Access Repository <ExternalLink size={12} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Security / Research Section */}
        <section id="security" className="space-y-12 md:space-y-16">
          <div className="glass-morphism p-6 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 blur-[120px] -z-10" />
            
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="space-y-6 md:space-y-8">
                <div className="inline-flex items-center gap-3 text-accent">
                  <Shield size={28} md:size={32} />
                  <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">Security_Research</h2>
                </div>
                <div className="space-y-4 md:space-y-6">
                  <h3 className="text-xl md:text-2xl font-light leading-snug">
                    "Advanced Vulnerability Assessment in Modern Android Architectures"
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    My current research focuses on the evolving landscape of mobile security, specifically targeting the OWASP Top 10 Mobile Risks and developing proactive defense mechanisms against reverse engineering.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex items-center gap-2 text-[9px] md:text-[10px] font-mono text-accent">
                      <CheckCircle2 size={14} /> REVERSE ENGINEERING DEFENSE
                    </div>
                    <div className="flex items-center gap-2 text-[9px] md:text-[10px] font-mono text-accent">
                      <CheckCircle2 size={14} /> BUG BOUNTY HUNTING
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-mono uppercase text-white/30 tracking-widest mb-4">OWASP_MOBILE_TOP_5</p>
                {SECURITY_RISKS.map((risk, i) => (
                  <motion.div 
                    key={risk.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-morphism p-4 flex gap-6 items-center group hover:bg-white/5 transition-all"
                  >
                    <span className="text-accent font-mono text-xs">{risk.id}</span>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider">{risk.title}</h4>
                      <p className="text-[10px] text-white/40">{risk.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="space-y-12 md:space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter">Establish_Link</h2>
            <p className="font-mono text-[10px] md:text-xs text-white/40 uppercase tracking-[0.5em]">Direct Transmission Protocol</p>
          </div>

          <div className="grid md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-4 space-y-8 md:space-y-10">
              <div className="glass-morphism p-6 md:p-8 space-y-6">
                <h3 className="text-xs font-mono uppercase text-accent tracking-widest">// Comms_Channel</h3>
                <div className="space-y-4">
                  <button 
                    onClick={copyEmail}
                    className="flex items-center gap-4 text-sm font-mono hover:text-accent transition-all group w-full text-left"
                  >
                    <Mail size={18} className="text-accent group-hover:scale-110 transition-transform shrink-0" /> 
                    <span className="truncate">chaitanyarkashid@gmail.com</span>
                    {copied && <span className="text-[8px] text-green-400 animate-pulse shrink-0">COPIED!</span>}
                  </button>
                  <div className="flex items-center gap-4 text-sm font-mono text-white/50">
                    <MapPin size={18} className="text-accent shrink-0" /> Pune, Maharashtra
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between px-4 overflow-x-auto pb-2 gap-4">
                {SOCIAL_LINKS.map(social => (
                  <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-[9px] md:text-[10px] font-mono uppercase tracking-widest hover:text-accent transition-all whitespace-nowrap">{social.name}</a>
                ))}
              </div>
            </div>

            <div className="md:col-span-8">
              <form onSubmit={handleSubmit} className="glass-morphism p-6 md:p-10 space-y-6 md:space-y-8 relative overflow-hidden">
                <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] font-mono uppercase text-white/40 tracking-widest ml-1">Origin_Name</label>
                    <input 
                      required
                      type="text" 
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      placeholder="IDENTIFY YOURSELF" 
                      className="w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-accent transition-all font-mono text-xs uppercase tracking-widest"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-mono uppercase text-white/40 tracking-widest ml-1">Return_Address</label>
                    <input 
                      required
                      type="email" 
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      placeholder="EMAIL@PROTOCOL.COM" 
                      className="w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-accent transition-all font-mono text-xs uppercase tracking-widest"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-mono uppercase text-white/40 tracking-widest ml-1">Data_Payload</label>
                  <textarea 
                    required
                    rows={5} 
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    placeholder="ENTER YOUR MESSAGE..." 
                    className="w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-accent transition-all font-mono text-xs uppercase tracking-widest resize-none"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <AnimatePresence mode="wait">
                    {status.type !== 'idle' && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className={`flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest ${
                          status.type === 'success' ? 'text-green-400' : 
                          status.type === 'error' ? 'text-red-400' : 'text-accent'
                        }`}
                      >
                        {status.type === 'loading' && <Cpu size={14} className="animate-spin" />}
                        {status.type === 'success' && <CheckCircle2 size={14} />}
                        {status.type === 'error' && <AlertCircle size={14} />}
                        {status.msg}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={status.type === 'loading'}
                    type="submit"
                    className="px-8 md:px-12 py-4 bg-accent text-bg font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 disabled:opacity-50 w-full sm:w-auto"
                  >
                    Transmit <Send size={14} />
                  </motion.button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/918208951770"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 w-12 h-12 md:w-14 md:h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] transition-all"
      >
        <MessageCircle size={24} md:size={28} />
      </motion.a>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-40">
            <Cpu size={16} />
            <span className="font-mono text-[10px] uppercase tracking-[0.5em]">System_v4.0_Stable</span>
          </div>
          <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/30">
            © 2026 Chaitanya Kashid // Designed for the Future
          </p>
          <div className="flex gap-6 opacity-40">
            <a href="https://github.com/ChaitanyaKashid76" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-all"><Github size={16} /></a>
            <a href="https://www.linkedin.com/in/chaitanya-kashid-866a9b229/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-all"><Linkedin size={16} /></a>
            <a href="https://wa.me/918208951770" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-all"><MessageCircle size={16} /></a>
            <a href="mailto:chaitanyarkashid@gmail.com" className="hover:text-accent transition-all"><Mail size={16} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const SOCIAL_LINKS = [
  { name: 'GitHub', url: 'https://github.com/ChaitanyaKashid76' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/chaitanya-kashid-866a9b229/' },
  { name: 'WhatsApp', url: 'https://wa.me/918208951770' },
  { name: 'Twitter', url: '#' }
];
