'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from 'framer-motion';
import { Phone, MapPin, MessageCircle, Send, ArrowRight, Star, Building2, Award, Users, Calendar, Sparkles, Flame, Zap, Crown } from 'lucide-react';

// Schema.org JSON-LD
const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Premium İnşaat',
  description: 'Premium inşaat ve mimari çözümler. Konut, ticari yapı, tadilat ve mimari tasarım hizmetleri.',
  url: 'https://premiuminsaat.com',
  telephone: '+905551234567',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'İstanbul',
    addressCountry: 'TR'
  },
  foundingDate: '1995',
  priceRange: '$$$',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '500'
  }
};

export default function Home() {
  const { scrollY } = useScroll();
  const backgroundY = useSpring(useTransform(scrollY, [0, 1000], [0, 300]), { stiffness: 100, damping: 30 });

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => document.head.removeChild(script);
  }, []);

  return (
    <>
      {/* Fixed Background with Rain/Cyber Effect */}
      <div className="fixed inset-0 -z-10 bg-black overflow-hidden">
        {/* Cyber Rain Background */}
        <div className="absolute inset-0 opacity-40">
          <style jsx>{`
            @keyframes cyberRain {
              0% { transform: translateY(-100vh); }
              100% { transform: translateY(100vh); }
            }
            .rain-drop {
              animation: cyberRain ${Math.random() * 5 + 5}s linear infinite;
              animation-delay: ${Math.random() * 5}s;
            }
          `}</style>
          {[...Array(100)].map((_, i) => (
            <div
              key={i}
              className="rain-drop absolute w-px h-20 bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent"
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 5 + 5}s`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>

        {/* Base Image with Overlay */}
        <motion.div style={{ y: backgroundY }} className="absolute inset-0">
          <img
            src="/images/projects/hero-drone.png"
            alt="Background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-zinc-950/98 to-black" />
        </motion.div>

        {/* Animated Light Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full blur-3xl"
              style={{
                width: `${300 + Math.random() * 300}px`,
                height: `${300 + Math.random() * 300}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: i % 2 === 0 ? 'rgba(251, 191, 36, 0.15)' : 'rgba(239, 68, 68, 0.15)',
              }}
              animate={{
                x: [0, Math.random() * 200 - 100, 0],
                y: [0, Math.random() * 200 - 100, 0],
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </div>

      <main className="min-h-screen bg-transparent text-white">
        <Hero />
        <FloatingContentBanner />
        <About />
        <ParallaxDivider />
        <Services />
        <GlitchBanner />
        <ProjectsShowcase />
        <StatsShowcase />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
      </main>

      {/* Mobile Bottom Bar - Round Colored Buttons */}
      <MobileBottomBar />
    </>
  );
}

// ==================== HERO SECTION (REDESIGNED) ====================
const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Torch Effect */}
      <div className="absolute top-20 right-10 md:top-32 md:right-20">
        <TorchAnimation />
      </div>

      {/* Sparkles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Sparkles className="w-4 h-4 text-amber-500/50" />
          </motion.div>
        ))}
      </div>

      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="/images/projects/hero-drone.png"
          alt="Luxury Construction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black" />
      </motion.div>

      {/* Hero Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-7xl mx-auto"
      >
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-red-500/20 backdrop-blur-xl border border-amber-500/30 mb-10"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-3 h-3 bg-gradient-to-r from-amber-500 to-red-500 rounded-full"
          />
          <span className="text-white/90 font-medium">🏆 28 Yıllık Mükemmellik • 150+ Şaheser</span>
        </motion.div>

        {/* Main Headline with Glitch Effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative mb-8"
        >
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-light text-white mb-4 leading-tight">
            <span className="block bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Hayalinizdeki
            </span>
            <span className="block font-bold bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent relative">
              Mekanı İnşa Ediyoruz
              <motion.span
                className="absolute -inset-2 bg-gradient-to-r from-amber-500/20 to-red-500/20 blur-2xl -z-10"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </span>
          </h1>
        </motion.div>

        {/* Animated Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-xl md:text-2xl text-zinc-300 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          1995'ten beri lüks konut, ticari yapı ve mimari projelerde{' '}
          <span className="text-amber-500 font-semibold">kalite</span> ve{' '}
          <span className="text-orange-500 font-semibold">estetiği</span> bir araya getiriyoruz.
          <br />
          <span className="text-base text-zinc-500 mt-2 block">✨ Her detay düşünüldü, her proje bir şaheser</span>
        </motion.p>

        {/* CTA Buttons with Glow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="relative px-10 py-5 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white font-bold text-lg overflow-hidden group shadow-2xl shadow-orange-500/40"
          >
            <span className="relative z-10 flex items-center gap-3">
              <Zap className="w-5 h-5" />
              Ücretsiz Teklif Al
              <Send className="w-5 h-5" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"
            />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-5 rounded-full bg-white/5 backdrop-blur-xl border-2 border-white/20 text-white font-semibold text-lg hover:bg-white/10 hover:border-amber-500/50 transition-all group"
          >
            <span className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-500" />
              Projeleri İncele
            </span>
            <ArrowRight className="w-5 h-5 inline ml-2 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Animated Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
        >
          {[
            { icon: <Building2 />, label: '150+', sub: 'Şaheser Proje', color: 'from-amber-500 to-orange-500' },
            { icon: <Users />, label: '500+', sub: 'Mutlu Müşteri', color: 'from-orange-500 to-red-500' },
            { icon: <Award />, label: '28', sub: 'Yıllık Deneyim', color: 'from-red-500 to-pink-500' },
            { icon: <Calendar />, label: '2025', sub: 'Devam Ediyor', color: 'from-pink-500 to-purple-500' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 + i * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-red-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative p-5 rounded-2xl bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/50 hover:border-amber-500/50 transition-all text-center">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 1.4 + i * 0.1, type: 'spring' }}
                  className={`w-14 h-14 mx-auto mb-3 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg`}
                >
                  {item.icon}
                </motion.div>
                <div className="text-2xl font-bold text-white mb-1">{item.label}</div>
                <div className="text-zinc-500 text-sm">{item.sub}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-zinc-400 text-sm font-medium">Keşfetmeye Başla</span>
        <div className="w-8 h-12 rounded-full border-2 border-zinc-600 flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-3 bg-gradient-to-b from-amber-500 to-red-500 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

// ==================== TORCH ANIMATION COMPONENT ====================
const TorchAnimation = () => {
  const [isLit, setIsLit] = useState(true);

  return (
    <div className="relative cursor-pointer" onClick={() => setIsLit(!isLit)}>
      {/* Flame */}
      <motion.div
        animate={{
          scale: isLit ? [1, 1.1, 1] : [0.8, 0.8, 0.8],
          opacity: isLit ? 1 : 0.3,
        }}
        transition={{ duration: 0.5 }}
      >
        <Flame className={`w-16 h-16 md:w-24 md:h-24 ${isLit ? 'text-amber-500' : 'text-zinc-600'} transition-colors duration-500`} />
      </motion.div>

      {/* Glow Effect */}
      {isLit && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          className="absolute inset-0 -z-10"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-radial from-amber-500/60 via-orange-500/30 to-transparent rounded-full blur-xl animate-pulse" />
        </motion.div>
      )}

      {/* Sparks */}
      {isLit && [...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute top-0 left-1/2 -translate-x-1/2"
          animate={{
            y: [0, -30 - Math.random() * 20, -60 - Math.random() * 40],
            x: [0, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 40],
            opacity: [1, 0.8, 0],
            scale: [1, 0.5, 0],
          }}
          transition={{
            duration: 1 + Math.random(),
            repeat: Infinity,
            delay: i * 0.2,
          }}
        >
          <Sparkles className="w-3 h-3 text-amber-400" />
        </motion.div>
      ))}
    </div>
  );
};

