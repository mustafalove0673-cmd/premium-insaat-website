'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Phone, MapPin, MessageCircle, Send, X, ArrowRight, ChevronRight, Play, Heart } from 'lucide-react';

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
  useEffect(() => {
    // Add Schema.org JSON-LD
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <>
      <main className="min-h-screen bg-zinc-950 text-white">
        <Hero />
        <About />
        <Services />
        <UnifiedGridSection />
        <Footer />
      </main>
      <WhatsAppFloat />
      <SmartCTA />
      <MobileBottomBar />
      <Chatbot />
      <FOMONotification />
    </>
  );
}

// Types
interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface Testimonial {
  id: number;
  name: string;
  project: string;
  text: string;
  rating: number;
}

// Data
const projects: Project[] = [
  {
    id: 1,
    title: 'Serafe Residence',
    category: 'Luxury Residential',
    image: '/images/projects/project-luxury-villa.png'
  },
  {
    id: 2,
    title: 'Skyline Tower',
    category: 'Commercial',
    image: '/images/projects/project-commercial.png'
  },
  {
    id: 3,
    title: 'Modern Renovation',
    category: 'Renovation',
    image: '/images/projects/project-renovation.png'
  },
  {
    id: 4,
    title: 'Art Museum',
    category: 'Architectural',
    image: '/images/projects/project-architectural.png'
  }
];

const services: Service[] = [
  {
    id: 1,
    title: 'Konut Projeleri',
    description: 'Lüks villa, apartman ve site inşaatı',
    icon: '🏠'
  },
  {
    id: 2,
    title: 'Ticari Yapılar',
    description: 'Ofis, plaza ve alışveriş merkezi',
    icon: '🏢'
  },
  {
    id: 3,
    title: 'Tadilat',
    description: 'Kapsamlı renovasyon ve restorasyon',
    icon: '🔧'
  },
  {
    id: 4,
    title: 'Mimari Tasarım',
    description: 'Özel proje ve danışmanlık',
    icon: '📐'
  }
];

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Ahmet Yılmaz',
    project: 'Serafe Residence',
    text: 'Hayalindeki evi tam olarak istediğim gibi teslim ettiler.',
    rating: 5
  },
  {
    id: 2,
    name: 'Ayşe Demir',
    project: 'Modern Renovation',
    text: 'Profesyonel ekip, zamanında teslim, mükemmel işçilik.',
    rating: 5
  },
  {
    id: 3,
    name: 'Mehmet Kaya',
    project: 'Skyline Tower',
    text: 'Ticari projemizi hayata geçiren en iyi firma.',
    rating: 5
  }
];

// Components
const GradientButton = ({ children, onClick, className = '' }: { children: React.ReactNode; onClick?: () => void; className?: string }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`
      relative px-6 py-2.5 rounded-full text-sm font-medium
      bg-gradient-to-r from-zinc-700 via-zinc-600 to-zinc-700
      text-white overflow-hidden group
      hover:shadow-[0_0_30px_rgba(120,120,120,0.3)]
      transition-all duration-300
      ${className}
    `}
  >
    <span className="relative z-10 flex items-center gap-2">
      {children}
    </span>
    <div className="absolute inset-0 bg-gradient-to-r from-zinc-600 via-zinc-500 to-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
  </motion.button>
);

const GlassCard = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div
    className={`
      relative backdrop-blur-xl bg-zinc-900/30
      border border-zinc-800/50
      ${className}
    `}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/20 via-transparent to-zinc-900/20 pointer-events-none" />
    {children}
  </div>
);

const FOMONotification = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'İstanbul\'dan biri teklif aldı', time: '2 dk önce' },
    { id: 2, text: 'Ankara\'dan bir proje başladı', time: '5 dk önce' },
    { id: 3, text: 'İzmir\'den villa talebi', time: '8 dk önce' }
  ]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % notifications.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [notifications.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-24 left-6 z-50 max-w-xs"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/50 text-zinc-300 text-xs"
        >
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>{notifications[current].text}</span>
          <span className="text-zinc-500">{notifications[current].time}</span>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

const WhatsAppFloat = () => {
  const whatsappNumber = '905551234567';
  const message = encodeURIComponent('Merhaba, projem hakkında bilgi almak istiyorum.');

  return (
    <motion.a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg hover:shadow-green-500/30 transition-shadow"
    >
      <MessageCircle className="w-6 h-6 text-white" />
    </motion.a>
  );
};

const SmartCTA = () => {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 300], [1, 1.3]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);

  return (
    <motion.div
      style={{ scale, opacity }}
      className="hidden md:block fixed bottom-6 right-24 z-50"
    >
      <GradientButton onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
        Teklif Al
      </GradientButton>
    </motion.div>
  );
};

