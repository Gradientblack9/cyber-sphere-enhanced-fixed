"use client"

import { NeuralBrain } from '@/components/neural-brain';
import { useLanguage } from '@/components/language-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, Lock, Search, Eye, Globe, Zap, Scale, Gavel,
  Handshake, ArrowRight, Activity, Terminal, Cpu, Fingerprint
} from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect, useRef, useCallback } from 'react';

function NeonButton({ children, href, variant = 'primary', className = '', onClick }: {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'outline';
  className?: string;
  onClick?: () => void;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute; border-radius:50%;
      background:radial-gradient(circle,rgba(0,212,255,0.7),transparent);
      width:80px; height:80px;
      left:${e.clientX - rect.left - 40}px;
      top:${e.clientY - rect.top - 40}px;
      animation: ripple-neon 0.6s linear forwards;
      pointer-events:none; z-index:10;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
    onClick?.();
  }, [onClick]);

  const baseClass = variant === 'primary'
    ? `relative overflow-hidden h-14 px-10 text-base font-bold rounded-full transition-all duration-200
       bg-cyan-500 text-black border border-cyan-400
       hover:bg-cyan-400 hover:scale-105
       active:scale-95 active:brightness-150
       shadow-[0_0_20px_rgba(0,212,255,0.4),0_0_60px_rgba(0,212,255,0.1)]
       hover:shadow-[0_0_35px_rgba(0,212,255,0.7),0_0_80px_rgba(0,212,255,0.2)]
       active:shadow-[0_0_50px_rgba(0,212,255,1),inset_0_0_20px_rgba(0,212,255,0.3)]`
    : `relative overflow-hidden h-14 px-10 text-base font-bold rounded-full transition-all duration-200
       bg-transparent text-cyan-400 border border-cyan-400/50
       hover:border-cyan-400 hover:text-cyan-300 hover:scale-105
       active:scale-95 active:brightness-150
       hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]
       active:shadow-[0_0_40px_rgba(0,212,255,0.8),inset_0_0_15px_rgba(0,212,255,0.15)]`;

  const inner = (
    <button ref={btnRef} className={`${baseClass} ${className}`} onClick={handleClick} style={{ cursor: 'none' }}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );

  if (href) return <Link href={href}>{inner}</Link>;
  return inner;
}

