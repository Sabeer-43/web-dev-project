import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  Code, 
  TrendingUp, 
  Cpu, 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink,
  ChevronDown,
  Layers,
  Zap,
  Target,
  Globe
} from 'lucide-react';

const MindsetCard = ({ title, icon: Icon, description, side }: { title: string, icon: any, description: string, side: 'left' | 'right' }) => (
  <motion.div 
    initial={{ opacity: 0, x: side === 'left' ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className={`flex flex-col ${side === 'left' ? 'items-start text-left' : 'items-end text-right'} p-8 glass-card rounded-3xl h-full justify-between group hover:bg-white/10 transition-colors duration-500`}
  >
    <div className={`p-4 rounded-2xl bg-gradient-to-br ${side === 'left' ? 'from-blue-500 to-indigo-600' : 'from-emerald-500 to-teal-600'} mb-6`}>
      <Icon size={32} className="text-white" />
    </div>
    <div>
      <h3 className="text-3xl font-display font-bold mb-4 tracking-tight">{title}</h3>
      <p className="text-gray-400 leading-relaxed text-lg">
        {description}
      </p>
    </div>
    <div className="mt-8 flex items-center gap-2 text-sm font-mono uppercase tracking-widest opacity-50 group-hover:opacity-100 transition-opacity">
      <span>Explore Strategy</span>
      <ArrowRight size={16} />
    </div>
  </motion.div>
);

const ProjectCard = ({ title, category, description, tags }: { title: string, category: string, description: string, tags: string[] }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="glass-card rounded-3xl overflow-hidden group"
  >
    <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 group-hover:scale-110 transition-transform duration-700">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent"></div>
      </div>
      <div className="absolute top-4 left-4">
        <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-mono uppercase tracking-wider border border-white/10">
          {category}
        </span>
      </div>
    </div>
    <div className="p-6">
      <h4 className="text-xl font-display font-bold mb-2">{title}</h4>
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="text-[10px] font-mono text-gray-500 uppercase tracking-tighter border border-gray-800 px-2 py-0.5 rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'business' | 'tech'>('business');

  return (
    <div className="min-h-screen font-sans selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-8 flex justify-between items-center mix-blend-difference">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-display font-bold tracking-tighter"
        >
          SABEER<span className="text-emerald-500">.</span>
        </motion.div>
        <div className="flex gap-8 text-sm font-mono uppercase tracking-widest">
          {['About', 'Mindset', 'Work', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-emerald-400 transition-colors">
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-600/20 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-7xl md:text-9xl font-display font-bold tracking-tighter leading-[0.9] mb-8">
              ARCHITECTING <br />
              <span className="text-gradient">THE FUTURE.</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Bridging the gap between visionary business strategy and cutting-edge technical execution.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 flex justify-center gap-6"
          >
            <button className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-emerald-500 hover:text-white transition-all duration-300 flex items-center gap-2 group">
              View Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white/5 transition-all">
              Contact Me
            </button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Mindset Section */}
      <section id="mindset" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-emerald-500 mb-4">Dual Perspective</h2>
          <h3 className="text-5xl font-display font-bold">The Core Mindsets</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <MindsetCard 
            side="left"
            title="Business Mindset"
            icon={Briefcase}
            description="Focused on scalability, market positioning, and sustainable growth. I view technology as a lever to solve real-world problems and create economic value. Strategy isn't just a plan; it's a dynamic response to market signals."
          />
          <MindsetCard 
            side="right"
            title="Tech Mindset"
            icon={Cpu}
            description="Obsessed with efficiency, clean architecture, and the art of the possible. I believe in building robust systems that are as elegant as they are functional. Code is the medium through which I translate complex ideas into reality."
          />
        </div>
      </section>

      {/* Values / Bento Grid */}
      <section className="py-32 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 glass-card p-10 rounded-3xl flex flex-col justify-between min-h-[300px]">
              <TrendingUp className="text-emerald-500 mb-6" size={40} />
              <div>
                <h4 className="text-3xl font-display font-bold mb-4">Strategic Scalability</h4>
                <p className="text-gray-400">Building for today, architecting for tomorrow. Every line of code and every business decision is evaluated for its long-term impact on growth and stability.</p>
              </div>
            </div>
            <div className="glass-card p-10 rounded-3xl bg-emerald-600/10 border-emerald-500/20">
              <Zap className="text-emerald-500 mb-6" size={40} />
              <h4 className="text-2xl font-display font-bold mb-4">Rapid Execution</h4>
              <p className="text-gray-400">Moving fast without breaking things. I prioritize high-velocity delivery through agile methodologies and automated workflows.</p>
            </div>
            <div className="glass-card p-10 rounded-3xl">
              <Target className="text-emerald-500 mb-6" size={40} />
              <h4 className="text-2xl font-display font-bold mb-4">User-Centric</h4>
              <p className="text-gray-400">Technology exists to serve people. My focus is always on the end-user experience and solving actual pain points.</p>
            </div>
            <div className="md:col-span-2 glass-card p-10 rounded-3xl flex items-center gap-10">
              <div className="hidden lg:block">
                <Globe size={80} className="text-white/10" />
              </div>
              <div>
                <h4 className="text-2xl font-display font-bold mb-2">Global Vision</h4>
                <p className="text-gray-400">Understanding global markets and distributed systems. I build solutions that transcend geographical boundaries.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="work" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-sm font-mono uppercase tracking-[0.3em] text-emerald-500 mb-4">Portfolio</h2>
            <h3 className="text-5xl font-display font-bold">Selected Works</h3>
          </div>
          <div className="hidden md:block">
            <button className="text-sm font-mono uppercase tracking-widest border-b border-white/20 pb-2 hover:border-emerald-500 transition-colors">
              View All Projects
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard 
            title="Nexus Analytics"
            category="Business Intelligence"
            description="A real-time data visualization platform for enterprise-level market analysis."
            tags={['React', 'D3.js', 'Node.js', 'PostgreSQL']}
          />
          <ProjectCard 
            title="Vanguard ERP"
            category="SaaS / FinTech"
            description="Streamlining resource planning for high-growth startups with automated financial reporting."
            tags={['TypeScript', 'Next.js', 'Prisma', 'AWS']}
          />
          <ProjectCard 
            title="Aether Protocol"
            category="Web3 / Tech"
            description="Decentralized identity management system focusing on privacy and security."
            tags={['Solidity', 'Ethers.js', 'React', 'IPFS']}
          />
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h3 className="text-6xl font-display font-bold mb-8 leading-tight">
                LET'S BUILD <br />
                SOMETHING <br />
                <span className="text-emerald-500">REMARKABLE.</span>
              </h3>
              <p className="text-gray-400 text-xl max-w-md mb-12">
                Whether you have a business challenge or a technical vision, I'm ready to help you execute.
              </p>
              <div className="flex gap-6">
                <a href="#" className="p-4 glass-card rounded-full hover:bg-emerald-500 transition-colors">
                  <Github size={24} />
                </a>
                <a href="#" className="p-4 glass-card rounded-full hover:bg-emerald-500 transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="p-4 glass-card rounded-full hover:bg-emerald-500 transition-colors">
                  <Mail size={24} />
                </a>
              </div>
            </div>
            
            <div className="glass-card p-10 rounded-3xl">
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-gray-500">Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-emerald-500 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-gray-500">Email</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-emerald-500 transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-gray-500">Subject</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-emerald-500 transition-colors appearance-none">
                    <option className="bg-[#0a0a0a]">Business Strategy</option>
                    <option className="bg-[#0a0a0a]">Technical Consulting</option>
                    <option className="bg-[#0a0a0a]">Full-Stack Development</option>
                    <option className="bg-[#0a0a0a]">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-gray-500">Message</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-emerald-500 transition-colors" placeholder="Tell me about your project..."></textarea>
                </div>
                <button className="w-full py-4 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </div>
          
          <div className="mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm font-mono uppercase tracking-widest">
            <div>© 2026 SABEER. ALL RIGHTS RESERVED.</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