const MobileBottomBar = () => (
  <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-zinc-900/95 backdrop-blur-xl border-t border-zinc-800/50">
    <div className="flex items-center justify-around py-3 px-4">
      <a href="tel:+905551234567" className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white transition-colors">
        <Phone className="w-5 h-5" />
        <span className="text-xs">Ara</span>
      </a>
      <a
        href="https://wa.me/905551234567?text=Merhaba%2C%20projem%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 text-zinc-400 hover:text-green-500 transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-xs">WhatsApp</span>
      </a>
      <button
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white transition-colors"
      >
        <Send className="w-5 h-5" />
        <span className="text-xs">Teklif</span>
      </button>
    </div>
  </div>
);

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="/images/projects/hero-drone.png"
          alt="Luxury Construction"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/40 to-zinc-950" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative h-full flex flex-col items-center justify-center text-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-6 tracking-tight">
            <span className="block">Düşündüğünden</span>
            <span className="block font-normal">daha fazlası</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-zinc-300 text-sm md:text-base max-w-md mb-8"
        >
          Premium inşaat ve mimari çözümler
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <GradientButton onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            Projeler
            <ArrowRight className="w-4 h-4" />
          </GradientButton>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-400"
      >
        <ChevronRight className="w-6 h-6 rotate-90" />
      </motion.div>
    </section>
  );
};