function CyberCard({ icon, title, desc, href, color }: {
  icon: React.ReactNode; title: string; desc: string; href: string; color: string;
}) {
  return (
    <Link href={href} className="group block">
      <div className={`
        relative p-8 h-full rounded-[2rem] border transition-all duration-500 overflow-hidden
        bg-[rgba(0,10,20,0.6)] border-white/5
        hover:border-cyan-400/40
        hover:-translate-y-2
        hover:shadow-[0_0_30px_rgba(0,212,255,0.1),0_25px_50px_rgba(0,0,0,0.4)]
        active:scale-[0.97]
      `}>
        {/* Top edge glow on hover */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {/* Corner accent */}
        <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-cyan-400/0 group-hover:border-cyan-400/60 transition-all duration-500" />
        <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-cyan-400/0 group-hover:border-cyan-400/60 transition-all duration-500" />

        <div className={`p-4 rounded-2xl bg-black/40 border border-white/5 w-fit mb-8 ${color} group-hover:rotate-6 group-hover:scale-110 transition-all duration-500`}>
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-3 font-mono group-hover:text-cyan-400 transition-colors duration-300">{title}</h3>
        <p className="text-sm text-white/40 leading-relaxed">{desc}</p>
        <div className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase text-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
          Deploy Instance <ArrowRight className="h-3 w-3" />
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const { t } = useLanguage();
  const [feed, setFeed] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const events = [
      "Node Delta-7 verified in Mumbai.",
      "Blocked suspicious redirect from anonymous origin.",
      "Neural weights updated for Deepfake Detection Engine.",
      "SDG-16 Justice Index: Improved regional stability.",
      "Identity scan complete: User Node 8821 secured.",
      "Enterprise firewall sync'd with Global Mesh.",
      "Threat neutralized: CVE-2024-X on public node.",
      "Anomaly detected: Port 443 scan blocked.",
      "AI model confidence: 99.7% — threat classified.",
    ];
    const interval = setInterval(() => {
      setFeed(prev => [events[Math.floor(Math.random() * events.length)], ...prev.slice(0, 4)]);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: <Search className="h-6 w-6" />, title: t('tools.fakeMessage'), desc: "Proprietary AI linguists detecting phishing and synthetic fraud.", href: "/tools/fake-message", color: "text-blue-400" },
    { icon: <Globe className="h-6 w-6" />, title: t('tools.linkScanner'), desc: "Real-time verification against global malicious databases.", href: "/tools/link-scanner", color: "text-red-400" },
    { icon: <Lock className="h-6 w-6" />, title: t('tools.passwordChecker'), desc: "Entropy analysis for military-grade credential hardening.", href: "/tools/password-checker", color: "text-green-400" },
    { icon: <Eye className="h-6 w-6" />, title: t('tools.deepfakeVerifier'), desc: "Multi-layered neural forensics for authenticating media.", href: "/tools/deepfake-verifier", color: "text-purple-400" },
  ];

  return (
    <div className="flex flex-col gap-0 overflow-x-hidden relative">

      {/* ── HERO ── */}
      <section className="relative min-h-[95vh] flex items-center py-20 overflow-hidden">
        {/* Atmospheric radial glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(ellipse, rgba(0,212,255,0.25) 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-10"
            style={{ background: 'radial-gradient(ellipse, rgba(123,47,255,0.5) 0%, transparent 70%)' }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full relative z-10">
          {/* Left copy */}
          <div className={`space-y-8 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-cyan-400 text-[10px] font-bold uppercase tracking-widest">
              <Activity className="h-3 w-3 animate-pulse" />
              {t('home.hero.badge')}
            </div>
            <h1 className="text-6xl md:text-7xl font-mono font-bold leading-[0.9] tracking-tighter">
              <span className="text-white/90">{t('home.hero.title1')}</span><br />
              <span className="text-cyan-400 neon-flicker" style={{
                textShadow: '0 0 20px rgba(0,212,255,0.8), 0 0 60px rgba(0,212,255,0.3)'
              }}>{t('home.hero.title2')}</span>
            </h1>
            <p className="text-lg text-white/40 max-w-lg leading-relaxed font-light">
              {t('home.hero.desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <NeonButton href="/tools" variant="primary">
                {t('home.hero.btn1')} <ArrowRight className="h-5 w-5" />
              </NeonButton>
              <NeonButton href="/dashboard" variant="outline">
                {t('home.hero.btn2')}
              </NeonButton>
            </div>
            {/* Mini stats */}
            <div className="flex gap-6 pt-4">
              {[['12.8M+','Scans'],['99.999%','Uptime'],['4.2M','Threats Blocked']].map(([val, label]) => (
                <div key={label} className="text-center">
                  <div className="text-xl font-mono font-bold text-cyan-400" style={{ textShadow: '0 0 10px rgba(0,212,255,0.5)' }}>{val}</div>
                  <div className="text-[9px] uppercase tracking-widest text-white/30">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Neural Brain */}
          <div className={`relative transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            <NeuralBrain />
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="border-y border-cyan-400/20 overflow-hidden whitespace-nowrap py-3"
        style={{ background: 'linear-gradient(90deg, rgba(0,212,255,0.05), rgba(0,212,255,0.1), rgba(0,212,255,0.05))' }}>
        <div className="flex animate-marquee gap-20">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-20 items-center">
              {[
                `${t('home.ticker.scans')}: 12.8M+`,
                `${t('home.ticker.threats')}: 4.2M`,
                `${t('home.ticker.uptime')}: 99.999%`,
                `${t('home.ticker.nodes')}: 2,400`,
              ].map((item, j) => (
                <div key={`${i}-${j}-${item}`} className="flex items-center gap-20">
                  <span className="text-cyan-400 text-[11px] font-mono font-bold uppercase tracking-[0.35em]"
                    style={{ textShadow: '0 0 8px rgba(0,212,255,0.6)' }}>
                    {item}
                  </span>
                  <span className="text-cyan-400/20 text-xs">◆</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── INTELLIGENCE GRID ── */}
      <section className="max-w-7xl mx-auto px-6 py-32 w-full grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4 space-y-6">
          <div className="h-12 w-12 rounded-2xl flex items-center justify-center border border-cyan-400/20 bg-cyan-400/5">
            <Terminal className="h-6 w-6 text-cyan-400" />
          </div>
          <h2 className="text-3xl font-mono font-bold" style={{ textShadow: '0 0 20px rgba(0,212,255,0.2)' }}>
            {t('home.intel.title')}
          </h2>
          <p className="text-white/40 text-sm leading-relaxed">{t('home.intel.desc')}</p>
          {/* Live feed terminal */}
          <div className="rounded-2xl p-4 font-mono text-[10px] space-y-2 h-[200px] overflow-hidden border border-cyan-400/10 bg-black/40">
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-cyan-400/10">
              <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" style={{ boxShadow: '0 0 6px #00d4ff' }} />
              <span className="text-cyan-400/50 uppercase tracking-widest text-[9px]">Live Threat Feed</span>
            </div>
            {feed.map((entry, idx) => (
              <div key={idx} className="flex gap-2 animate-slide-up" style={{ opacity: 1 - idx * 0.18 }}>
                <span className="text-cyan-400 font-bold">[SYS]</span>
                <span className="text-white/60">{entry}</span>
              </div>
            ))}
            {feed.length === 0 && <span className="text-cyan-400/30 animate-pulse">Awaiting data stream...</span>}
          </div>
        </div>

        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <CyberCard key={i} {...f} />
          ))}
        </div>
      </section>

      {/* ── SDG-16 SPOTLIGHT ── */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,212,255,0.04), transparent)' }} />
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center space-y-12 relative z-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-cyan-400 text-[10px] font-bold uppercase tracking-widest">
              {t('home.sdg.badge')}
            </div>
            <h2 className="text-4xl md:text-5xl font-mono font-bold">{t('home.sdg.title')}</h2>
            <p className="text-white/40 max-w-2xl mx-auto leading-relaxed">{t('home.sdg.desc')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {[
              { icon: <Scale />, title: t('home.sdg.item1.title'), desc: t('home.sdg.item1.desc') },
              { icon: <Gavel />, title: t('home.sdg.item2.title'), desc: t('home.sdg.item2.desc') },
              { icon: <Handshake />, title: t('home.sdg.item3.title'), desc: t('home.sdg.item3.desc') },
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-[2rem] space-y-4 text-left border border-cyan-400/10 bg-black/30 transition-all duration-300 hover:border-cyan-400/30 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,212,255,0.08)]">
                <div className="h-10 w-10 text-cyan-400">{item.icon}</div>
                <h4 className="text-xl font-bold font-mono">{item.title}</h4>
                <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CORE TECH ── */}
      <section className="max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: <Cpu className="h-8 w-8 text-cyan-400" />, val: '4.8 GHz', label: 'Neural Frequency' },
              { icon: <Fingerprint className="h-8 w-8 text-purple-400" />, val: 'Zero', label: 'Trust Latency', offset: true },
              { icon: <Globe className="h-8 w-8 text-cyan-400" />, val: 'Mesh', label: 'Network Topology' },
              { icon: <Shield className="h-8 w-8 text-blue-400" />, val: 'AES-X', label: 'Protocol Standard', offset: true },
            ].map((item, i) => (
              <div key={i} className={`p-6 rounded-[2rem] space-y-2 border border-cyan-400/10 bg-black/30 hover:border-cyan-400/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,212,255,0.08)] ${item.offset ? 'translate-y-8' : ''}`}>
                {item.icon}
                <div className="text-2xl font-mono font-bold text-white/90">{item.val}</div>
                <div className="text-[10px] uppercase font-bold text-white/30 tracking-widest">{item.label}</div>
              </div>
            ))}
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-mono font-bold">{t('home.tech.title')}</h2>
            <p className="text-white/40 leading-relaxed">{t('home.tech.desc')}</p>
            <ul className="space-y-4">
              {[t('home.tech.li1'), t('home.tech.li2'), t('home.tech.li3')].map((li, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium text-white/70">
                  <div className="h-1.5 w-1.5 rounded-full bg-cyan-400" style={{ boxShadow: '0 0 6px #00d4ff' }} />
                  {li}
                </li>
              ))}
            </ul>
            <NeonButton href="/tools" variant="primary">
              Explore Tools <ArrowRight className="h-5 w-5" />
            </NeonButton>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-cyan-400/10 py-20 bg-black/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2 space-y-6">
              <Link href="/" className="flex items-center gap-2 group">
                <Shield className="h-8 w-8 text-cyan-400 group-hover:scale-110 transition-transform" style={{ filter: 'drop-shadow(0 0 8px #00d4ff)' }} />
                <span className="text-2xl font-mono font-bold text-white/90">Cyber<span className="text-cyan-400" style={{ textShadow: '0 0 10px rgba(0,212,255,0.8)' }}>-Sphere</span></span>
              </Link>
              <p className="text-sm text-white/30 leading-relaxed">{t('footer.desc')}</p>
            </div>
            <div className="space-y-4">
              <h5 className="font-bold text-sm uppercase tracking-widest text-white/50">Architecture</h5>
              <ul className="space-y-2 text-sm text-white/30">
                {[['Tools', '/tools'], ['Dashboard', '/dashboard'], ['Admin', '/admin']].map(([label, href]) => (
                  <li key={href}><Link href={href} className="hover:text-cyan-400 transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-bold text-sm uppercase tracking-widest text-white/50">Protocol</h5>
              <ul className="space-y-2 text-sm text-white/30">
                {['Privacy Nexus', 'Legal Framework', 'SDG Compliance'].map(label => (
                  <li key={label}><Link href="#" className="hover:text-cyan-400 transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-cyan-400/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em]">{t('footer.rights')}</div>
            <div className="flex gap-6">
              <Link href="#" className="text-white/20 hover:text-cyan-400 transition-colors"><Globe className="h-5 w-5" /></Link>
              <Link href="#" className="text-white/20 hover:text-cyan-400 transition-colors"><Terminal className="h-5 w-5" /></Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
