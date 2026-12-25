import { useEffect, useState, useRef } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, CheckCircle2, Clock3, MapPin, Menu, ShieldCheck, Sparkles, Star, Wrench, Zap, Wind, Paintbrush, Truck, Hammer, Droplets, Home, X, Search, UserCheck, CalendarCheck } from "lucide-react";import './App.css'
import Dashboard from './pages/Dashboard.jsx'
import AuthPage from './pages/AuthPage.jsx'


const services = [
  {
    number: '01',
    name: 'Home Cleaning',
    description: 'Thoughtful cleaning for spaces that feel like home.',
    icon: Sparkles,
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '02',
    name: 'Electrical',
    description: 'Reliable electrical solutions, handled with care.',
    icon: Zap,
    image:
      'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '03',
    name: 'Plumbing',
    description: 'From small fixes to essential installations.',
    icon: Droplets,
    image:
      'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '04',
    name: 'Painting',
    description: 'Give your walls a fresh new perspective.',
    icon: Paintbrush,
    image:
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '05',
    name: 'Appliance Repair',
    description: 'Expert attention for everyday essentials.',
    icon: Wind,
    image:
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '06',
    name: 'Moving Help',
    description: 'Make your next move a little easier.',
    icon: Truck,
    image:
      'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=900&q=85',
  },
]

const providers = [
  {
    initials: 'AK',
    name: 'Arun Kumar',
    speciality: 'Electrical specialist',
    rating: '4.9',
    jobs: '180+ jobs',
    color: 'provider-one',
  },
  {
    initials: 'SR',
    name: 'Sanjay Raj',
    speciality: 'Home maintenance',
    rating: '4.8',
    jobs: '140+ jobs',
    color: 'provider-two',
  },
  {
    initials: 'MP',
    name: 'Manoj Prakash',
    speciality: 'Plumbing specialist',
    rating: '5.0',
    jobs: '95+ jobs',
    color: 'provider-three',
  },
]

const reviews = [
  {
    quote:
      'Booking a service was surprisingly simple. The provider arrived on time and did a wonderful job.',
    name: 'Priya S.',
    role: 'Customer',
    initials: 'PS',
  },
  {
    quote:
      'I could compare services and understand the details before booking. A very smooth experience.',
    name: 'Rahul M.',
    role: 'Customer',
    initials: 'RM',
  },
  {
    quote:
      'The process felt organised from the first request to the final completion. Really convenient.',
    name: 'Divya R.',
    role: 'Customer',
    initials: 'DR',
  },
]

const bookingSteps = [
  {
    number: '01',
    title: 'Explore',
    description: 'Find the service you need and discover available professionals.',
  },
  {
    number: '02',
    title: 'Choose',
    description: 'Compare profiles, pricing and service details before deciding.',
  },
  {
    number: '03',
    title: 'Book',
    description: 'Send your booking request and receive confirmation.',
  },
  {
    number: '04',
    title: 'Relax',
    description: 'Track progress and enjoy a service completed with care.',
  },
]

const roadmapSteps = [
  {
    number: "01",
    title: "Explore Services",
    description:
      "Discover the services you need, all in one convenient place.",
    icon: Search,
    position: "top-left",
  },
  {
    number: "02",
    title: "Choose a Provider",
    description:
      "Browse available professionals and choose the right service provider.",
    icon: UserCheck,
    position: "top-right",
  },
  {
    number: "03",
    title: "Book Your Slot",
    description:
      "Select a suitable appointment slot and submit your booking request.",
    icon: CalendarCheck,
    position: "bottom-right",
  },
  {
    number: "04",
    title: "Enjoy the Service",
    description:
      "Get your service completed and enjoy a seamless experience.",
    icon: Sparkles,
    position: "bottom-left",
  },
];