const About = () => (
  <section className="relative py-24 md:py-32 px-4 overflow-hidden">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img
            src="/images/projects/construction-site.png"
            alt="Construction Site"
            className="w-full h-80 md:h-96 object-cover rounded-2xl"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800';
            }}
          />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-2xl -z-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-3xl md:text-4xl font-light text-white">
            Hakkımızda
          </h2>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            1995'ten bu yana premium inşaat projeleri hayata geçiriyoruz. Her projede kalite,
            estetik ve fonksiyonelliği bir araya getiriyoruz.
          </p>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            Konuttan ticari yapılara, tadilattan mimari tasarıma kadar geniş hizmet yelpazesiyle
            hayalinizdeki projeyi gerçeğe dönüştürüyoruz.
          </p>
          <GradientButton onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            İletişime Geç
            <ArrowRight className="w-4 h-4" />
          </GradientButton>
        </motion.div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-light text-white mb-4">
            Ne yapıyoruz?
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-zinc-500 to-transparent" />
        </motion.div>

        {/* Services Grid - Asymmetric */}
        <div className="grid md:grid-cols-12 gap-4 md:gap-6">
          {/* Large Card - Konut */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            onMouseEnter={() => setActiveService(0)}
            className="md:col-span-7 group relative overflow-hidden rounded-3xl aspect-[4/3] md:aspect-auto cursor-pointer"
          >
            <img
              src="/images/projects/project-luxury-villa.png"
              alt="Konut Projeleri"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800';
              }}
            />
            <div className={`absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent transition-all duration-500 ${activeService === 0 ? 'via-zinc-950/80' : ''}`} />

            {/* Number */}
            <div className="absolute top-6 left-6 text-8xl md:text-9xl font-light text-white/10 group-hover:text-white/20 transition-colors">
              01
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <h3 className={`text-2xl md:text-4xl font-light text-white mb-2 transition-all duration-300 ${activeService === 0 ? 'translate-y-0' : 'translate-y-2'}`}>
                Konut
              </h3>
              <p className={`text-zinc-300 text-sm md:text-base max-w-md transition-all duration-300 ${activeService === 0 ? 'opacity-100 translate-y-0' : 'opacity-60 translate-y-2'}`}>
                Lüks villa, apartman ve site inşaatı. Hayalinizdeki yaşam alanını tasarlıyoruz.
              </p>
            </div>

            {/* Glow Effect */}
            {activeService === 0 && (
              <motion.div
                layoutId="glow"
                className="absolute inset-0 border-2 border-white/20 rounded-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
            )}
          </motion.div>

          {/* Small Cards Stack */}
          <div className="md:col-span-5 flex flex-col gap-4 md:gap-6">
            {/* Ticari */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              onMouseEnter={() => setActiveService(1)}
              className="group relative overflow-hidden rounded-3xl flex-1 cursor-pointer"
            >
              <img
                src="/images/projects/project-commercial.png"
                alt="Ticari Yapılar"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800';
                }}
              />
              <div className={`absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent transition-all duration-500 ${activeService === 1 ? 'via-zinc-950/70' : ''}`} />

              <div className="absolute top-4 left-4 md:top-6 md:left-6 text-6xl md:text-7xl font-light text-white/10 group-hover:text-white/20 transition-colors">
                02
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className={`text-xl md:text-2xl font-light text-white mb-1 transition-all duration-300 ${activeService === 1 ? 'translate-y-0' : 'translate-y-1'}`}>
                  Ticari
                </h3>
                <p className={`text-zinc-300 text-xs md:text-sm transition-all duration-300 ${activeService === 1 ? 'opacity-100' : 'opacity-60'}`}>
                  Ofis, plaza ve alışveriş merkezi projeleri
                </p>
              </div>

              {activeService === 1 && (
                <motion.div
                  layoutId="glow"
                  className="absolute inset-0 border-2 border-white/20 rounded-3xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </motion.div>

            {/* Tadilat */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              onMouseEnter={() => setActiveService(2)}
              className="group relative overflow-hidden rounded-3xl flex-1 cursor-pointer"
            >
              <img
                src="/images/projects/project-renovation.png"
                alt="Tadilat"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800';
                }}
              />
              <div className={`absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent transition-all duration-500 ${activeService === 2 ? 'via-zinc-950/70' : ''}`} />

              <div className="absolute top-4 left-4 md:top-6 md:left-6 text-6xl md:text-7xl font-light text-white/10 group-hover:text-white/20 transition-colors">
                03
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className={`text-xl md:text-2xl font-light text-white mb-1 transition-all duration-300 ${activeService === 2 ? 'translate-y-0' : 'translate-y-1'}`}>
                  Tadilat
                </h3>
                <p className={`text-zinc-300 text-xs md:text-sm transition-all duration-300 ${activeService === 2 ? 'opacity-100' : 'opacity-60'}`}>
                  Kapsamlı renovasyon ve restorasyon
                </p>
              </div>

              {activeService === 2 && (
                <motion.div
                  layoutId="glow"
                  className="absolute inset-0 border-2 border-white/20 rounded-3xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </motion.div>
          </div>

          {/* Wide Card - Mimari */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            onMouseEnter={() => setActiveService(3)}
            className="md:col-span-12 group relative overflow-hidden rounded-3xl aspect-[21/9] cursor-pointer"
          >
            <img
              src="/images/projects/project-architectural.png"
              alt="Mimari Tasarım"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200';
              }}
            />
            <div className={`absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent transition-all duration-500 ${activeService === 3 ? 'via-zinc-950/70' : ''}`} />

            <div className="absolute top-6 left-6 md:top-8 md:left-8 text-8xl md:text-9xl font-light text-white/10 group-hover:text-white/20 transition-colors">
              04
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <h3 className={`text-2xl md:text-4xl font-light text-white mb-2 transition-all duration-300 ${activeService === 3 ? 'translate-y-0' : 'translate-y-2'}`}>
                    Mimari Tasarım
                  </h3>
                  <p className={`text-zinc-300 text-sm md:text-base max-w-2xl transition-all duration-300 ${activeService === 3 ? 'opacity-100 translate-y-0' : 'opacity-60 translate-y-2'}`}>
                    Özel proje ve danışmanlık. Yaratıcı ve fonksiyonel mimari çözümler sunuyoruz.
                  </p>
                </div>

                {/* CTA Button */}
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <GradientButton
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-white/10 hover:bg-white/20 border border-white/20"
                  >
                    Projeni konuşalım
                    <ArrowRight className="w-4 h-4" />
                  </GradientButton>
                </motion.div>
              </div>
            </div>

            {activeService === 3 && (
              <motion.div
                layoutId="glow"
                className="absolute inset-0 border-2 border-white/20 rounded-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProjectsShowcase = () => {
  const [activeProject, setActiveProject] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative h-full min-h-[500px] group"
    >
      {/* Project Image */}
      <div className="absolute inset-0 rounded-3xl overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeProject}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
            src={projects[activeProject].image}
            alt={projects[activeProject].title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800';
            }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
      </div>

      {/* Project Info */}
      <motion.div
        key={`info-${activeProject}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="absolute bottom-0 left-0 right-0 p-8"
      >
        <div className="text-zinc-400 text-sm mb-2">{projects[activeProject].category}</div>
        <h3 className="text-white text-3xl md:text-4xl font-light mb-4">{projects[activeProject].title}</h3>

        {/* Navigation Dots */}
        <div className="flex gap-2">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveProject(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${activeProject === index ? 'w-8 bg-white' : 'bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>
      </motion.div>

      {/* Number */}
      <div className="absolute top-6 left-6 text-9xl font-light text-white/10">
        {String(activeProject + 1).padStart(2, '0')}
      </div>
    </motion.div>
  );
};

const TestimonialsSlider = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.1 }}
      className="relative h-full min-h-[500px] flex flex-col justify-between p-8"
    >
      <div>
        <div className="flex gap-1 mb-6">
          {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
            <Heart key={i} className="w-5 h-5 fill-white text-white" />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTestimonial}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-zinc-200 text-lg md:text-xl leading-relaxed mb-8">
              "{testimonials[activeTestimonial].text}"
            </p>
            <div>
              <div className="text-white font-medium text-lg">{testimonials[activeTestimonial].name}</div>
              <div className="text-zinc-500 text-sm">{testimonials[activeTestimonial].project}</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex gap-2 mt-8">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveTestimonial(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${activeTestimonial === index ? 'w-8 bg-white' : 'bg-white/30 hover:bg-white/50'}`}
          />
        ))}
      </div>

      {/* Decorative Quote */}
      <div className="absolute top-6 right-8 text-8xl font-light text-white/5">"</div>
    </motion.div>
  );
};

