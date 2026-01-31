
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, MessageCircle, ShieldAlert, Target, Zap, Clock, Calendar, ChevronRight } from 'lucide-react';
import { STORES, CAMPAIGN_START } from './constants';
import { TimeLeft } from './types';

// --- Utility Components ---

const GlowButton: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className = '', onClick }) => (
  <button 
    onClick={onClick}
    className={`group relative px-8 py-4 bg-[#22FF2F] text-black font-extrabold uppercase tracking-widest transition-all duration-300 hover:scale-105 hover:bg-[#00FF9A] shadow-[0_0_20px_rgba(34,255,47,0.5)] hover:shadow-[0_0_40px_rgba(34,255,47,0.8)] ${className}`}
  >
    <span className="relative z-10 flex items-center justify-center gap-2">
      {children}
    </span>
    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
  </button>
);

const SectionTitle: React.FC<{ children: React.ReactNode; subtitle?: string }> = ({ children, subtitle }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-white"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-4 text-[#22FF2F] font-mono uppercase tracking-[0.2em] text-sm max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

// --- Page Sections ---

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md border-b border-[#22FF2F]/20 py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Target className="text-[#22FF2F]" size={24} />
          <span className="font-black italic text-xl tracking-tighter text-white">OPERAÇÃO <span className="text-[#22FF2F]">PREÇOS BAIXOS</span></span>
        </div>
        <div className="hidden md:flex gap-8 text-xs font-mono uppercase tracking-widest text-gray-400">
          <a href="#about" className="hover:text-[#22FF2F] transition-colors">Sobre</a>
          <a href="#stores" className="hover:text-[#22FF2F] transition-colors">Lojas</a>
          <a href="#details" className="hover:text-[#22FF2F] transition-colors">Cronograma</a>
        </div>
      </div>
    </nav>
  );
};

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = CAMPAIGN_START.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-32">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0B1F14] to-[#050505]"></div>
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #22FF2F 0%, transparent 70%)' }}></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            boxShadow: [
              "0 0 10px rgba(34, 255, 47, 0.2)",
              "0 0 30px rgba(34, 255, 47, 0.6)",
              "0 0 10px rgba(34, 255, 47, 0.2)"
            ]
          }}
          transition={{ 
            opacity: { duration: 0.8 },
            scale: { duration: 0.8 },
            boxShadow: { 
              duration: 2.5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }
          }}
          className="inline-flex items-center gap-3 px-8 py-3 border border-[#22FF2F]/60 bg-[#22FF2F]/15 rounded-full mb-10"
        >
          <Zap size={18} className="text-[#22FF2F]" />
          <span className="text-xs md:text-sm font-mono font-black uppercase tracking-[0.4em] text-[#22FF2F]">Missão Tática Iniciada</span>
        </motion.div>

        {/* Key Visual Image Replace the H1 Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
          className="w-full max-w-4xl mx-auto mb-8 relative px-4"
        >
          <img 
            src="https://i.ibb.co/8gZy7CdS/HEADER.png" 
            alt="Operação Preços Baixos" 
            className="w-full h-auto drop-shadow-[0_0_50px_rgba(34,255,47,0.3)] select-none pointer-events-none"
          />
          {/* Subtle glow effect behind the image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-[#22FF2F]/5 blur-[100px] -z-10 rounded-full"></div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-lg md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto font-light"
        >
          Os preços mais agressivos do ano em Saltos del Guairá. 
          Prepare-se para o ataque.
        </motion.p>

        {/* Countdown */}
        <div className="grid grid-cols-4 gap-4 md:gap-8 max-w-2xl mx-auto mb-16">
          {[
            { label: 'Dias', value: timeLeft.days },
            { label: 'Horas', value: timeLeft.hours },
            { label: 'Min', value: timeLeft.minutes },
            { label: 'Seg', value: timeLeft.seconds },
          ].map((unit, i) => (
            <motion.div 
              key={unit.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="bg-black/40 backdrop-blur-xl border border-[#22FF2F]/20 p-4 md:p-6 rounded-lg shadow-2xl relative group"
            >
              <div className="text-3xl md:text-5xl font-black text-[#22FF2F] font-mono">{unit.value.toString().padStart(2, '0')}</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-2">{unit.label}</div>
              <div className="absolute inset-0 border-2 border-[#22FF2F] opacity-0 group-hover:opacity-100 transition-opacity rounded-lg pointer-events-none"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mb-12"
        >
          <GlowButton onClick={() => document.getElementById('about')?.scrollIntoView()}>
            Ver lojas participantes <ChevronRight size={18} />
          </GlowButton>
        </motion.div>
      </div>

      {/* Decorative rays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] pointer-events-none opacity-20">
        <div className="w-full h-full bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,#22FF2F_5deg,transparent_10deg)] animate-[spin_60s_linear_infinite]"></div>
      </div>
    </section>
  );
};

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#0a110d]">
      {/* Brightened Moving tape pattern top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden h-16 pointer-events-none">
        <div className="tape-pattern w-[200%] h-full flex items-center animate-[scroll_20s_linear_infinite] transition-all duration-700">
           {Array.from({length: 20}).map((_, i) => (
             <span key={i} className="text-white font-black text-2xl px-10 italic">DESCONTOS</span>
           ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center pt-24">
        <SectionTitle subtitle="Dossiê de Missão">Uma união total</SectionTitle>
        <p className="text-xl md:text-2xl text-white leading-relaxed mb-12 drop-shadow-sm">
          Pela primeira vez em Saltos del Guairá, as maiores marcas se uniram sob um único comando tático. 
          A <span className="text-[#22FF2F] font-bold">OPERAÇÃO PREÇOS BAIXOS</span> é um ataque coordenado contra os preços altos, 
          trazendo ofertas que desafiam a lógica e redefinem o conceito de economia.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <ShieldAlert />, title: "Preços Bloqueados", desc: "Acordos exclusivos de preço mínimo garantido." },
            { icon: <Target />, title: "Alvos Selecionados", desc: "Os produtos mais desejados com maior redução." },
            { icon: <Zap />, title: "Ação Imediata", desc: "Estoque limitado por tempo extremamente curto." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 border border-[#22FF2F]/30 bg-[#0B1F14] rounded-2xl shadow-[0_10px_30px_rgba(34,255,47,0.1)]"
            >
              <div className="text-[#22FF2F] mb-4 flex justify-center drop-shadow-[0_0_8px_rgba(34,255,47,0.5)]">{item.icon}</div>
              <h3 className="text-lg font-bold uppercase mb-2 text-white">{item.title}</h3>
              <p className="text-sm text-gray-300">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Brightened Moving tape pattern bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden h-16 pointer-events-none">
        <div className="tape-pattern w-[200%] h-full flex items-center animate-[scroll-reverse_25s_linear_infinite]">
           {Array.from({length: 20}).map((_, i) => (
             <span key={i} className="text-white font-black text-2xl px-10 italic">OFERTAS ÚNICAS</span>
           ))}
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};

const Impact: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#0a110d] to-[#0B1F14] border-y border-[#22FF2F]/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1">
            <h2 className="text-7xl md:text-9xl font-black italic text-white tracking-tighter leading-none mb-4">
              ATÉ <br />
              <motion.span 
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-[#22FF2F] drop-shadow-[0_0_30px_rgba(34,255,47,0.6)]"
              >
                70% OFF
              </motion.span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl font-mono uppercase tracking-widest">Agressividade máxima em cada setor.</p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center md:justify-end">
            {[50, 60, 30].map((val, i) => (
              <motion.div 
                key={val}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-[#22FF2F] flex flex-col items-center justify-center bg-black/40 backdrop-blur-md group hover:bg-[#22FF2F] transition-all duration-500 hover:shadow-[0_0_40px_rgba(34,255,47,0.4)]"
              >
                <span className="text-3xl md:text-4xl font-black text-[#22FF2F] group-hover:text-black transition-colors">{val}%</span>
                <span className="text-[10px] text-gray-500 uppercase group-hover:text-black font-bold tracking-tighter">DESCONTO</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Stores: React.FC = () => {
  return (
    <section id="stores" className="py-24 bg-[#050505] px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Empresas unidas na maior operação de descontos da cidade.">Lojas Participantes</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STORES.map((store) => (
            <motion.div 
              key={store.id}
              whileHover={{ 
                scale: 1.05, 
                rotateZ: 1,
                rotateX: 2,
                rotateY: 2,
                boxShadow: "0 0 40px rgba(34, 255, 47, 0.25)"
              }}
              className="group relative bg-[#0B1F14]/30 border border-[#22FF2F]/10 p-6 rounded-xl transition-all duration-300 hover:border-[#22FF2F] z-10"
            >
              <div className="relative mb-6 overflow-hidden rounded-lg aspect-square">
                <img 
                  src={store.logo} 
                  alt={store.name} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#22FF2F]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#22FF2F] transition-colors uppercase tracking-tight">{store.name}</h3>
              <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mb-6">{store.category}</p>
              
              <div className="flex gap-6 mt-auto">
                <a 
                  href={`https://instagram.com/${store.instagram}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-white hover:text-[#22FF2F] transition-all hover:scale-125 hover:drop-shadow-[0_0_8px_rgba(34,255,47,0.8)]"
                  title="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href={`https://wa.me/${store.whatsapp}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-white hover:text-[#22FF2F] transition-all hover:scale-125 hover:drop-shadow-[0_0_8px_rgba(34,255,47,0.8)]"
                  title="WhatsApp"
                >
                  <MessageCircle size={20} />
                </a>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute top-2 right-2 w-full h-[1px] bg-[#22FF2F]"></div>
                <div className="absolute top-2 right-2 h-full w-[1px] bg-[#22FF2F]"></div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#22FF2F] font-mono uppercase tracking-[0.3em] text-sm animate-pulse"
          >
            Clique e fale direto com a loja.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

const Details: React.FC = () => {
  return (
    <section id="details" className="py-24 bg-[#0B1F14]/20 border-t border-[#22FF2F]/10 relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <SectionTitle subtitle="Janela de Operação">Cronograma Oficial</SectionTitle>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          <div className="text-center">
            <Calendar className="mx-auto mb-4 text-[#22FF2F]" size={40} />
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500 font-mono mb-2">Início</p>
            <h4 className="text-4xl md:text-5xl font-black text-white italic">01/03/2026</h4>
          </div>
          <div className="hidden md:block h-px w-24 bg-[#22FF2F]/40 relative">
             <div className="absolute -top-1 right-0 w-2 h-2 rounded-full bg-[#22FF2F] animate-ping"></div>
          </div>
          <div className="text-center">
            <Clock className="mx-auto mb-4 text-[#22FF2F]" size={40} />
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500 font-mono mb-2">Término</p>
            <h4 className="text-4xl md:text-5xl font-black text-white italic">12/04/2026</h4>
          </div>
        </div>
        <p className="mt-12 text-2xl font-black uppercase text-[#22FF2F] italic tracking-widest animate-pulse">
          NÃO FIQUE DE FORA!
        </p>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="border border-[#22FF2F]/30 bg-[#0B1F14]/20 p-12 md:p-24 rounded-3xl relative">
          <div className="absolute inset-0 bg-gradient-to-t from-[#22FF2F]/5 to-transparent pointer-events-none"></div>
          <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter text-white mb-8">
            É AGORA OU PAGA <br />
            <span className="text-[#22FF2F]">MAIS CARO DEPOIS.</span>
          </h2>
          <GlowButton className="mx-auto">
            ENTRAR NA OPERAÇÃO
          </GlowButton>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Target className="text-[#22FF2F]" size={20} />
            <span className="font-black italic text-lg tracking-tighter text-white">OPERAÇÃO <span className="text-[#22FF2F]">PREÇOS BAIXOS</span></span>
          </div>
          <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">
            © 2026 Missão Saltos del Guairá. Todos os direitos reservados.
          </div>
          <div className="flex gap-6">
            <Instagram size={20} className="text-gray-500 hover:text-[#22FF2F] cursor-pointer transition-colors" />
            <MessageCircle size={20} className="text-gray-500 hover:text-[#22FF2F] cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-[#050505] min-h-screen selection:bg-[#22FF2F] selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Impact />
      <Stores />
      <Details />
      <Footer />
    </div>
  );
}