// ==================== FLOATING CONTENT BANNER ====================
const FloatingContentBanner = () => (
  <section className="relative py-8 px-4 overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-red-500/10 backdrop-blur-xl border border-amber-500/20"
      >
        {/* Animated Background */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-amber-500/50 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random(),
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-red-500 flex items-center justify-center shadow-xl shadow-orange-500/30"
            >
              <Star className="w-8 h-8 text-white" />
            </motion.div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                🎉 Yılın Özel Fırsatı!
              </h3>
              <p className="text-zinc-300 text-lg">
                Bu ay proje yaptırana <span className="text-amber-500 font-bold">%10 indirim</span> + Ücretsiz Tasarım
              </p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-red-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all whitespace-nowrap"
          >
            Hemen Fırsatı Yakala!
            <Zap className="w-5 h-5 inline ml-2" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  </section>
);

// ==================== ABOUT SECTION (SIMPLE & DIFFERENT) ====================
const About = () => {
  return (
    <section className="relative py-32 md:py-40 px-4 overflow-hidden">
      {/* Simple Background Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-red-500/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {/* Large Number */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="text-9xl md:text-[12rem] font-bold bg-gradient-to-br from-amber-500/20 to-red-500/20 bg-clip-text text-transparent leading-none mb-8"
          >
            28
          </motion.div>

          {/* Simple Text */}
          <h2 className="text-4xl md:text-6xl font-light text-white mb-6">
            Yıllık <span className="font-semibold text-amber-500">Mükemmellik</span>
          </h2>
          <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed mb-12 max-w-2xl mx-auto">
            1995'ten bu yana her projede kalite, estetik ve fonksiyonelliği bir araya getiriyoruz.
            <span className="block mt-4 text-zinc-500 text-lg">
              Sadece bina inşa etmiyoruz, <span className="text-white font-medium">hayaller</span> inşa ediyoruz.
            </span>
          </p>

          {/* Minimal Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { label: 'Proje', value: '150+' },
              { label: 'Müşteri', value: '500+' },
              { label: 'Şehir', value: '12' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{item.value}</div>
                <div className="text-zinc-500 uppercase tracking-wider text-sm">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// ==================== PARALLAX DIVIDER ====================
const ParallaxDivider = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, -100]);

  return (
    <div className="relative h-32 md:h-48 overflow-hidden my-20">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="/images/projects/construction-site.png"
          alt=""
          className="w-full h-full object-cover opacity-40"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-zinc-950 to-transparent" />
      </motion.div>

      {/* Center Text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="px-8 py-4 bg-zinc-950/90 backdrop-blur-xl border border-amber-500/30 rounded-full"
        >
          <p className="text-white text-lg md:text-xl font-medium">
            ✨ <span className="text-amber-500">Neden</span> Biz? ✨
          </p>
        </motion.div>
      </div>
    </div>
  );
};

// ==================== SERVICES SECTION (RICH & FULL) ====================
const Services = () => {
  const services = [
    {
      title: 'Konut Projeleri',
      description: 'Lüks villa, apartman ve site inşaatı. Her detay özenle düşünülmüş yaşam alanları.',
      icon: '🏠',
      features: ['Villa İnşaatı', 'Lüks Apartman', 'Site Projeleri', 'Akıllı Ev Sistemleri'],
      image: '/images/projects/project-luxury-villa.png',
      color: 'from-amber-500 to-orange-500'
    },
    {
      title: 'Ticari Yapılar',
      description: 'Ofis, plaza ve alışveriş merkezi projeleri. İş dünyası için profesyonel çözümler.',
      icon: '🏢',
      features: ['Ofis Binaları', 'Plazalar', 'AVM', 'Mağazalar'],
      image: '/images/projects/project-commercial.png',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Tadilat',
      description: 'Kapsamlı renovasyon ve restorasyon. Mevcut mekanlarınızı modern ve şık hale getiriyoruz.',
      icon: '🔧',
      features: ['İç Tasarım', 'Yenileme', 'Restorasyon', 'Modernizasyon'],
      image: '/images/projects/project-renovation.png',
      color: 'from-red-500 to-pink-500'
    },
    {
      title: 'Mimari Tasarım',
      description: 'Özel proje ve danışmanlık. Yaratıcı ve fonksiyonel mimari çözümler sunuyoruz.',
      icon: '📐',
      features: ['Konsept Tasarım', '3D Görselleştirme', 'Proje Çizimi', 'Danışmanlık'],
      image: '/images/projects/project-architectural.png',
      color: 'from-pink-500 to-purple-500'
    },
  ];

  const [activeService, setActiveService] = useState(0);

  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      {/* Rich Animated Background */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-40 h-40 border border-amber-500/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Rich Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring' }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-red-500/20 border border-amber-500/30 mb-8"
          >
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span className="text-white font-medium">Hizmetlerimiz</span>
            <Sparkles className="w-5 h-5 text-red-500" />
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-light text-white mb-6">
            Ne <span className="font-semibold bg-gradient-to-r from-amber-500 to-red-500 bg-clip-text text-transparent">Yapıyoruz?</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Her projeye özel, her detayı düşünülmüş çözümler sunuyoruz.
            <span className="block mt-3 text-zinc-500">
              Konseptten teslime kadar her adımda yanınızdayız.
            </span>
          </p>
        </motion.div>

        {/* Rich Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              onMouseEnter={() => setActiveService(index)}
              className="group relative"
            >
              <div className={`relative h-full min-h-[500px] rounded-3xl overflow-hidden bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/50 transition-all duration-700 hover:border-${service.color.split('-')[1]}-500/50`}>
                {/* Background Image with Parallax-like Effect */}
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-30 group-hover:opacity-50"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/90 via-zinc-950/80 to-zinc-950" />
                </div>

                {/* Content */}
                <div className="relative h-full p-8 flex flex-col">
                  {/* Icon with Glow */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.15, type: 'spring' }}
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-4xl mb-8 shadow-2xl shadow-${service.color.split('-')[1]}-500/30`}
                  >
                    {service.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-500 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-400 text-base mb-8 flex-grow leading-relaxed">
                    {service.description}
                  </p>

                  {/* Rich Features List */}
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.15 + i * 0.08 }}
                        className="flex items-center gap-3 text-zinc-400 text-sm group-hover:text-zinc-300 transition-colors"
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color} group-hover:scale-150 transition-transform`} />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Active Glow Effect */}
                  {activeService === index && (
                    <motion.div
                      layoutId="service-glow"
                      className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.color} opacity-10`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.15 }}
                    />
                  )}

                  {/* Hover Border Glow */}
                  <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-700 blur-xl -z-10`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== GLITCH BANNER ====================
const GlitchBanner = () => (
  <section className="relative py-16 px-4 overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative text-center"
      >
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-red-500"
          animate={{
            backgroundPosition: ['0%', '100%', '0%'],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ✨ 150+ Başarılı Proje ile Güveninizi Kazandık ✨
        </motion.h2>
      </motion.div>
    </div>
  </section>
);

// ==================== PROJECTS SHOWCASE (ADVANCED ANIMATIONS & LIGHTS) ====================
const ProjectsShowcase = () => {
  const [activeProject, setActiveProject] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const projects = [
    {
      title: 'Serafe Residence',
      category: 'Luxury Residential',
      description: 'İstanbul Boğazı manzaralı lüks konut projesi',
      image: '/images/projects/project-luxury-villa.png',
      year: '2024',
      specs: ['12.000m²', '48 Konut', '5 Yıldızlı']
    },
    {
      title: 'Skyline Tower',
      category: 'Commercial',
      description: 'Levent merkezinde modern ofis kulesi',
      image: '/images/projects/project-commercial.png',
      year: '2023',
      specs: ['25 Kat', '40.000m²', 'Akıllı Bina']
    },
    {
      title: 'Modern Renovation',
      category: 'Renovation',
      description: 'Tarihi binanın modern dönüşüm projesi',
      image: '/images/projects/project-renovation.png',
      year: '2024',
      specs: ['3.500m²', 'Yenileme', 'Restorasyon']
    },
    {
      title: 'Art Museum',
      category: 'Architectural',
      description: 'Çağdaş sanat müzesi tasarım projesi',
      image: '/images/projects/project-architectural.png',
      year: '2023',
      specs: ['8.000m²', 'Sergi Alanı', 'Kütüphane']
    },
  ];

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setActiveProject(prev => (prev + 1) % projects.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [autoPlay, projects.length]);

  return (
    <section id="projects" className="relative py-32 md:py-40 overflow-hidden">
      {/* Advanced Light Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Main Light Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-radial from-amber-500/30 via-orange-500/10 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 100, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-radial from-red-500/30 via-pink-500/10 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            x: [0, -100, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />

        {/* Scanning Light Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/5 to-transparent"
          animate={{
            y: ['-100%', '100%'],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-amber-500 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, (Math.random() - 0.5) * 40, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring' }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-red-500/20 border border-amber-500/30 mb-8"
          >
            <Crown className="w-5 h-5 text-amber-500" />
            <span className="text-white font-medium">Portföyümüz</span>
            <Crown className="w-5 h-5 text-red-500" />
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-light text-white mb-6">
            <span className="font-semibold bg-gradient-to-r from-amber-500 to-red-500 bg-clip-text text-transparent">Şaheser</span> Projelerimiz
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Tamamlanan ve devam eden projelerimizle fark yaratıyoruz
          </p>
        </motion.div>

        {/* Main Project Display with Advanced Animations */}
        <div className="relative mb-12">
          <motion.div
            key={activeProject}
            initial={{ opacity: 0, scale: 0.95, rotateY: 5 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 1.05, rotateY: -5 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden aspect-[21/9] shadow-2xl shadow-black/50"
          >
            <img
              src={projects[activeProject].image}
              alt={projects[activeProject].title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />

            {/* Animated Border */}
            <motion.div
              className="absolute inset-0 border-4 border-amber-500/30 rounded-3xl"
              animate={{
                borderColor: ['rgba(245, 158, 11, 0.3)', 'rgba(239, 68, 68, 0.5)', 'rgba(245, 158, 11, 0.3)'],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Light Scan Line */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/10 to-transparent"
              animate={{
                y: ['-100%', '100%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Project Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <motion.span
                    className="px-5 py-2 rounded-full bg-gradient-to-r from-amber-500 to-red-500 text-black font-bold text-sm"
                    whileHover={{ scale: 1.05 }}
                  >
                    {projects[activeProject].category}
                  </motion.span>
                  <span className="text-zinc-400 font-medium">{projects[activeProject].year}</span>
                </div>

                <h3 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
                  {projects[activeProject].title}
                </h3>

                <p className="text-xl text-zinc-300 mb-6 max-w-2xl">
                  {projects[activeProject].description}
                </p>

                {/* Specs */}
                <div className="flex flex-wrap gap-4 mb-8">
                  {projects[activeProject].specs.map((spec, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white text-sm"
                    >
                      {spec}
                    </motion.div>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setAutoPlay(!autoPlay)}
                    className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white font-medium hover:bg-white/20 transition-all flex items-center gap-2"
                  >
                    {autoPlay ? '⏸ Durdur' : '▶ Oynat'}
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Project Thumbnails */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {projects.map((project, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1 }}
              onClick={() => setActiveProject(index)}
              className={`relative rounded-2xl overflow-hidden aspect-video transition-all duration-300 ${
                activeProject === index ? 'ring-4 ring-amber-500 scale-105' : 'ring-2 ring-transparent hover:ring-2 hover:ring-amber-500/50'
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <div className="text-white text-xs font-bold truncate">{project.title}</div>
                <div className="text-zinc-400 text-[10px]">{project.year}</div>
              </div>
              {activeProject === index && (
                <motion.div
                  layoutId="project-indicator"
                  className="absolute inset-0 bg-amber-500/20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== STATS SHOWCASE (DIFFERENT DESIGN) ====================
const StatsShowcase = () => {
  const stats = [
    { value: '150+', label: 'Tamamlanan Proje', icon: <Building2 />, color: 'from-amber-500 to-orange-500' },
    { value: '28', label: 'Yıllık Deneyim', icon: <Calendar />, color: 'from-orange-500 to-red-500' },
    { value: '500+', label: 'Mutlu Müşteri', icon: <Users />, color: 'from-red-500 to-pink-500' },
    { value: '12', label: 'Şehir', icon: <MapPin />, color: 'from-pink-500 to-purple-500' },
  ];

  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-b from-amber-500/50 to-transparent rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-light text-white mb-6"
          >
            Rakamlarla <span className="font-semibold text-amber-500">Güç</span>
          </motion.h2>
        </div>

        {/* Innovative Stats Layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, type: 'spring' }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-20 blur-2xl group-hover:blur-3xl transition-all duration-500`} />

              <div className="relative p-8 rounded-3xl bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/50 text-center hover:border-amber-500/50 transition-all duration-500 h-full flex flex-col justify-center">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.15, type: 'spring' }}
                  className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-xl`}
                >
                  {stat.icon}
                </motion.div>

                {/* Value */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.15 }}
                >
                  <div className="text-6xl md:text-7xl font-bold bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent mb-3">
                    {stat.value}
                  </div>
                  <div className="text-zinc-400 font-medium uppercase tracking-wider text-sm">
                    {stat.label}
                  </div>
                </motion.div>

                {/* Progress Bar */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + index * 0.15, duration: 1 }}
                  className="mt-6 h-1 bg-zinc-800 rounded-full overflow-hidden"
                >
                  <motion.div
                    className={`h-full bg-gradient-to-r ${stat.color}`}
                    animate={{ x: ['-100%', '0%'] }}
                    transition={{ duration: 1.5, delay: 0.8 + index * 0.15 }}
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== TESTIMONIALS SECTION (BOTTOM, SMALL SQUARE CARDS) ====================
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Ahmet Yılmaz',
      project: 'Serafe Residence',
      text: 'Hayalindeki evi tam olarak istediğim gibi teslim ettiler. Profesyonel ekip, zamanında teslim.',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      name: 'Ayşe Demir',
      project: 'Modern Renovation',
      text: 'Mükemmel işçilik, detaylara verilen önem gerçekten takdir edilesi. Kesinlikle tavsiye ederim.',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      name: 'Mehmet Kaya',
      project: 'Skyline Tower',
      text: 'Ticari projemizi hayata geçiren en iyi firma. Kalite ve zamanlama konusunda harikalar.',
      rating: 5,
      avatar: '👨‍💻'
    },
    {
      name: 'Zeynep Arslan',
      project: 'Villa Projesi',
      text: 'Tasarımdan teslimata kadar her aşamada mükemmel iletişim. Sonuç beklentilerimizin çok üzerinde.',
      rating: 5,
      avatar: '👩‍🎨'
    },
    {
      name: 'Can Özkan',
      project: 'Ticari Bina',
      text: 'Profesyonel yaklaşım, kaliteli işçilik ve zamanında teslim. Harika bir deneyim!',
      rating: 5,
      avatar: '👨‍🔧'
    },
    {
      name: 'Elif Yıldız',
      project: 'Konut Projesi',
      text: 'Her detayıyla mükemmel bir ev. Ekip çok ilgili ve profesyonel. Teşekkürler!',
      rating: 5,
      avatar: '👩‍⚕️'
    },
  ];

  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring' }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-red-500/20 border border-amber-500/30 mb-8"
          >
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            <span className="text-white font-medium">Müşteri Yorumları</span>
            <Star className="w-5 h-5 text-red-500 fill-red-500" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-light text-white mb-6">
            Müşteri <span className="font-semibold bg-gradient-to-r from-amber-500 to-red-500 bg-clip-text text-transparent">Memnuniyeti</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Mutlu müşterilerimizin geri bildirimleri
          </p>
        </motion.div>

        {/* Small Square Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="relative group"
            >
              <div className="relative aspect-square rounded-2xl bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/50 hover:border-amber-500/50 transition-all duration-500 p-4 flex flex-col">
                {/* Avatar */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                  className="text-4xl mb-3"
                >
                  {testimonial.avatar}
                </motion.div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3 flex-grow">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="mt-2 pt-2 border-t border-zinc-800">
                  <div className="text-white text-xs font-semibold truncate">{testimonial.name}</div>
                  <div className="text-zinc-600 text-[10px] truncate">{testimonial.project}</div>
                </div>

                {/* Glow Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-red-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== CONTACT SECTION ====================
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectType: '',
    note: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const message = `Merhaba, projem hakkında bilgi almak istiyorum.

İsim: ${formData.name}
Telefon: ${formData.phone}
Proje Türü: ${formData.projectType}
Not: ${formData.note}`.trim();

    const whatsappNumber = '905551234567';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');

    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="relative py-32 md:py-40 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-red-500/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring' }}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-red-500/20 border border-amber-500/30 mb-8"
              >
                <MessageCircle className="w-5 h-5 text-amber-500" />
                <span className="text-white font-medium">İletişime Geçin</span>
              </motion.div>

              <h2 className="text-5xl md:text-6xl font-light text-white mb-6">
                Projenizi <span className="font-semibold text-amber-500">Konuşalım</span>
              </h2>
              <p className="text-xl text-zinc-400">
                Size en uygun çözümü sunalım. Hayalinizdeki proje için ilk adımı atın.
              </p>
            </div>

            <div className="space-y-6">
              <a href="tel:+905551234567" className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/50 hover:border-amber-500/50 transition-all group">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-red-500 flex items-center justify-center text-white shadow-lg"
                >
                  <Phone className="w-6 h-6" />
                </motion.div>
                <div>
                  <div className="text-zinc-500 text-sm mb-1">Telefon</div>
                  <div className="text-white text-lg font-semibold">+90 555 123 45 67</div>
                </div>
              </a>

              <a
                href="https://wa.me/905551234567?text=Merhaba%2C%20projem%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/50 hover:border-green-500/50 transition-all group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: -10 }}
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white shadow-lg"
                >
                  <MessageCircle className="w-6 h-6" />
                </motion.div>
                <div>
                  <div className="text-zinc-500 text-sm mb-1">WhatsApp</div>
                  <div className="text-white text-lg font-semibold">Hızlı İletişim</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/50">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-zinc-500 text-sm mb-1">Konum</div>
                  <div className="text-white text-lg font-semibold">İstanbul, Türkiye</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-12 rounded-3xl bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/50 text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring' }}
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center"
                >
                  <Send className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-3xl font-light text-white mb-4">Teşekkürler!</h3>
                <p className="text-zinc-400">
                  Mesajınız WhatsApp'a gönderildi. En kısa sürede size dönüş yapacağız.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 md:p-12 rounded-3xl bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/50 space-y-6">
                <h3 className="text-2xl font-light text-white mb-6">Ücretsiz Teklif Alın</h3>

                <input
                  type="text"
                  placeholder="Adınız"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-500/50 transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Telefon"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-500/50 transition-colors"
                />
                <select
                  required
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white focus:outline-none focus:border-amber-500/50 transition-colors"
                >
                  <option value="">Proje Türü Seçin</option>
                  <option value="konut">Konut</option>
                  <option value="ticari">Ticari</option>
                  <option value="tadilat">Tadilat</option>
                  <option value="mimari">Mimari Tasarım</option>
                </select>
                <textarea
                  placeholder="Projeniz hakkında kısa bilgi..."
                  rows={4}
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  className="w-full px-6 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-500/50 transition-colors resize-none"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white font-bold hover:shadow-xl hover:shadow-orange-500/30 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Gönderiliyor...' : (
                    <>
                      WhatsApp'a Gönder
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ==================== FOOTER ====================
const Footer = () => (
  <footer className="relative py-16 px-4 bg-zinc-950 border-t border-zinc-900 mt-20">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="md:col-span-2">
          <h3 className="text-3xl font-light text-white mb-4">
            Premium <span className="font-semibold text-amber-500">İnşaat</span>
          </h3>
          <p className="text-zinc-400 mb-6 max-w-md leading-relaxed">
            1995'ten beri lüks inşaat ve mimari projelerde güvenilir partner.
            Kalite, estetik ve fonksiyonelliği bir araya getiriyoruz.
          </p>
          <div className="flex gap-4">
            <a href="tel:+905551234567" className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-amber-500 hover:text-white transition-all">
              <Phone className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/905551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-green-500 hover:text-white transition-all"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Hızlı Linkler</h4>
          <ul className="space-y-3">
            <li>
              <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="text-zinc-400 hover:text-amber-500 transition-colors">
                Projeler
              </button>
            </li>
            <li>
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="text-zinc-400 hover:text-amber-500 transition-colors">
                İletişim
              </button>
            </li>
            <li>
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="text-zinc-400 hover:text-amber-500 transition-colors">
                Teklif Al
              </button>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">Hizmetler</h4>
          <ul className="space-y-3">
            <li className="text-zinc-400 hover:text-zinc-300 transition-colors cursor-pointer">Konut Projeleri</li>
            <li className="text-zinc-400 hover:text-zinc-300 transition-colors cursor-pointer">Ticari Yapılar</li>
            <li className="text-zinc-400 hover:text-zinc-300 transition-colors cursor-pointer">Tadilat</li>
            <li className="text-zinc-400 hover:text-zinc-300 transition-colors cursor-pointer">Mimari Tasarım</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-zinc-500 text-sm">© 2025 Premium İnşaat. Tüm hakları saklıdır.</p>
        <div className="flex items-center gap-6">
          <a href="tel:+905551234567" className="text-zinc-500 hover:text-white text-sm transition-colors">
            +90 555 123 45 67
          </a>
          <span className="text-zinc-700">|</span>
          <span className="text-zinc-500 text-sm">İstanbul, Türkiye</span>
        </div>
      </div>
    </div>
  </footer>
);

// ==================== MOBILE BOTTOM BAR (ROUND COLORED BUTTONS) ====================
const MobileBottomBar = () => (
  <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-zinc-950/95 backdrop-blur-xl border-t border-zinc-800/50">
    <div className="flex items-center justify-center gap-4">
      <a
        href="tel:+905551234567"
        className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30"
      >
        <Phone className="w-6 h-6" />
      </a>
      <a
        href="https://wa.me/905551234567?text=Merhaba%2C%20projem%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
        target="_blank"
        rel="noopener noreferrer"
        className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white shadow-lg shadow-green-500/30 scale-110"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
      <button
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-red-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/30"
      >
        <Send className="w-6 h-6" />
      </button>
    </div>
  </div>
);