function BookingRoadmap() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("roadmap-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    section
      .querySelectorAll(".roadmap-milestone")
      .forEach((item) => observer.observe(item));

    const pathObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("roadmap-started");
          pathObserver.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    pathObserver.observe(section);

    return () => {
      observer.disconnect();
      pathObserver.disconnect();
    };
  }, []);

  return (
    <section className="se-roadmap" ref={sectionRef}>
      <div className="roadmap-heading">
        <span className="roadmap-eyebrow">
          THE BOOKING JOURNEY
        </span>

        <h2>
          Simple steps.
          <span> Seamless experience.</span>
        </h2>

        <p>
          From finding the right service to getting the job done,
          your journey with ServeEase is effortless.
        </p>
      </div>

      <div className="roadmap-track">
        {/* Curved connecting route */}
        <svg
          className="roadmap-svg"
          viewBox="0 0 1000 500"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="roadmapGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#c7a65b" />
              <stop offset="50%" stopColor="#21a67a" />
              <stop offset="100%" stopColor="#c7a65b" />
            </linearGradient>
          </defs>

          <path
            className="roadmap-path-base"
            d="
              M 100 115
              C 280 35, 720 35, 900 115
              C 1000 170, 1000 330, 900 385
              C 720 465, 280 465, 100 385
            "
          />

          <path
            className="roadmap-path-progress"
            d="
              M 100 115
              C 280 35, 720 35, 900 115
              C 1000 170, 1000 330, 900 385
              C 720 465, 280 465, 100 385
            "
          />
        </svg>

        <div className="roadmap-grid">
          {roadmapSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                className={`roadmap-milestone ${step.position}`}
                key={step.number}
                style={{ "--step-delay": `${index * 0.35}s` }}
              >
                <div className="roadmap-node">
                  <span>{step.number}</span>
                </div>

                <div className="roadmap-card">
                  <div className="roadmap-card-top">
                    <div className="roadmap-icon">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>

                    <span className="roadmap-step-label">
                      STEP {step.number}
                    </span>
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  <div className="roadmap-card-line" />
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="roadmap-footer">
        <span className="roadmap-footer-dot" />
        <p>Your next service is just a few steps away.</p>
      </div>
    </section>
  );
}

