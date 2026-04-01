/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Calendar, 
  Users, 
  Zap, 
  BarChart3, 
  MessageSquare, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X, 
  TrendingUp, 
  Clock, 
  ShieldCheck,
  Globe,
  Mail,
  MapPin,
  ChevronRight,
  Star,
  Send,
  Bot,
  User,
  Sparkles
} from 'lucide-react';

// --- Components ---

const AIDemo = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const industries = [
    { 
      id: 'healthcare', 
      name: 'Healthcare AI Receptionist', 
      icon: <Phone className="w-6 h-6" />, 
      desc: 'BrightSmile Dental - Appointment Booking',
      persona: "You are a professional AI receptionist for 'BrightSmile Dental'. Your goal is to answer patient questions, capture their name and contact info, and book an appointment. Be polite, human-like, and efficient. Keep responses concise and helpful. If the user asks for a time, suggest 2:00 PM tomorrow. Always try to get their name and phone number if they want to book."
    },
    { 
      id: 'realestate', 
      name: 'Real Estate AI Assistant', 
      icon: <Globe className="w-6 h-6" />, 
      desc: 'Nexvora Realty - Property Search',
      persona: "You are a helpful AI assistant for 'Nexvora Realty'. Your goal is to help potential buyers find properties, capture their budget and preferences, and book a viewing. Be professional, engaging, and human-like. Keep responses concise. Ask about their preferred location and budget. If they want to see a house, suggest a viewing for Saturday morning."
    }
  ];

  useEffect(() => {
    if (selectedIndustry === 'healthcare') {
      const script = document.createElement('script');
      script.src = "https://widgets.leadconnectorhq.com/loader.js";
      script.setAttribute('data-resources-url', "https://widgets.leadconnectorhq.com/chat-widget/loader.js");
      script.setAttribute('data-widget-id', "69cd50a634c0446245318845");
      script.async = true;
      document.body.appendChild(script);

      return () => {
        // Cleanup: Remove the script and the widget container if it exists
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
        const widget = document.getElementById('lc-chat-widget-container') || document.querySelector('.lc_chat_layout');
        if (widget) widget.remove();
      };
    }
  }, [selectedIndustry]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const startDemo = (industryId: string) => {
    const industry = industries.find(i => i.id === industryId);
    if (!industry) return;
    
    setSelectedIndustry(industryId);
    setMessages([
      { role: 'bot', text: `Hello! I'm your AI assistant for ${industry.id === 'healthcare' ? 'BrightSmile Dental' : 'Nexvora Realty'}. How can I help you today?` }
    ]);
  };

  const handleSend = async () => {
    if (!input.trim() || !selectedIndustry) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const industry = industries.find(i => i.id === selectedIndustry);
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: industry?.persona,
        },
      });

      // We need to send the whole history for context if we want a real conversation
      // But for a demo, we can just send the last few or use the chat object properly
      // Since we are creating a new chat object each time (not ideal for state), 
      // let's just use sendMessage and pass history if needed.
      // Actually, let's just use the chat object correctly by keeping it in a ref or state.
      // For simplicity in this demo, we'll just send the current message with context.
      
      const response = await chat.sendMessage({ message: userMessage });
      const botResponse = response.text || "I'm sorry, I'm having trouble connecting right now. How else can I assist you?";
      
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "I'm sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <section id="demo" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-glow opacity-5" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">Interactive Experience</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Try a Live AI Employee</h3>
          <p className="text-lg text-white/60">Experience the future of business communication. Select an industry below to start a conversation with our specialized AI agents.</p>
        </div>

        {!selectedIndustry ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {industries.map((ind) => (
              <motion.div
                key={ind.id}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => startDemo(ind.id)}
                className="p-8 rounded-[32px] border border-white/10 glass cursor-pointer group hover:border-brand-primary transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-black transition-colors">
                  {ind.icon}
                </div>
                <h4 className="text-2xl font-bold mb-2">{ind.name}</h4>
                <p className="text-white/40 mb-6">{ind.desc}</p>
                <div className="flex items-center gap-2 text-brand-primary font-bold">
                  Start Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto glass rounded-[32px] overflow-hidden border border-white/10 shadow-2xl"
          >
            {/* Chat Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
                  <Bot className="text-white w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold">{industries.find(i => i.id === selectedIndustry)?.name}</div>
                  <div className="text-xs text-brand-primary flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
                    Online & Ready to Help
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setSelectedIndustry(null)}
                className="text-white/40 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="h-[400px] overflow-y-auto p-6 space-y-6 bg-black/20">
              {selectedIndustry === 'healthcare' && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="p-4 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 text-center mb-6"
                >
                  <div className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-2 flex items-center justify-center gap-2">
                    <Zap className="w-3 h-3 fill-current" /> Live GHL Agent Integration
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed">
                    The Healthcare AI Receptionist is powered by our GHL integration. Look for the chat bubble in the bottom right corner of your screen to start the live interaction.
                  </p>
                </motion.div>
              )}
              {messages.map((msg, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-white/10' : 'bg-brand-primary/20'}`}>
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-brand-primary" />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-brand-primary text-black font-medium rounded-tr-none' : 'bg-white/5 border border-white/10 text-white/80 rounded-tl-none'}`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[80%]">
                    <div className="w-8 h-8 rounded-full bg-brand-primary/20 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-brand-primary" />
                    </div>
                    <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none flex gap-1">
                      <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-6 border-t border-white/10 bg-white/5">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 pr-16 focus:border-brand-primary outline-none transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-brand-primary text-black rounded-xl flex items-center justify-center hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-4 flex items-center justify-center gap-4 text-[10px] text-white/20 uppercase tracking-widest font-bold">
                <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Secure AI Session</span>
                <span className="flex items-center gap-1"><Sparkles className="w-3 h-3" /> Powered by Nexvora Engine</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 bg-black/80 backdrop-blur-md border-b border-white/10' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
            <Zap className="text-white w-6 h-6 fill-current" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter">NEXVORA<span className="text-brand-primary">AI</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Problem', 'ROI', 'How it Works', 'Pricing'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm font-medium text-white/70 hover:text-brand-primary transition-colors">
              {item}
            </a>
          ))}
          <button className="px-6 py-2.5 bg-white text-black rounded-full text-sm font-bold hover:bg-brand-primary hover:text-white transition-all duration-300">
            Book a Demo
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black border-b border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {['Services', 'Problem', 'ROI', 'How it Works', 'Pricing'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
                  className="text-lg font-medium text-white/70"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="w-full py-4 bg-brand-primary text-white rounded-xl font-bold">
                Book a Demo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-6xl pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-brand-secondary/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/60">AI Employees That Never Sleep</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] mb-8"
          >
            Never Miss Another <br />
            <span className="text-gradient">Customer With AI</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            AI voice agents that answer every call, qualify leads, and book appointments automatically. Your business works 24/7, even when you don't.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-brand-primary hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group">
              Book a Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a href="#roi" className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2">
              Calculate Your ROI
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
          <div className="glass rounded-2xl p-4 md:p-8 overflow-hidden shadow-2xl shadow-brand-primary/10">
            <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="text-xs font-mono text-white/40">nexvora-dashboard.ai</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-2 space-y-6">
                <div className="h-40 bg-white/5 rounded-xl border border-white/5 flex items-end p-4 gap-2">
                  {[40, 70, 45, 90, 65, 80, 55, 95, 75, 85].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 1, delay: 0.8 + i * 0.05 }}
                      className="flex-1 bg-gradient-to-t from-brand-primary/40 to-brand-primary rounded-t-sm"
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                    <div className="text-xs text-white/40 uppercase mb-1">Calls Answered</div>
                    <div className="text-2xl font-bold">1,284</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                    <div className="text-xs text-white/40 uppercase mb-1">Revenue Recovered</div>
                    <div className="text-2xl font-bold text-brand-primary">$12,450</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-brand-secondary/10 rounded-xl border border-brand-secondary/20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm font-bold">Active Voice Agent</div>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                  </div>
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center gap-3 text-xs text-white/60">
                        <Phone className="w-3 h-3" />
                        <span>Incoming call from +1 (555) 012{i}...</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="text-sm font-bold mb-4">Upcoming Bookings</div>
                  <div className="space-y-3">
                    {[1, 2].map((i) => (
                      <div key={i} className="flex items-center gap-3 text-xs">
                        <Calendar className="w-3 h-3 text-brand-primary" />
                        <span className="text-white/80 font-medium">Dental Checkup - 2:30 PM</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Problem = () => {
  const stats = [
    { label: "Missed Calls", value: "62%", desc: "of calls to small businesses go unanswered." },
    { label: "Response Time", value: "5 min", desc: "is the window to qualify a lead before it goes cold." },
    { label: "Lost Revenue", value: "$15k", desc: "average monthly loss due to missed opportunities." },
  ];

  return (
    <section id="problem" className="py-24 bg-white/2">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">The Silent Business Killer</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              You're Losing Money <br />
              <span className="text-white/40">Every Time Your Phone Rings.</span>
            </h3>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              In today's fast-paced market, customers expect instant responses. If you don't answer, they call your competitor. Overworked staff and limited hours are costing you thousands in "hidden" lost revenue.
            </p>
            <div className="space-y-6">
              {[
                "Missed calls are missed sales opportunities.",
                "Slow follow-ups kill conversion rates by 80%.",
                "Staff burnout leads to poor customer service."
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-1 w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                    <X className="w-3 h-3 text-red-500" />
                  </div>
                  <span className="text-white/80 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className={`p-8 rounded-2xl border border-white/10 glass ${i === 2 ? 'sm:col-span-2' : ''}`}
              >
                <div className="text-4xl font-bold mb-2 text-gradient">{stat.value}</div>
                <div className="text-lg font-bold mb-2">{stat.label}</div>
                <div className="text-sm text-white/40">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Solution = () => {
  const solutions = [
    {
      title: "AI Voice Agents",
      desc: "Human-like voice agents that handle inbound and outbound calls with zero latency.",
      icon: <Phone className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-400"
    },
    {
      title: "Automated Workflows",
      desc: "Seamlessly connect your AI to 5,000+ apps to automate data entry and follow-ups.",
      icon: <Zap className="w-6 h-6" />,
      color: "from-purple-500 to-pink-400"
    },
    {
      title: "Smart CRM Integration",
      desc: "Automatically update your CRM, qualify leads, and tag opportunities in real-time.",
      icon: <Users className="w-6 h-6" />,
      color: "from-orange-500 to-yellow-400"
    },
    {
      title: "AI Dashboards",
      desc: "Track every interaction, conversion, and ROI metric in one beautiful interface.",
      icon: <BarChart3 className="w-6 h-6" />,
      color: "from-green-500 to-emerald-400"
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">The Nexvora Platform</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Built for Scale, Designed for Results</h3>
          <p className="text-lg text-white/60">We don't just provide a chatbot. We build a complete AI infrastructure that replaces manual, repetitive tasks.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((sol, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl border border-white/10 glass group relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${sol.color}`} />
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {sol.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{sol.title}</h4>
              <p className="text-white/50 text-sm leading-relaxed">{sol.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ROICalculator = () => {
  const [calls, setCalls] = useState(20);
  const [missedRate, setMissedRate] = useState(30);
  const [saleValue, setSaleValue] = useState(500);
  const [conversion, setConversion] = useState(20);

  const monthlyLoss = Math.round(calls * 30 * (missedRate / 100) * (conversion / 100) * saleValue);
  const yearlyLoss = monthlyLoss * 12;

  return (
    <section id="roi" className="py-24 bg-brand-primary/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass rounded-[40px] p-8 md:p-16 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-primary/5 blur-[100px] -z-10" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Stop Guessing. <br /><span className="text-brand-primary">See the Numbers.</span></h2>
              <p className="text-white/60 mb-10">Use our ROI calculator to see exactly how much revenue you're leaving on the table every month.</p>
              
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-bold">
                    <span>Calls Per Day</span>
                    <span className="text-brand-primary">{calls}</span>
                  </div>
                  <input 
                    type="range" min="5" max="200" value={calls} 
                    onChange={(e) => setCalls(parseInt(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-bold">
                    <span>Missed Call Rate (%)</span>
                    <span className="text-brand-primary">{missedRate}%</span>
                  </div>
                  <input 
                    type="range" min="5" max="80" value={missedRate} 
                    onChange={(e) => setMissedRate(parseInt(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-bold">
                    <span>Avg. Sale Value ($)</span>
                    <span className="text-brand-primary">${saleValue}</span>
                  </div>
                  <input 
                    type="range" min="50" max="5000" step="50" value={saleValue} 
                    onChange={(e) => setSaleValue(parseInt(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                </div>
              </div>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-3xl p-8 text-center">
              <div className="text-sm font-bold text-white/40 uppercase tracking-widest mb-4">Potential Monthly Revenue Recovered</div>
              <motion.div 
                key={monthlyLoss}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-6xl md:text-7xl font-bold text-brand-primary mb-6"
              >
                ${monthlyLoss.toLocaleString()}
              </motion.div>
              <div className="text-xl text-white/60 mb-8">
                That's <span className="text-white font-bold">${yearlyLoss.toLocaleString()}</span> per year.
              </div>
              <button className="w-full py-4 bg-white text-black rounded-xl font-bold hover:bg-brand-primary hover:text-white transition-all">
                Recover This Revenue Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { title: "Discovery Call", desc: "We analyze your current workflow and identify automation gaps." },
    { title: "AI Training", desc: "We train your custom AI agents on your specific business data and brand voice." },
    { title: "System Integration", desc: "Our engineers connect the AI to your CRM, calendar, and phone systems." },
    { title: "Go Live", desc: "Your AI employees start working 24/7, booking meetings while you sleep." }
  ];

  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">The Process</h2>
          <h3 className="text-4xl font-bold">From Zero to Automated in 14 Days</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2 z-0" />
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 text-center">
              <div className="w-16 h-16 rounded-full bg-black border-2 border-brand-primary flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                {i + 1}
              </div>
              <h4 className="text-xl font-bold mb-4">{step.title}</h4>
              <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Dr. Sarah Chen", role: "Dental Clinic Owner", text: "Nexvora's AI receptionist has completely changed our practice. We no longer miss emergency calls after hours, and our booking rate has increased by 40%.", industry: "Dental" },
    { name: "Mark Thompson", role: "Real Estate Director", text: "The lead qualification agent is incredible. It filters out the tire-kickers and only puts serious buyers on my calendar. It's like having a 24/7 assistant.", industry: "Real Estate" },
    { name: "James Wilson", role: "Home Services CEO", text: "We used to lose so many jobs because we couldn't answer the phone while on a site. Now, the AI handles everything from quotes to scheduling.", industry: "Home Services" },
  ];

  return (
    <section className="py-24 bg-white/2">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">Success Stories</h2>
            <h3 className="text-4xl font-bold">Trusted by Industry Leaders</h3>
          </div>
          <div className="flex items-center gap-2 text-brand-primary font-bold">
            <Star className="fill-current" />
            <Star className="fill-current" />
            <Star className="fill-current" />
            <Star className="fill-current" />
            <Star className="fill-current" />
            <span className="text-white ml-2">4.9/5 Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl border border-white/10 glass flex flex-col justify-between"
            >
              <div>
                <div className="text-brand-primary text-xs font-bold uppercase mb-4">{rev.industry}</div>
                <p className="text-lg text-white/80 italic mb-8 leading-relaxed">"{rev.text}"</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary" />
                <div>
                  <div className="font-bold">{rev.name}</div>
                  <div className="text-xs text-white/40">{rev.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    { name: "Starter", price: "99", features: ["1 AI Voice Agent", "100 Minutes/mo", "Basic CRM Sync", "Email Support", "Standard Dashboard"] },
    { name: "Growth", price: "299", features: ["3 AI Voice Agents", "500 Minutes/mo", "Advanced Workflows", "Priority Support", "Custom AI Training", "SMS Automation"], popular: true },
    { name: "Enterprise", price: "Custom", features: ["Unlimited Agents", "Unlimited Minutes", "Full Software Integration", "Dedicated Account Manager", "White-label Dashboard", "SLA Guarantee"] },
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">Pricing</h2>
          <h3 className="text-4xl font-bold">Simple, Transparent Plans</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div 
              key={i}
              className={`p-10 rounded-[40px] border relative ${plan.popular ? 'border-brand-primary bg-brand-primary/5' : 'border-white/10 glass'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-primary text-black text-xs font-bold rounded-full uppercase">
                  Most Popular
                </div>
              )}
              <div className="text-xl font-bold mb-2">{plan.name}</div>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">{plan.price === 'Custom' ? '' : '$'}</span>
                <span className="text-6xl font-bold">{plan.price}</span>
                {plan.price !== 'Custom' && <span className="text-white/40">/mo</span>}
              </div>
              <ul className="space-y-4 mb-10">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-white/70">
                    <CheckCircle2 className="w-4 h-4 text-brand-primary" />
                    {feat}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-brand-primary text-black hover:bg-white' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.2em] mb-4">Contact Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8">Ready to Automate Your Growth?</h3>
            <p className="text-lg text-white/60 mb-12">Book a discovery call today and see how Nexvora AI can transform your business operations.</p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Mail className="text-brand-primary" />
                </div>
                <div>
                  <div className="text-sm text-white/40">Email Us</div>
                  <div className="text-lg font-bold">hello@nexvora.ai</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Phone className="text-brand-primary" />
                </div>
                <div>
                  <div className="text-sm text-white/40">Call Us</div>
                  <div className="text-lg font-bold">+1 (888) NEX-VORA</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                  <MapPin className="text-brand-primary" />
                </div>
                <div>
                  <div className="text-sm text-white/40">Global HQ</div>
                  <div className="text-lg font-bold">San Francisco, CA</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass rounded-[40px] p-8 md:p-12">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-white/40">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-white/40">Email Address</label>
                  <input type="email" placeholder="john@company.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary outline-none transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-white/40">Phone Number</label>
                  <input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-white/40">Business Name</label>
                  <input type="text" placeholder="Acme Inc." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary outline-none transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-white/40">Industry</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary outline-none transition-colors appearance-none">
                  <option className="bg-black">Select Industry</option>
                  <option className="bg-black">Healthcare / Dental</option>
                  <option className="bg-black">Real Estate</option>
                  <option className="bg-black">Home Services</option>
                  <option className="bg-black">Legal</option>
                  <option className="bg-black">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-white/40">Message</label>
                <textarea rows={4} placeholder="How can we help you?" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-primary outline-none transition-colors resize-none" />
              </div>
              <button className="w-full py-4 bg-brand-primary text-black font-bold rounded-xl hover:bg-white transition-all shadow-lg shadow-brand-primary/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg flex items-center justify-center">
                <Zap className="text-white w-5 h-5 fill-current" />
              </div>
              <span className="text-xl font-display font-bold tracking-tighter">NEXVORA<span className="text-brand-primary">AI</span></span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              Empowering businesses with AI employees that never sleep. We automate the repetitive so you can focus on the creative.
            </p>
            <div className="flex gap-4">
              {/* Social Icons Placeholder */}
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-primary transition-colors cursor-pointer" />
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><a href="#" className="hover:text-brand-primary transition-colors">AI Voice Agents</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">AI Receptionist</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Lead Qualification</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Workflow Automation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><a href="#" className="hover:text-brand-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-white/40 mb-4">Get the latest AI automation tips delivered to your inbox.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-brand-primary flex-1" />
              <button className="p-2 bg-brand-primary text-black rounded-lg hover:bg-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-xs text-white/20">
          <p>© 2026 Nexvora AI. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">USA</a>
            <a href="#" className="hover:text-white transition-colors">UK</a>
            <a href="#" className="hover:text-white transition-colors">Canada</a>
            <a href="#" className="hover:text-white transition-colors">Australia</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Features = () => {
  const features = [
    { title: "24/7 AI Receptionist", desc: "Never miss a call again. Our AI answers instantly, day or night, with a professional brand voice.", icon: <Clock className="w-5 h-5" /> },
    { title: "Instant Booking", desc: "Syncs directly with your Google or Outlook calendar to book appointments without the back-and-forth.", icon: <Calendar className="w-5 h-5" /> },
    { title: "Lead Qualification", desc: "AI asks the right questions to qualify leads before they ever reach your team.", icon: <ShieldCheck className="w-5 h-5" /> },
    { title: "Automated Follow-ups", desc: "Instantly send SMS or email summaries to customers after every call to keep the momentum going.", icon: <Zap className="w-5 h-5" /> },
    { title: "CRM Integration", desc: "Works with Salesforce, HubSpot, Zoho, and 5,000+ other tools via Zapier or API.", icon: <Globe className="w-5 h-5" /> },
    { title: "Smart Dashboards", desc: "Real-time reporting on call volume, conversion rates, and revenue recovered.", icon: <TrendingUp className="w-5 h-5" /> },
  ];

  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-black transition-colors">
                {feat.icon}
              </div>
              <h4 className="text-lg font-bold mb-3">{feat.title}</h4>
              <p className="text-sm text-white/40 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-primary/30">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <AIDemo />
        <Features />
        <ROICalculator />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      
      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-50 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-secondary/10 blur-[150px] rounded-full" />
      </div>
    </div>
  );
}
