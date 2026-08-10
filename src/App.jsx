import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, Mail, Phone, Briefcase, Code, Video, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.5) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 rounded-[3rem] px-6 py-3 flex items-center gap-8 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl border border-primary/10 text-textDark shadow-lg'
          : 'bg-transparent text-background'
      }`}
    >
      <div className="font-sans font-bold tracking-tighter text-xl">MM.</div>
      <div className="hidden md:flex items-center gap-6 text-sm font-medium">
        <a href="#about" className="hover:-translate-y-[1px] transition-transform">À propos</a>
        <a href="#experience" className="hover:-translate-y-[1px] transition-transform">Expérience</a>
        <a href="#skills" className="hover:-translate-y-[1px] transition-transform">Compétences</a>
      </div>
      <a
        href="#contact"
        className="px-5 py-2 rounded-[2rem] bg-accent text-white font-medium text-sm hover:scale-[1.03] transition-transform duration-300"
        style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
      >
        Télécharger CV
      </a>
    </nav>
  );
};

const Hero = () => {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-elem', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.2
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-[100dvh] w-full bg-primary flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop" 
          alt="Texture" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary to-primary"></div>
      </div>
      
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl">
        <div className="hero-elem w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-accent/50 flex items-center justify-center bg-primary/80 backdrop-blur-sm mb-8 overflow-hidden">
          <span className="text-4xl text-accent font-bold font-sans">MM</span>
        </div>
        
        <h1 className="hero-elem text-5xl md:text-7xl lg:text-8xl font-sans font-bold text-background mb-4 tracking-tighter" style={{ textShadow: '0 0 40px rgba(123, 97, 255, 0.4)' }}>
          Médiateur Mukindjwa
        </h1>
        
        <h2 className="hero-elem text-2xl md:text-4xl font-serif italic text-background/80 mb-10 max-w-3xl">
          Ingénieur réseaux & télécoms, Expert IA, Web entrepreneur et Créateur de contenus
        </h2>
        
        <div className="hero-elem flex flex-wrap justify-center gap-4 md:gap-8 text-accent font-mono text-sm md:text-base mb-12">
          <span>[6+ ans d'expérience]</span>
          <span className="hidden md:inline">|</span>
          <span>[15+ projets]</span>
          <span className="hidden md:inline">|</span>
          <span>[Tanzanie]</span>
        </div>
        
        <div className="hero-elem flex flex-col sm:flex-row gap-4">
          <a href="#contact" className="px-8 py-4 rounded-[2rem] bg-accent text-white font-medium flex items-center gap-2 hover:scale-[1.03] transition-transform duration-300" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
            Télécharger CV <Download size={18} />
          </a>
          <a href="#contact" className="px-8 py-4 rounded-[2rem] border border-background/20 text-background font-medium hover:bg-background/10 transition-colors duration-300">
            Me contacter
          </a>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-elem', {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 70%',
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={container} className="py-32 px-6 bg-background text-textDark">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 md:gap-24">
        <div className="about-elem md:w-1/3 flex items-start">
          <h2 className="text-5xl md:text-7xl font-serif italic text-primary leading-tight">À propos<br/>de moi.</h2>
        </div>
        <div className="hidden md:block w-[2px] bg-accent/20"></div>
        <div className="about-elem md:w-2/3 flex flex-col justify-center">
          <p className="text-lg md:text-xl font-sans text-textDark/80 leading-relaxed mb-6">
            Je suis Ingénieur réseaux & télécoms, Expert IA, et passionné par la transmission des savoirs. Mon parcours est guidé par une curiosité constante pour les nouvelles technologies et un désir profond de créer des solutions impactantes.
          </p>
          <p className="text-lg md:text-xl font-sans text-textDark/80 leading-relaxed">
            Que ce soit à travers le déploiement d'infrastructures Cisco complexes, le développement d'applications basées sur l'intelligence artificielle, ou mes vidéos éducatives sur YouTube, mon objectif est d'innover, d'optimiser et de partager mon expertise avec la communauté.
          </p>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const container = useRef(null);
  
  const experiences = [
    {
      period: "2021 - Présent",
      title: "Expert IA & Web Entrepreneur",
      company: "Freelance",
      desc: "Développement de solutions web modernes intégrant des modèles d'intelligence artificielle. Création de plateformes innovantes pour répondre aux besoins spécifiques des entreprises."
    },
    {
      period: "2019 - Présent",
      title: "Formateur IT & Créateur de Contenu",
      company: "YouTube & Académies Locales",
      desc: "Transmission de connaissances sur les réseaux informatiques, la cybersécurité et l'administration serveur (RADIUS, TACACS). Plus de 10k abonnés sur YouTube."
    },
    {
      period: "2018 - 2021",
      title: "Ingénieur Réseaux & Télécoms",
      company: "Diverses Entreprises",
      desc: "Conception, déploiement et maintenance d'infrastructures réseaux complexes. Configuration d'équipements Cisco, gestion de la sécurité et assurance qualité."
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.exp-card').forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          x: i % 2 === 0 ? -50 : 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
        
        gsap.from(card.querySelector('.exp-dot'), {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          scale: 0,
          opacity: 0,
          duration: 0.5,
          delay: 0.5,
          ease: 'back.out(2)'
        });
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={container} className="py-32 px-6 bg-primary text-background overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-serif italic text-center mb-24 text-accent">Parcours Professionnel</h2>
        
        <div className="relative">
          {/* Ligne centrale */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-accent/30 md:-translate-x-1/2"></div>
          
          <div className="flex flex-col gap-12 md:gap-24">
            {experiences.map((exp, i) => (
              <div key={i} className={`exp-card relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="md:w-1/2"></div>
                
                {/* Dot */}
                <div className="exp-dot absolute left-4 md:left-1/2 top-8 w-4 h-4 rounded-full bg-accent -translate-x-[7px] md:-translate-x-1/2 shadow-[0_0_15px_rgba(123,97,255,0.8)] z-10"></div>
                
                <div className={`md:w-1/2 pl-12 md:pl-0 ${i % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                  <div className="bg-primary border border-accent/20 p-8 rounded-[2rem] hover:scale-[1.01] hover:shadow-[0_10px_30px_-15px_rgba(123,97,255,0.3)] transition-all duration-300">
                    <div className="font-mono text-accent mb-2">{exp.period}</div>
                    <h3 className="text-2xl font-sans font-bold mb-1">{exp.title}</h3>
                    <div className="text-background/60 font-sans mb-4">{exp.company}</div>
                    <p className="text-background/80 leading-relaxed">{exp.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const container = useRef(null);
  
  const skills = [
    { name: "Réseaux Cisco", value: 90 },
    { name: "Intelligence Artificielle", value: 85 },
    { name: "Création de contenu", value: 80 },
    { name: "Développement Web", value: 85 },
    { name: "Administration Serveur", value: 75 }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.skill-card').forEach((card, i) => {
        const value = skills[i].value;
        const circle = card.querySelector('.skill-circle');
        const number = card.querySelector('.skill-number');
        
        ScrollTrigger.create({
          trigger: card,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(card, 
              { y: 30, opacity: 0 }, 
              { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
            );
            
            gsap.to(circle, {
              strokeDashoffset: 283 - (283 * value) / 100,
              duration: 1.5,
              ease: 'power2.out',
              delay: 0.2
            });
            
            gsap.to(number, {
              innerHTML: value,
              duration: 1.5,
              ease: 'power2.out',
              delay: 0.2,
              snap: { innerHTML: 1 },
              onUpdate: function() {
                number.innerHTML = Math.round(this.targets()[0].innerHTML) + '%';
              }
            });
          }
        });
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={container} className="py-32 px-6 bg-background text-textDark">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-serif italic text-center mb-24 text-primary">Tableau de Bord</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center">
          {skills.map((skill, i) => (
            <div key={i} className={`skill-card bg-white p-8 rounded-[2rem] shadow-sm flex flex-col items-center gap-6 ${i >= 3 ? 'md:col-span-1.5' : ''}`}>
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#F0EFF4" strokeWidth="8" />
                  <circle 
                    className="skill-circle" 
                    cx="50" cy="50" r="45" fill="none" 
                    stroke="#7B61FF" strokeWidth="8" strokeLinecap="round"
                    strokeDasharray="283" strokeDashoffset="283"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="skill-number font-mono text-2xl font-bold">0%</span>
                </div>
              </div>
              <h3 className="font-sans font-bold text-center text-lg">{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  const container = useRef(null);
  
  const edu = [
    { year: "2021", degree: "Ingénierie des Télécommunications et Management", school: "Hope Africa University" },
    { year: "2020", degree: "Planification, suivi et évaluation de projets", school: "Sokoine University of Agriculture" }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.edu-card', {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 px-6 bg-primary text-background">
      <div ref={container} className="max-w-4xl mx-auto flex flex-col gap-6">
        <h2 className="text-3xl font-serif italic text-accent mb-8">Les Fondations</h2>
        
        {edu.map((item, i) => (
          <div key={i} className="edu-card bg-background/5 border border-background/10 p-8 rounded-[2rem] flex flex-col md:flex-row md:items-center gap-4 hover:bg-background/10 transition-colors">
            <div className="font-mono text-accent md:w-32 text-lg">{item.year}</div>
            <div className="flex-1">
              <h3 className="text-xl font-sans font-bold mb-1">{item.degree}</h3>
              <p className="text-background/60">{item.school}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-icon', {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 80%',
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out'
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={container} className="py-32 px-6 bg-background text-textDark text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="text-6xl md:text-8xl font-serif italic text-primary mb-12">Travaillons ensemble</h2>
        
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {[
            { icon: <Mail size={24} />, label: "Email", href: "#" },
            { icon: <Phone size={24} />, label: "Téléphone", href: "#" },
            { icon: <Briefcase size={24} />, label: "LinkedIn", href: "#" },
            { icon: <Code size={24} />, label: "GitHub", href: "#" },
            { icon: <Video size={24} />, label: "YouTube", href: "#" }
          ].map((item, i) => (
            <a key={i} href={item.href} className="contact-icon flex items-center gap-3 px-6 py-4 rounded-[2rem] bg-white shadow-sm hover:scale-[1.05] hover:shadow-md transition-all duration-300 hover:text-accent group">
              {item.icon}
              <span className="font-sans font-medium group-hover:underline underline-offset-4">{item.label}</span>
            </a>
          ))}
        </div>
        
        <a href="#" className="px-12 py-6 rounded-[3rem] bg-accent text-white text-xl font-medium flex items-center gap-3 hover:scale-[1.03] transition-transform duration-300 shadow-[0_10px_40px_-10px_rgba(123,97,255,0.6)]" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
          Envoyer un message <ArrowRight size={24} />
        </a>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary text-background py-12 px-6 rounded-t-[4rem] flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="font-sans text-background/60">
        © {new Date().getFullYear()} Médiateur Mukindjwa. Fait avec le vibe coding.
      </div>
      <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-background/10 border border-background/20 font-mono text-sm">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        En ligne
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="relative min-h-screen">
      <div className="noise-overlay"></div>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