function Reveal({ children, className = '', delay = 0 }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function CinematicIntro({ onFinish }) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      const timer = setTimeout(onFinish, 900)
      return () => clearTimeout(timer)
    }

    const timer = setTimeout(onFinish, 5900)
    return () => clearTimeout(timer)
  }, [onFinish, reducedMotion])

  return (
    <motion.div
      className="cinematic-intro"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: 'blur(10px)',
        transition: { duration: 0.9, ease: [0.7, 0, 0.2, 1] },
      }}
    >
      <div className="intro-grain" />
      <div className="intro-glow intro-glow-one" />
      <div className="intro-glow intro-glow-two" />
      <div className="intro-orbit orbit-one" />
      <div className="intro-orbit orbit-two" />

      <div className="intro-topline">
        <span>AN EVERYDAY EXPERIENCE, REIMAGINED</span>
        <span>EST. 2026</span>
      </div>

      <button className="intro-skip" onClick={onFinish}>
        Skip intro <ArrowUpRight size={15} />
      </button>

      <div className="intro-content">
        <motion.div
          className="intro-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          A NEW STANDARD OF CONVENIENCE
        </motion.div>

        <div className="intro-title-wrap">
          <motion.div
            className="intro-light"
            initial={{ x: '-120%', opacity: 0 }}
            animate={{ x: '120%', opacity: [0, 1, 1, 0] }}
            transition={{ delay: 1.3, duration: 2.2, ease: 'easeInOut' }}
          />

          <h1 className="intro-title" aria-label="ServeEase">
            {'SERVEEASE'.split('').map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                initial={{
                  opacity: 0,
                  y: 55,
                  rotateX: -65,
                  filter: 'blur(12px)',
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  filter: 'blur(0px)',
                }}
                transition={{
                  delay: 0.65 + index * 0.13,
                  duration: 0.85,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>
        </div>

        <motion.div
          className="intro-rule"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 170, opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
        />

        <motion.p
          className="intro-tagline"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.35, duration: 1 }}
        >
          Every service. One seamless experience.
        </motion.p>

        <motion.div
          className="intro-bottom-note"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 3.1, duration: 1 }}
        >
          <span>MADE FOR THE WAY YOU LIVE</span>
          <span className="intro-scroll-line" />
          <span>WELCOME</span>
        </motion.div>
      </div>
    </motion.div>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a href="#home" className="brand" onClick={closeMenu}>
        <span className="brand-mark">S</span>
        <span className="brand-name">
          Serve<span>Ease.</span>
        </span>
      </a>

      <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`}>
        <a href="#about" onClick={closeMenu}>Our story</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#how-it-works" onClick={closeMenu}>How it works</a>
        <a href="#providers" onClick={closeMenu}>Professionals</a>
        <a href="#reviews" onClick={closeMenu}>Reviews</a>
      </nav>

      <div className="header-auth-actions">
        <a href="/login" className="header-login">Log in</a>
        <a href="/register" className="header-cta">
          Get started <ArrowUpRight size={16} />
        </a>
      </div>

      <button
        className="mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>
    </header>
  )
}

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading ${light ? 'heading-light' : ''}`}>
      <span className="eyebrow"><span />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function App() {
  const [showIntro, setShowIntro] = useState(false)
  const [introChecked, setIntroChecked] = useState(false)

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('serveease-intro-seen')
    if (!hasSeenIntro) setShowIntro(true)
    setIntroChecked(true)
  }, [])

  const finishIntro = () => {
    sessionStorage.setItem('serveease-intro-seen', 'true')
    setShowIntro(false)
  }

  if (!introChecked) {
    return <div className="app-loading" />
  }

  const currentPath = window.location.pathname.replace(/\/$/, '') || '/'
  if (currentPath === '/login' || currentPath === '/register') {
    return <AuthPage mode={currentPath === '/login' ? 'login' : 'register'} />
  }

  const dashboardMatch = currentPath.match(/^\/(customer|provider|admin)$/)
  if (dashboardMatch) {
    return <Dashboard role={dashboardMatch[1]} />
  }

  return (
    <>
      <AnimatePresence>
        {showIntro && <CinematicIntro onFinish={finishIntro} />}
      </AnimatePresence>

      <motion.main
        className="website"
        initial={showIntro ? { opacity: 0 } : { opacity: 1 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, delay: showIntro ? 0.25 : 0 }}
      >
        <Header />

        <section className="hero-section" id="home">
          <div className="hero-image" />
          <div className="hero-overlay" />
          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />

          <div className="hero-content page-container">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25 }}
            >
              <span className="eyebrow hero-eyebrow">
                <span /> THE ART OF EASY LIVING
              </span>
              <h1>
                Your home.
                <br />
                Your comfort.
                <br />
                <em>Our expertise.</em>
              </h1>
              <p>
                The right professionals for the things that matter at home.
                Discover, compare and book trusted local services with ease.
              </p>

              <div className="hero-actions">
                <a href="#services" className="button button-gold">
                  Explore services <ArrowUpRight size={17} />
                </a>
                <a href="#how-it-works" className="text-link light-link">
                  Discover how it works <ArrowRight size={16} />
                </a>
              </div>

              <div className="hero-trust">
                <div className="trust-icon"><ShieldCheck size={18} /></div>
                <span>Designed around trust, convenience and care.</span>
              </div>
            </motion.div>

            <motion.div
              className="hero-side-note"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 1 }}
            >
              <span>01 / 04</span>
              <span className="side-note-line" />
              <span>SIMPLIFY YOUR EVERYDAY</span>
            </motion.div>
          </div>

          <a href="#about" className="hero-scroll">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>

          <div className="hero-bottom-label">
            <span>LOCAL PROFESSIONALS</span>
            <span className="gold-dot" />
            <span>ONE SEAMLESS PLATFORM</span>
          </div>
        </section>

        <section className="about-section section-padding" id="about">
          <div className="page-container about-grid">
            <Reveal className="about-visual">
              <div className="about-photo" />
              <div className="about-photo-frame" />
              <div className="about-number">
                <span>THE</span>
                <strong>NEW</strong>
                <span>EVERYDAY</span>
              </div>
              <div className="about-caption">
                <span>01</span>
                <span>MADE TO MAKE LIFE EASIER</span>
              </div>
            </Reveal>

            <Reveal className="about-copy" delay={0.15}>
              <SectionHeading
                eyebrow="A BETTER WAY TO GET THINGS DONE"
                title={<>Life is busy.<br /><em>Getting help</em> shouldn't be.</>}
                description="ServeEase brings everyday local services and skilled professionals together in one convenient place."
              />
              <p className="body-copy">
                Finding someone reliable for a home service can take time.
                Searching, comparing and coordinating should not be another
                task on your list.
              </p>
              <p className="body-copy">
                ServeEase makes the process simpler. Explore services, view
                professional profiles, understand pricing and send a booking
                request — all through one organised experience.
              </p>

              <a href="#how-it-works" className="text-link dark-link">
                Get to know the process <ArrowUpRight size={17} />
              </a>

              <div className="about-values">
                <div>
                  <ShieldCheck size={20} />
                  <span>Trust-led</span>
                </div>
                <div>
                  <Clock3 size={20} />
                  <span>Time-saving</span>
                </div>
                <div>
                  <Sparkles size={20} />
                  <span>Effortless</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <BookingRoadmap />

        <section className="services-section section-padding" id="services">
          <div className="page-container">
            <Reveal>
              <div className="services-heading-row">
                <SectionHeading
                  eyebrow="EVERYDAY NEEDS, ONE PLACE"
                  title={<>The right help for <em>every space.</em></>}
                  description="Explore a range of essential services, all brought together for a more convenient experience."
                />
                <a href="#booking" className="text-link dark-link desktop-service-link">
                  Explore all services <ArrowUpRight size={17} />
                </a>
              </div>
            </Reveal>

            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <Reveal key={service.number} delay={index * 0.07}>
                    <a href="#booking" className="service-card">
                      <div
                        className="service-image"
                        style={{ backgroundImage: `url("${service.image}")` }}
                      />
                      <div className="service-image-shade" />
                      <div className="service-card-top">
                        <span>{service.number}</span>
                        <span className="service-icon"><Icon size={19} /></span>
                      </div>
                      <div className="service-card-bottom">
                        <h3>{service.name}</h3>
                        <p>{service.description}</p>
                        <span className="service-explore">
                          Discover service <ArrowUpRight size={16} />
                        </span>
                      </div>
                    </a>
                  </Reveal>
                )
              })}
            </div>

            <div className="mobile-service-link">
              <a href="#booking" className="text-link dark-link">
                Explore all services <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="discovery-section section-padding" id="providers">
          <div className="page-container discovery-grid">
            <Reveal className="discovery-copy">
              <SectionHeading
                eyebrow="YOUR NEIGHBOURHOOD, CONNECTED"
                title={<>Good help is <em>closer</em> than you think.</>}
                description="Discover local professionals, explore their service details and find the right match for your needs."
                light
              />
              <p className="discovery-body">
                Browse professionals by service and location. Compare profiles,
                understand what they offer and make an informed booking request.
              </p>
              <a href="#booking" className="button button-gold">
                Find a professional <ArrowUpRight size={17} />
              </a>
            </Reveal>

            <Reveal className="discovery-visual" delay={0.15}>
              <div className="map-panel">
                <div className="map-topbar">
                  <div>
                    <span className="map-overline">DISCOVER NEAR YOU</span>
                    <strong>Local professionals</strong>
                  </div>
                  <span className="map-live"><span /> DEMO VIEW</span>
                </div>

                <div className="map-art">
                  <div className="map-road road-one" />
                  <div className="map-road road-two" />
                  <div className="map-road road-three" />
                  <div className="map-block block-one" />
                  <div className="map-block block-two" />
                  <div className="map-block block-three" />
                  <div className="map-block block-four" />
                  <div className="map-block block-five" />
                  <div className="map-water" />

                  <div className="map-pin pin-one"><Wrench size={15} /></div>
                  <div className="map-pin pin-two"><Droplets size={15} /></div>
                  <div className="map-pin pin-three"><Sparkles size={15} /></div>
                  <div className="map-center">
                    <span />
                    <small>YOUR AREA</small>
                  </div>

                  <div className="map-location-label label-one">Electrical</div>
                  <div className="map-location-label label-two">Plumbing</div>
                </div>

                <div className="map-footer">
                  <div className="map-footer-icon"><MapPin size={18} /></div>
                  <div>
                    <strong>Explore services around you</strong>
                    <span>Find professionals by service area</span>
                  </div>
                  <ArrowUpRight size={18} />
                </div>
              </div>
              <div className="discovery-note">
                <span className="gold-dot" />
                A clearer way to find the right help.
              </div>
            </Reveal>
          </div>
        </section>

        <section className="stats-section">
          <div className="page-container stats-grid">
            <Reveal>
              <div className="stat-item">
                <span className="stat-number">01</span>
                <strong>One platform</strong>
                <p>For everyday service needs</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="stat-item">
                <span className="stat-number">04</span>
                <strong>Simple steps</strong>
                <p>From discovery to completion</p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="stat-item">
                <span className="stat-number">360°</span>
                <strong>Better visibility</strong>
                <p>Profiles, services and booking status</p>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="stat-item">
                <span className="stat-number">∞</span>
                <strong>More convenience</strong>
                <p>Designed around your everyday</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="professionals-section section-padding">
          <div className="page-container">
            <Reveal>
              <div className="professionals-heading">
                <SectionHeading
                  eyebrow="THE PEOPLE BEHIND THE SERVICE"
                  title={<>Skilled hands. <em>Thoughtful work.</em></>}
                  description="Get to know the professionals who can help take care of your everyday service needs."
                />
                <span className="demo-label">SAMPLE PROFILES</span>
              </div>
            </Reveal>

            <div className="provider-grid">
              {providers.map((provider, index) => (
                <Reveal key={provider.initials} delay={index * 0.1}>
                  <article className="provider-card">
                    <div className={`provider-avatar ${provider.color}`}>
                      {provider.initials}
                      <span className="provider-verified"><Check size={12} /></span>
                    </div>
                    <div className="provider-details">
                      <div className="provider-rating"><Star size={14} fill="currentColor" /> {provider.rating}</div>
                      <h3>{provider.name}</h3>
                      <p>{provider.speciality}</p>
                      <span className="provider-jobs">{provider.jobs}</span>
                    </div>
                    <a href="#booking" className="provider-link" aria-label={`View ${provider.name}`}>
                      <ArrowUpRight size={18} />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="reviews-section section-padding" id="reviews">
          <div className="page-container">
            <Reveal>
              <SectionHeading
                eyebrow="THE EXPERIENCE MATTERS"
                title={<>A little more ease. <em>A lot more peace.</em></>}
                description="Here's what a smoother service experience can feel like."
              />
            </Reveal>

            <div className="reviews-grid">
              {reviews.map((review, index) => (
                <Reveal key={review.initials} delay={index * 0.1}>
                  <article className="review-card">
                    <div className="review-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <span className="review-quote-mark">“</span>
                    <blockquote>{review.quote}</blockquote>
                    <div className="review-person">
                      <div className="review-avatar">{review.initials}</div>
                      <div>
                        <strong>{review.name}</strong>
                        <span>{review.role} · Sample review</span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="role-entry-section">
          <div className="page-container">
            <div className="role-entry-heading">
              <span className="eyebrow"><span /> STEP INTO SERVEEASE</span>
              <h2>One platform. <em>Three experiences.</em></h2>
              <p>Explore the dedicated workspace for every role in the service journey.</p>
            </div>
            <div className="role-entry-grid">
              <a href="/customer"><span>01 / CUSTOMER</span><strong>Find the help you need.</strong><small>Discover services, book appointments and follow every update.</small><b>Enter customer space <ArrowUpRight size={15} /></b></a>
              <a href="/provider"><span>02 / PROVIDER</span><strong>Grow your service business.</strong><small>Manage requests, services, schedules and customer experiences.</small><b>Enter provider space <ArrowUpRight size={15} /></b></a>
              <a href="/admin"><span>03 / ADMIN</span><strong>Oversee the ecosystem.</strong><small>Review providers, monitor bookings and maintain platform quality.</small><b>Enter admin space <ArrowUpRight size={15} /></b></a>
            </div>
          </div>
        </section>

        <section className="role-access-section" id="workspaces">
          <div className="page-container">
            <div className="role-access-heading">
              <span className="eyebrow"><span /> SERVEEASE WORKSPACES</span>
              <h2>One platform. <em>Three experiences.</em></h2>
              <p>Choose the workspace that matches the way you use ServeEase.</p>
            </div>
            <div className="role-access-grid">
              <a className="role-access-card" href="/login?role=customer">
                <span className="role-access-number">01 / CUSTOMER</span>
                <h3>Find help for home.</h3>
                <p>Discover trusted services, request appointments and follow every booking.</p>
                <span className="role-access-link">Customer workspace <ArrowUpRight size={16}/></span>
              </a>
              <a className="role-access-card" href="/login?role=provider">
                <span className="role-access-number">02 / PROVIDER</span>
                <h3>Grow your service.</h3>
                <p>Manage your offerings, availability and incoming customer requests.</p>
                <span className="role-access-link">Provider workspace <ArrowUpRight size={16}/></span>
              </a>
              <a className="role-access-card" href="/login?role=admin">
                <span className="role-access-number">03 / ADMIN</span>
                <h3>Oversee the platform.</h3>
                <p>Review provider applications, monitor bookings and manage categories.</p>
                <span className="role-access-link">Admin workspace <ArrowUpRight size={16}/></span>
              </a>
            </div>
          </div>
        </section>

        <section className="final-cta-section" id="booking">
          <div className="cta-glow" />
          <div className="page-container final-cta-content">
            <Reveal>
              <span className="eyebrow cta-eyebrow"><span /> MAKE ROOM FOR WHAT MATTERS</span>
              <h2>
                Let everyday life
                <br />
                feel a little <em>easier.</em>
              </h2>
              <p>
                Discover the right local service and take the first step
                towards a more effortless experience.
              </p>
              <a href="#services" className="button button-gold">
                Explore ServeEase <ArrowUpRight size={17} />
              </a>
            </Reveal>
          </div>
          <div className="cta-watermark">SE</div>
        </section>

        <footer className="site-footer">
          <div className="page-container">
            <div className="footer-main">
              <div className="footer-brand-column">
                <a href="#home" className="brand footer-brand">
                  <span className="brand-mark">S</span>
                  <span className="brand-name">Serve<span>Ease.</span></span>
                </a>
                <p>
                  Bringing local services and everyday convenience together,
                  one seamless experience at a time.
                </p>
              </div>

              <div className="footer-links">
                <div>
                  <span className="footer-heading">EXPLORE</span>
                  <a href="#about">Our story</a>
                  <a href="#services">Services</a>
                  <a href="#how-it-works">How it works</a>
                </div>
                <div>
                  <span className="footer-heading">DISCOVER</span>
                  <a href="#providers">Professionals</a>
                  <a href="#reviews">Customer stories</a>
                  <a href="#booking">Get started</a>
                </div>
                <div>
                  <span className="footer-heading">THE PLATFORM</span>
                  <span>Customer experience</span>
                  <span>Provider network</span>
                  <span>Service discovery</span>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <span>© 2026 SERVEEASE. ALL RIGHTS RESERVED.</span>
              <span>DESIGNED FOR BETTER EVERYDAYS.</span>
              <a href="#home">BACK TO TOP ↑</a>
            </div>
          </div>
        </footer>
      </motion.main>
    </>
  )
}

export default App