const StatsCard = () => {
  const stats = [
    { value: '150+', label: 'Proje' },
    { value: '28', label: 'Yıl' },
    { value: '500+', label: 'Müşteri' },
    { value: '12', label: 'Şehir' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative h-full min-h-[500px] flex items-center justify-center"
    >
      <div className="grid grid-cols-2 gap-6 md:gap-8 w-full p-8">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            className="text-center"
          >
            <div className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-2">
              {stat.value}
            </div>
            <div className="text-zinc-400 text-sm md:text-base">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 rounded-3xl">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '30px 30px'
        }} />
      </div>
    </motion.div>
  );
};

const ContactFormCard = () => {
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
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative h-full min-h-[500px]"
    >
      <GlassCard className="h-full p-8 rounded-3xl">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-full flex flex-col items-center justify-center text-center"
          >
            <div className="text-6xl mb-4">✓</div>
            <h3 className="text-white text-2xl font-light mb-2">Teşekkürler</h3>
            <p className="text-zinc-400">Mesajınız WhatsApp'a gönderildi.<br />En kısa sürede dönüş yapacağız.</p>
          </motion.div>
        ) : (
          <div className="h-full flex flex-col">
            <div className="mb-6">
              <h3 className="text-white text-2xl md:text-3xl font-light mb-2">Teklif Al</h3>
              <p className="text-zinc-400 text-sm">Projeyi konuşalım</p>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-end space-y-4">
              <input
                type="text"
                placeholder="Adınız"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-zinc-600 transition-colors"
              />
              <input
                type="tel"
                placeholder="Telefon"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-zinc-600 transition-colors"
              />
              <select
                required
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white text-sm focus:outline-none focus:border-zinc-600 transition-colors"
              >
                <option value="">Proje Türü</option>
                <option value="konut">Konut</option>
                <option value="ticari">Ticari</option>
                <option value="tadilat">Tadilat</option>
                <option value="mimari">Mimari Tasarım</option>
              </select>
              <textarea
                placeholder="Notunuz"
                rows={2}
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-zinc-600 transition-colors resize-none"
              />
              <GradientButton type="submit" disabled={isSubmitting} className="w-full py-4">
                {isSubmitting ? 'Gönderiliyor...' : 'Gönder'}
                <Send className="w-4 h-4" />
              </GradientButton>
            </form>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
};

