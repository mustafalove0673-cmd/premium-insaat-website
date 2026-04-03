'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from 'framer-motion';
import { Phone, MapPin, MessageCircle, Send, ArrowRight, Play, Heart, Star, Building2, Award, Users, Calendar } from 'lucide-react';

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
      {/* Fixed Background */}
      <motion.div
        style={{ y: backgroundY }}
        className="fixed inset-0 -z-10"
      >
        <img
          src="/images/projects/hero-drone.png"
          alt="Background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/90 via-zinc-950/95 to-zinc-950" />
      </motion.div>

      <main className="min-h-screen bg-transparent text-white">
        <Hero />
        <PromoBanner />
        <About />
        <Services />
        <ProjectsShowcase />
        <StatsSection />
        <TestimonialsGrid />
        <ContactSection />
        <Footer />
      </main>

      {/* Mobile Bottom Bar - Round Colored Buttons */}
      <MobileBottomBar />
    </>
  );
}

// ==================== HERO SECTION ====================
const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="/images/projects/hero-drone.png"
          alt="Luxury Construction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-zinc-950/60 to-zinc-950" />
      </motion.div>

      {/* Hero Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-7xl mx-auto"
      >
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 mb-8"
        >
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-white/80">28 Yıllık Tecrübe • 150+ Proje</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-9xl font-light text-white mb-6 leading-tight"
        >
          <span className="block">Hayalinizdeki</span>
          <span className="block font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Mekanı İnşa Ediyoruz
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-xl md:text-2xl text-zinc-300 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          1995'ten beri lüks konut, ticari yapı ve mimari projelerde
          <span className="text-white font-medium"> kalite</span> ve
          <span className="text-white font-medium"> estetiği</span> bir araya getiriyoruz.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="relative px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white font-medium overflow-hidden group shadow-lg shadow-orange-500/30"
          >
            <span className="relative z-10 flex items-center gap-2">
              Ücretsiz Teklif Al
              <Send className="w-5 h-5" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white font-medium hover:bg-white/20 transition-all"
          >
            Projeleri İncele
            <ArrowRight className="w-5 h-5 inline ml-2" />
          </motion.button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { icon: <Building2 />, label: '150+ Proje', sub: 'Tamamlandı' },
            { icon: <Users />, label: '500+ Müşteri', sub: 'Memnun' },
            { icon: <Award />, label: '28 Yıl', sub: 'Deneyim' },
            { icon: <Calendar />, label: '2025', sub: 'Devam Ediyor' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 + i * 0.1 }}
              className="text-center"
            >
              <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-white/10 flex items-center justify-center text-white">
                {item.icon}
              </div>
              <div className="text-white font-semibold">{item.label}</div>
              <div className="text-zinc-400 text-sm">{item.sub}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-zinc-400 text-sm">Keşfet</span>
        <ArrowRight className="w-5 h-5 text-zinc-400 rotate-90" />
      </motion.div>
    </section>
  );
};

// ==================== PROMO BANNER ====================
const PromoBanner = () => (
  <section className="relative py-6 px-4 border-y border-white/10 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-red-500/10">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-red-500 flex items-center justify-center animate-pulse">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold">Yılın Özel Fırsatı!</h3>
            <p className="text-zinc-300 text-sm">Bu ay proje yaptırana %10 indirim</p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-red-500 text-white font-medium shadow-lg shadow-orange-500/30"
        >
          Hemen İletişime Geç
        </motion.button>
      </motion.div>
    </div>
  </section>
);

// ==================== ABOUT SECTION ====================
const About = () => {
  return (
    <section className="relative py-24 md:py-32 px-4 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/projects/construction-site.png"
                alt="About Us"
                className="w-full h-[500px] object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />

              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-8 left-8 right-8 p-6 rounded-2xl bg-zinc-900/90 backdrop-blur-xl border border-zinc-800/50"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-red-500 flex items-center justify-center text-2xl font-bold">
                    28
                  </div>
                  <div>
                    <div className="text-white font-semibold text-lg">Yıllık Deneyim</div>
                    <div className="text-zinc-400">1995'ten beri</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
                Biz <span className="font-semibold text-amber-500">Kimiz?</span>
              </h2>
              <p className="text-xl text-zinc-300 leading-relaxed">
                1995'ten bu yana premium inşaat projelerinde güvenilir bir partner olduk.
                Her projede kalite, estetik ve fonksiyonelliği bir araya getiriyoruz.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { title: 'Kalite', desc: 'En yüksek standartlar' },
                { title: 'Güven', desc: '28 yıllık itibar' },
                { title: 'Zaman', desc: 'Vaktinde teslim' },
                { title: 'Tasarım', desc: 'Mimari mükemmellik' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-500/50 transition-colors"
                >
                  <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                  <p className="text-zinc-400 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-full bg-white text-zinc-950 font-semibold hover:bg-zinc-200 transition-colors"
            >
              Hikayemizi Keşfet
              <ArrowRight className="w-5 h-5 inline ml-2" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ==================== SERVICES SECTION ====================
const Services = () => {
  const services = [
    {
      title: 'Konut Projeleri',
      description: 'Lüks villa, apartman ve site inşaatı. Hayalinizdeki yaşam alanını tasarlıyoruz.',
      icon: '🏠',
      features: ['Villa İnşaatı', 'Apartman', 'Site Projeleri', 'Lüks Daireler'],
      image: '/images/projects/project-luxury-villa.png'
    },
    {
      title: 'Ticari Yapılar',
      description: 'Ofis, plaza ve alışveriş merkezi projeleri. İş dünyası için profesyonel çözümler.',
      icon: '🏢',
      features: ['Ofis Binaları', 'Plazalar', 'AVM', 'Mağazalar'],
      image: '/images/projects/project-commercial.png'
    },
    {
      title: 'Tadilat',
      description: 'Kapsamlı renovasyon ve restorasyon hizmetleri. Mevcut mekanlarınızı yeniliyoruz.',
      icon: '🔧',
      features: ['İç Tasarım', 'Yenileme', 'Restorasyon', 'Modernizasyon'],
      image: '/images/projects/project-renovation.png'
    },
    {
      title: 'Mimari Tasarım',
      description: 'Özel proje ve danışmanlık. Yaratıcı ve fonksiyonel mimari çözümler.',
      icon: '📐',
      features: ['Konsept Tasarım', 'Proje Çizimi', 'Danışmanlık', '3D Görselleştirme'],
      image: '/images/projects/project-architectural.png'
    },
  ];

  const [activeService, setActiveService] = useState(0);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-zinc-950/50">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 border border-amber-500/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 10 + i,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-light text-white mb-6">
            Ne <span className="font-semibold bg-gradient-to-r from-amber-500 to-red-500 bg-clip-text text-transparent">Yapıyoruz?</span>
          </h2>
          <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
            Her projeye özel, her detayı düşünülmüş çözümler sunuyoruz
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              onMouseEnter={() => setActiveService(index)}
              className="group relative"
            >
              <div className="relative h-full min-h-[450px] rounded-3xl overflow-hidden bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-xl transition-all duration-500 hover:border-amber-500/50">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/90 via-zinc-950/70 to-zinc-950" />
                </div>

                {/* Content */}
                <div className="relative h-full p-6 flex flex-col">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-red-500 flex items-center justify-center text-3xl mb-6"
                  >
                    {service.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-semibold text-white mb-4">{service.title}</h3>

                  {/* Description */}
                  <p className="text-zinc-300 text-sm mb-6 flex-grow">{service.description}</p>

                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.1 + i * 0.05 }}
                        className="flex items-center gap-2 text-zinc-400 text-sm"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Glow Effect */}
                  {activeService === index && (
                    <motion.div
                      layoutId="service-glow"
                      className="absolute inset-0 rounded-3xl bg-gradient-to-br from-amber-500/10 to-red-500/10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== PROJECTS SHOWCASE ====================
const ProjectsShowcase = () => {
  const [activeProject, setActiveProject] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const projects = [
    { title: 'Serafe Residence', category: 'Luxury Residential', image: '/images/projects/project-luxury-villa.png', year: '2024' },
    { title: 'Skyline Tower', category: 'Commercial', image: '/images/projects/project-commercial.png', year: '2023' },
    { title: 'Modern Renovation', category: 'Renovation', image: '/images/projects/project-renovation.png', year: '2024' },
    { title: 'Art Museum', category: 'Architectural', image: '/images/projects/project-architectural.png', year: '2023' },
  ];

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setActiveProject(prev => (prev + 1) % projects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoPlay, projects.length]);

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      {/* Light Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-light text-white mb-6">
            <span className="font-semibold bg-gradient-to-r from-amber-500 to-red-500 bg-clip-text text-transparent">Projelerimiz</span>
          </h2>
          <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
            Tamamlanan şaheserlerimiz ve devam eden projelerimiz
          </p>
        </motion.div>

        {/* Main Project Display */}
        <div className="relative mb-12">
          <motion.div
            key={activeProject}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden aspect-[21/9] shadow-2xl"
          >
            <img
              src={projects[activeProject].image}
              alt={projects[activeProject].title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />

            {/* Project Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-4 py-1 rounded-full bg-amber-500 text-zinc-950 font-semibold text-sm">
                    {projects[activeProject].category}
                  </span>
                  <span className="text-zinc-400">{projects[activeProject].year}</span>
                </div>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
                  {projects[activeProject].title}
                </h3>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setAutoPlay(!autoPlay)}
                    className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white text-sm hover:bg-white/20 transition-colors"
                  >
                    {autoPlay ? 'Durdur' : 'Oynat'}
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Floating Particles */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-amber-500 rounded-full"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + Math.random() * 40}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 2 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </motion.div>
        </div>

        {/* Project Thumbnails */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {projects.map((project, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1 }}
              onClick={() => setActiveProject(index)}
              className={`relative rounded-2xl overflow-hidden aspect-video transition-all duration-300 ${
                activeProject === index ? 'ring-4 ring-amber-500' : 'ring-2 ring-transparent'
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
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <div className="text-white text-xs font-medium truncate">{project.title}</div>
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

// ==================== STATS SECTION ====================
const StatsSection = () => {
  const stats = [
    { value: '150+', label: 'Tamamlanan Proje', icon: <Building2 /> },
    { value: '28', label: 'Yıllık Deneyim', icon: <Calendar /> },
    { value: '500+', label: 'Mutlu Müşteri', icon: <Users /> },
    { value: '12', label: 'Şehir', icon: <MapPin /> },
  ];

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-amber-500/10 via-zinc-950 to-red-500/10">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-amber-500/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, 30, 0],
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: 'spring' }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-red-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative p-8 rounded-3xl bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 text-center hover:border-amber-500/50 transition-all duration-500">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
                  className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-500 to-red-500 flex items-center justify-center text-white"
                >
                  {stat.icon}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-zinc-400">{stat.label}</div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== TESTIMONIALS GRID ====================
const TestimonialsGrid = () => {
  const testimonials = [
    {
      name: 'Ahmet Yılmaz',
      project: 'Serafe Residence',
      text: 'Hayalindeki evi tam olarak istediğim gibi teslim ettiler. Profesyonel ekip, zamanında teslim.',
      rating: 5,
    },
    {
      name: 'Ayşe Demir',
      project: 'Modern Renovation',
      text: 'Mükemmel işçilik, detaylara verilen önem gerçekten takdir edilesi. Kesinlikle tavsiye ederim.',
      rating: 5,
    },
    {
      name: 'Mehmet Kaya',
      project: 'Skyline Tower',
      text: 'Ticari projemizi hayata geçiren en iyi firma. Kalite ve zamanlama konusunda harikalar.',
      rating: 5,
    },
    {
      name: 'Zeynep Arslan',
      project: 'Villa Projesi',
      text: 'Tasarımdan teslimata kadar her aşamada mükemmel iletişim. Sonuç beklentilerimizin çok üzerinde.',
      rating: 5,
    },
  ];

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-light text-white mb-6">
            Müşteri <span className="font-semibold bg-gradient-to-r from-amber-500 to-red-500 bg-clip-text text-transparent">Yorumları</span>
          </h2>
          <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
            Mutlu müşterilerimizin geri bildirimleri
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, rotate: index % 2 === 0 ? -5 : 5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="relative p-6 rounded-2xl bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 hover:border-amber-500/50 transition-all duration-500 h-full">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-zinc-300 text-sm mb-6 leading-relaxed line-clamp-4">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div>
                  <div className="text-white font-semibold">{testimonial.name}</div>
                  <div className="text-zinc-500 text-xs">{testimonial.project}</div>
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
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-red-500/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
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
              <h2 className="text-5xl md:text-6xl font-light text-white mb-6">
                İletişime <span className="font-semibold text-amber-500">Geçin</span>
              </h2>
              <p className="text-xl text-zinc-300">
                Projenizi konuşalım. Size en uygun çözümü sunalım.
              </p>
            </div>

            <div className="space-y-6">
              <a href="tel:+905551234567" className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 hover:border-amber-500/50 transition-all group">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-red-500 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-zinc-400 text-sm mb-1">Telefon</div>
                  <div className="text-white text-lg font-semibold">+90 555 123 45 67</div>
                </div>
              </a>

              <a
                href="https://wa.me/905551234567?text=Merhaba%2C%20projem%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 hover:border-green-500/50 transition-all group"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-zinc-400 text-sm mb-1">WhatsApp</div>
                  <div className="text-white text-lg font-semibold">Hızlı İletişim</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-zinc-400 text-sm mb-1">Konum</div>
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
                className="p-12 rounded-3xl bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <Send className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-light text-white mb-4">Teşekkürler!</h3>
                <p className="text-zinc-300">
                  Mesajınız WhatsApp'a gönderildi. En kısa sürede size dönüş yapacağız.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 md:p-12 rounded-3xl bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 space-y-6">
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
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white font-semibold hover:shadow-lg hover:shadow-orange-500/30 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Gönderiliyor...' : 'WhatsApp\'a Gönder'}
                  <Send className="w-5 h-5 inline ml-2" />
                </button>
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
  <footer className="relative py-16 px-4 bg-zinc-950 border-t border-zinc-900">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="md:col-span-2">
          <h3 className="text-3xl font-light text-white mb-4">Premium <span className="font-semibold text-amber-500">İnşaat</span></h3>
          <p className="text-zinc-400 mb-6 max-w-md">
            1995'ten beri lüks inşaat ve mimari projelerde güvenilir partner. Kalite, estetik ve fonksiyonelliği bir araya getiriyoruz.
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
            <li className="text-zinc-400">Konut Projeleri</li>
            <li className="text-zinc-400">Ticari Yapılar</li>
            <li className="text-zinc-400">Tadilat</li>
            <li className="text-zinc-400">Mimari Tasarım</li>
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

// ==================== MOBILE BOTTOM BAR ====================
const MobileBottomBar = () => (
  <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-zinc-950/95 backdrop-blur-xl border-t border-zinc-800/50">
    <div className="flex items-center justify-center gap-3">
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