const UnifiedGridSection = () => {
  return (
    <section id="contact" className="relative py-24 md:py-32 px-4 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-light text-white mb-4">
            Projelerimiz
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-zinc-500 to-transparent mx-auto" />
        </motion.div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Top Left - Projects */}
          <div className="bg-zinc-900/30 rounded-3xl overflow-hidden border border-zinc-800/50 backdrop-blur-sm">
            <ProjectsShowcase />
          </div>

          {/* Top Right - Testimonials */}
          <div className="bg-zinc-900/30 rounded-3xl overflow-hidden border border-zinc-800/50 backdrop-blur-sm">
            <TestimonialsSlider />
          </div>

          {/* Bottom Left - Stats */}
          <div className="bg-zinc-900/30 rounded-3xl overflow-hidden border border-zinc-800/50 backdrop-blur-sm">
            <StatsCard />
          </div>

          {/* Bottom Right - Contact Form */}
          <div>
            <ContactFormCard />
          </div>
        </div>

        {/* Contact Info Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <a href="tel:+905551234567" className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 hover:border-zinc-700/50 transition-colors group">
            <Phone className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
            <div>
              <div className="text-zinc-500 text-xs mb-1">Telefon</div>
              <div className="text-white text-sm">+90 555 123 45 67</div>
            </div>
          </a>

          <a
            href="https://wa.me/905551234567?text=Merhaba%2C%20projem%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 hover:border-zinc-700/50 transition-colors group"
          >
            <MessageCircle className="w-5 h-5 text-zinc-400 group-hover:text-green-500 transition-colors" />
            <div>
              <div className="text-zinc-500 text-xs mb-1">WhatsApp</div>
              <div className="text-white text-sm">Hızlı iletişim</div>
            </div>
          </a>

          <div className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50">
            <MapPin className="w-5 h-5 text-zinc-400" />
            <div>
              <div className="text-zinc-500 text-xs mb-1">Konum</div>
              <div className="text-white text-sm">İstanbul, Türkiye</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="relative py-12 px-4 bg-zinc-950 border-t border-zinc-900">
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-white font-light text-lg mb-1">Premium İnşaat</h3>
          <p className="text-zinc-500 text-xs">© 2025 Tüm hakları saklıdır</p>
        </div>

        <div className="flex items-center gap-6">
          <a href="tel:+905551234567" className="text-zinc-400 hover:text-white text-sm transition-colors">
            Tel
          </a>
          <a
            href="https://wa.me/905551234567"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-green-500 text-sm transition-colors"
          >
            WhatsApp
          </a>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-zinc-400 hover:text-white text-sm transition-colors"
          >
            İletişim
          </button>
        </div>
      </div>
    </div>
  </footer>
);

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'bot'; content: string }>>([
    { role: 'bot', content: 'Merhaba! Size nasıl yardımcı olabilirim?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, history: messages })
      });

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'bot', content: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', content: 'Üzgünüm, bir hata oluştu. Lütfen tekrar deneyin.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-24 md:bottom-6 left-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center shadow-lg hover:shadow-zinc-500/30 transition-shadow ${isOpen ? 'hidden' : ''}`}
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 md:bottom-6 left-6 z-50 w-80 md:w-96"
          >
            <GlassCard className="rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800/50">
                <h3 className="text-white font-medium text-sm">Asistan</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="h-80 overflow-y-auto p-4 space-y-3">
                {messages.map((msg, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${
                        msg.role === 'user'
                          ? 'bg-zinc-700 text-white rounded-br-md'
                          : 'bg-zinc-800/50 text-zinc-300 rounded-bl-md'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-zinc-800/50 px-3 py-2 rounded-2xl rounded-bl-md">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce delay-100" />
                        <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce delay-200" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-4 border-t border-zinc-800/50">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Mesajınız..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    className="flex-1 px-3 py-2 rounded-xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-zinc-600"
                  />
                  <GradientButton onClick={sendMessage} className="px-4">
                    <Send className="w-4 h-4" />
                  </GradientButton>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
