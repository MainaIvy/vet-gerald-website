import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  MessageCircle,
  ShoppingCart,
  PawPrint,
  Stethoscope,
  Syringe,
  Pill,
  Bug,
  HeartPulse,
  Scissors,
  MessageCircleHeart,
  Tractor,
  ArrowRight,
  Home,
} from 'lucide-react'
import Header from '../components/Header'
import EmergencyStrip from '../components/EmergencyStrip'
import Footer from '../components/Footer'
import { PRODUCTS, SHOW_PRICES } from '../data/products'

const WHATSAPP_NUMBER = '254796000868'
const PHONE_NUMBER = '+254796000868'

const SERVICES = [
  {
    key: 'vaccinations',
    name: 'Vaccinations (cats and dogs)',
    description: 'Core vaccinations for cats and dogs.',
    icon: <Syringe className="w-8 h-8" />,
  },
  {
    key: 'deworming',
    name: 'Deworming',
    description: 'Routine deworming for your pet.',
    icon: <Pill className="w-8 h-8" />,
  },
  {
    key: 'tick-flea',
    name: 'Tick and flea treatment',
    description: 'Tick and flea treatment for your pet.',
    icon: <Bug className="w-8 h-8" />,
  },
  {
    key: 'sickness',
    name: 'Treatment for sickness',
    description: 'Examination and treatment when your pet is unwell.',
    icon: <Stethoscope className="w-8 h-8" />,
  },
  {
    key: 'spay-neuter',
    name: 'Spaying and neutering',
    description: 'Spaying and neutering for cats and dogs.',
    icon: <HeartPulse className="w-8 h-8" />,
  },
  {
    key: 'minor-surgery',
    name: 'Minor surgeries',
    description: 'Minor surgical procedures.',
    icon: <Scissors className="w-8 h-8" />,
  },
  {
    key: 'consultation',
    name: 'Consultations',
    description: 'Check-ups and advice for your pet.',
    icon: <MessageCircleHeart className="w-8 h-8" />,
  },
  {
    key: 'livestock',
    name: 'Treatment of livestock and farm animals',
    description: 'Treatment for livestock and farm animals. Message us to check availability.',
    icon: <Tractor className="w-8 h-8" />,
    label: 'Livestock',
  },
]

const HOUSE_CALL_STEPS = [
  {
    number: '1',
    title: 'Message us on WhatsApp',
    body: 'Tell us about your pet and where you are.',
    icon: <MessageCircle className="w-7 h-7" />,
  },
  {
    number: '2',
    title: 'Vet Gerald comes to you',
    body: 'We visit your pet at your home.',
    icon: <Home className="w-7 h-7" />,
  },
  {
    number: '3',
    title: 'Care and advice',
    body: 'Treatment, plus advice on what to do next.',
    icon: <Stethoscope className="w-7 h-7" />,
  },
]

const SHOP_ITEMS = [
  {
    name: 'Pet accessories',
    description: 'Collars, leads, bowls, toys and beds.',
    icon: <ShoppingCart className="w-8 h-8" />,
  },
  {
    name: 'Broken rice',
    description: 'Quality broken rice.',
    icon: <RiceIcon className="w-8 h-8" />,
  },
  {
    name: 'Chicken feet and heads',
    description: 'Chicken feet and heads.',
    icon: <ChickenIcon className="w-8 h-8" />,
  },
  {
    name: 'Commercial dog food',
    description: 'Complete commercial dog food.',
    icon: <DogFoodIcon className="w-8 h-8" />,
  },
  {
    name: 'Commercial cat food',
    description: 'Complete commercial cat food.',
    icon: <CatFoodIcon className="w-8 h-8" />,
  },
]

const ScrollReveal = ({ children, delay = 0 }) => {
  const ref = useRef(null)
  const revealed = useRef(false)

  const handleScroll = useCallback(() => {
    if (revealed.current) return
    const element = ref.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    if (rect.top < window.innerHeight - 100) {
      revealed.current = true
    }
  }, [])

  useEffect(() => {
    if (delay > 0) {
      const t = setTimeout(() => { revealed.current = true }, delay)
      return () => clearTimeout(t)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [delay, handleScroll])

  const cls = 'reveal' + (revealed.current ? ' revealed' : '')
  return <div ref={ref} className={cls}>{children}</div>
}

// Paragraph reveal for the Meet section: fades in on scroll, staggered via transitionDelay.
// Uses the shared .reveal styles, which are disabled under prefers-reduced-motion.
const PReveal = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${visible ? 'revealed' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

// Custom icons (inline SVGs) for shop items
function RiceIcon({ className }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M8 8L20 8L14 18Z" stroke="#8C8376" strokeWidth="2.5" strokeLinejoin="round" fill="none"/>
      <circle cx="11" cy="11" r="1.5" fill="#8C8376"/>
      <circle cx="14" cy="14" r="1.5" fill="#8C8376"/>
      <circle cx="17" cy="11" r="1.5" fill="#8C8376"/>
    </svg>
  )
}
function ChickenIcon({ className }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="12" cy="12" r="5" stroke="#23221F" strokeWidth="2.5"/>
      <circle cx="18" cy="12" r="5" stroke="#23221F" strokeWidth="2.5"/>
      <path d="M10 20L15 24L20 20" stroke="#8C8376" strokeWidth="2.5" strokeLinejoin="round" fill="none"/>
      <path d="M14 24L14 28" stroke="#8C8376" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M20 24L20 28" stroke="#8C8376" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  )
}
function DogFoodIcon({ className }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="14" height="18" x="7" y="6" rx="4" stroke="#8C8376" strokeWidth="2.5" fill="none"/>
      <path d="M7 6L14 2L21 6" stroke="#8C8376" strokeWidth="2.5" strokeLinejoin="round" fill="none"/>
      <circle cx="11" cy="14" r="1.5" fill="#FFFDF8"/>
      <circle cx="17" cy="14" r="1.5" fill="#FFFDF8"/>
    </svg>
  )
}
function CatFoodIcon({ className }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="14" height="18" x="7" y="6" rx="4" stroke="#8C8376" strokeWidth="2.5" fill="none"/>
      <path d="M7 6L14 2L21 6" stroke="#8C8376" strokeWidth="2.5" strokeLinejoin="round" fill="none"/>
      <path d="M12 12Q14 10 16 12" stroke="#8C8376" strokeWidth="2.5" fill="none"/>
      <circle cx="13" cy="16" r="1.5" fill="#FFFDF8"/>
      <circle cx="19" cy="16" r="1.5" fill="#FFFDF8"/>
    </svg>
  )
}

export default function Landing() {
  const [activeSection, setActiveSection] = useState('hero')
  const [photoFailed, setPhotoFailed] = useState(false)
  const location = useLocation()
  const sectionRefs = useRef({})

  // Arriving from another page with a hash (e.g. /shop header links): scroll to the section.
  // Runs after mount so it wins over the router-level scroll-to-top.
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'auto' })
    }, 100)
    return () => clearTimeout(t)
  }, [location.hash])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.1 }
    )
    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const waMessage = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#23221F] pb-20 md:pb-0">
      <Header currentPage="landing" />

      <EmergencyStrip />

      {/* Hero */}
      <section id="hero" ref={el => sectionRefs.current.hero = el} className="px-4 pt-20 pb-14 bg-[#F5F1E8] relative overflow-hidden">
        <div className="container max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal delay={200}>
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#23221F] text-white text-xs font-bold mb-4 uppercase tracking-widest shadow-lg">
                  <PawPrint className="w-3 h-3" aria-hidden="true" /> Veterinarian in Ndenderu
                </div>
                <h1 className="fluid-hero-title font-bold mb-6 tracking-tight leading-[1.1]">
                  <span className="text-[#23221F]">Your animals' doctor,</span> <span className="text-[#8C8376]">right at your doorstep.</span>
                </h1>
                <p className="text-[#5A544D] text-lg lg:text-xl mb-8 max-w-xl leading-relaxed font-light">
                  House calls and clinic visits for your dogs and cats, plus emergency call-outs day and night.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                  <a
                    href={waMessage('Hi Vet Gerald, I\u2019d like to book a house call.')}
                    className="btn-primary px-6 py-4 text-lg font-bold w-full sm:w-auto shadow-xl text-center min-h-[48px]"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Book on WhatsApp
                  </a>
                  <a
                    href="/shop"
                    className="btn-secondary px-6 py-3 text-base font-bold w-full sm:w-auto shadow-lg text-center min-h-[48px]"
                  >
                    Pet Shop
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-4">
                  <span className="badge badge-open">Open 24 hours</span>
                  <a
                    href="https://share.google/oUHMptzoVYxF1vXX2"
                    target="_blank"
                    rel="noreferrer"
                    className="badge badge-sage text-[#23221F] hover:underline"
                  >
                    Rated 5.0 on Google
                  </a>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="flex justify-center lg:justify-end relative">
                <div className="relative w-full max-w-lg lg:max-w-md">
                  <div className="absolute inset-0 bg-[#23221F]/06 rounded-3xl pointer-events-none" aria-hidden="true"></div>
                  <img
                    src="/images/hero-cat.jpg"
                    alt="A ginger cat sitting by a window"
                    className="relative w-full h-auto lg:h-[560px] max-h-[260px] lg:max-h-none object-cover object-center rounded-3xl shadow-[0_20px_40px_-12px_rgba(20,53,94,0.25)] contrast-105 saturate-105"
                    style={{ objectPosition: 'center 20%' }}
                    width="800"
                    height="600"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onLoad={(e) => {
                      const ph = e.target.parentElement.querySelector('.hero-photo-placeholder')
                      if (ph) ph.style.display = 'none'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none'
                      const ph = e.target.parentElement.querySelector('.hero-photo-placeholder')
                      if (ph) ph.style.display = 'flex'
                    }}
                  />
                  <div className="hero-photo-placeholder absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#FFFDF8] to-[#F5F1E8] rounded-3xl shadow-2xl" style={{ display: 'none' }}>
                    <PawPrint className="w-24 h-24 text-[#8C8376]" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Meet Vet Gerald */}
      <section id="about" ref={el => sectionRefs.current.about = el} className="meet-section section-premium overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="absolute -bottom-8 -left-8 w-full h-full max-w-lg lg:max-w-none bg-[#FFFDF8] rounded-3xl -rotate-3 blur-2xl opacity-60" aria-hidden="true"></div>
              <div className="relative z-10 rounded-3xl overflow-hidden border-6 border-white shadow-2xl bg-white">
                {photoFailed ? (
                  <div
                    className="meet-photo-placeholder relative w-full aspect-square lg:aspect-[4/5] flex flex-col items-center justify-center gap-4 text-center px-6"
                    role="img"
                    aria-label="Photo of Vet Gerald coming soon"
                  >
                    <PawPrint className="w-16 h-16 text-[#8C8376]" aria-hidden="true" />
                    <p className="text-[#23221F] font-semibold text-lg">Photo of Vet Gerald coming soon</p>
                  </div>
                ) : (
                  <img
                    src="/images/gerald-scrubs.jpg"
                    alt="Vet Gerald, The Animal Dr, in his scrubs"
                    className="w-full aspect-square lg:aspect-[4/5] object-cover object-center contrast-105 saturate-105"
                    style={{ objectPosition: 'center 20%' }}
                    width="1200"
                    height="1500"
                    loading="lazy"
                    decoding="async"
                    onError={() => setPhotoFailed(true)}
                  />
                )}
              </div>
            </div>
            <div>
              <PReveal>
                <h2 className="meet-serif fluid-section-title font-semibold text-[#23221F] tracking-tight flex flex-wrap items-center gap-x-3 gap-y-1">
                  <PawPrint className="w-8 h-8 text-[#8C8376] shrink-0" aria-hidden="true" />
                  <span>Meet Vet Gerald, <span className="whitespace-nowrap">The Animal Dr</span></span>
                </h2>
              </PReveal>
              <PReveal delay={120}>
                <p className="meet-opening mt-4">Hi, I'm Vet Gerald.</p>
              </PReveal>
              <div className="meet-body mt-7 space-y-6">
                <PReveal delay={200}>
                  <p>Looking after animals is what I love doing. Whether it's a puppy's first vaccine, a cat that isn't feeling herself, or a worried call in the middle of the night, I treat every animal the way I'd want mine treated: gently, patiently and with my full attention.</p>
                </PReveal>
                <PReveal delay={320}>
                  <p><strong>I come to you.</strong> With a house call there's no stressful car ride and no waiting room. Your pet stays in a place they know, and you get to ask me anything while I'm there.</p>
                </PReveal>
                <PReveal delay={440}>
                  <p><strong>Day or night.</strong> If something feels wrong, message or call me. I'm open 24 hours.</p>
                </PReveal>
                <PReveal delay={560}>
                  <p>And when you need supplies, <a href="/shop" className="meet-shop-link"><strong>Gerry's Pet Shop</strong></a> is close by, with collars, leashes, harnesses, brushes and food.</p>
                </PReveal>
              </div>
              <PReveal delay={680}>
                <p className="meet-signature mt-8">Vet Gerald, The Animal Dr</p>
              </PReveal>
              <PReveal delay={760}>
                <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-8">
                  <a
                    href={waMessage('Hi Vet Gerald, I\u2019d like to book a house call.')}
                    className="btn-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold shadow-lg rounded-full"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Book a House Call
                  </a>
                  <a
                    href={`tel:${PHONE_NUMBER}`}
                    className="btn-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold shadow-lg rounded-full"
                  >
                    Call Now
                  </a>
                </div>
              </PReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" ref={el => sectionRefs.current.services = el} className="services-section section-premium">
        <div className="container">
          <PReveal>
            <div className="mb-12">
                <h2 className="fluid-section-title font-bold text-[#23221F] tracking-tight flex flex-wrap items-center gap-x-3 gap-y-1">
                  <PawPrint className="w-8 h-8 text-[#8C8376] shrink-0" aria-hidden="true" />
                <span>Our Services</span>
              </h2>
              <p className="text-[#5A544D] text-lg mt-2">Prices depend on your pet and location. Message us for a quote.</p>
            </div>
          </PReveal>

          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <PReveal key={s.key} delay={i * 120} className="h-full">
                <div className={`service-card${s.label ? ' service-card-livestock' : ''} h-full`}>
                  <div className="service-icon">
                    {s.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#23221F] mb-3">{s.name}</h3>
                  {s.label && <span className="service-label">{s.label}</span>}
                  <p className="text-[#5A544D] text-base leading-relaxed flex-1">{s.description}</p>
                  <a
                    href={waMessage(`Hi Vet Gerald, I\u2019d like to book ${s.name} for my pet.`)}
                    className="service-book"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" /> Book on WhatsApp <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </PReveal>
            ))}
          </div>
        </div>
      </section>

      {/* House Calls */}
      <section id="house-calls" ref={el => sectionRefs.current['house-calls'] = el} className="house-calls-section section-light-blue">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="fluid-section-title font-bold text-[#23221F] tracking-tight mb-2">House Calls</h2>
            <p className="text-[#23221F] text-lg font-semibold">How it works</p>
          </div>

          <div className="house-call-grid relative grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOUSE_CALL_STEPS.map((step, i) => (
              <PReveal key={step.number} delay={i * 140} className="h-full house-call-step">
                <div className="relative z-10 w-full h-full flex flex-col items-center">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-20">
                    <div className="house-call-circle">
                      {step.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#23221F] flex items-center justify-center text-[#23221F] font-bold text-[10px] shadow-sm border border-white">
                      {step.number}
                    </div>
                  </div>
                  <div className="house-call-card pt-14 pb-7 px-6 flex flex-col items-center text-center h-full">
                    <h3 className="text-[20px] font-bold text-[#23221F] mb-2 leading-none">{step.title}</h3>
                    <p className="text-[17px] text-[#23221F] leading-relaxed max-w-md">{step.body}</p>
                  </div>
                </div>
              </PReveal>
            ))}
          </div>

          {/* After steps: centred note + two buttons */}
          <div className="text-center mt-10">
            <p className="text-[#23221F] text-lg mb-6">Not sure we cover your area? Send us your location on WhatsApp and we'll let you know.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={waMessage('Hi Vet Gerald, I\u2019d like to book a house call.')}
                className="btn-primary px-8 py-3.5 text-base font-bold shadow-lg rounded-full"
                target="_blank"
                rel="noreferrer"
              >
                Book a House Call
              </a>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="btn-primary px-8 py-3.5 text-base font-bold shadow-lg rounded-full"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Shop teaser */}
      <section id="shop-teaser" ref={el => sectionRefs.current['shop-teaser'] = el} className="section-cream relative overflow-hidden pt-12 pb-12">
        <PReveal>
          <div className="container max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="fluid-section-title font-bold text-[#23221F] tracking-tight mb-3">Gerry's Pet Shop</h2>
              <p className="text-[#5A544D] text-lg max-w-2xl mx-auto leading-relaxed">Collars, leashes, harnesses, brushes and food for your pets,</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRODUCTS.slice(0, 3).map((item) => (
                <div key={item.id} className="card-premium p-6 flex flex-col">
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6 bg-[#FFFDF8] border border-[#E8E2D8] flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      width="300"
                      height="300"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-[#23221F] mb-2">{item.name}</h3>
                  <a
                    href={waMessage(`Hi Vet Gerald, I'd like to order ${item.name} from Gerry's Pet Shop.`)}
                    className="inline-flex items-center justify-center gap-2 btn-primary w-full py-3 text-sm font-bold shadow-sm"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ShoppingCart className="w-4 h-4" /> Order on WhatsApp
                  </a>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <a
                href="/shop"
                className="inline-flex items-center justify-center gap-2 btn-primary min-h-[48px] px-10 py-3 text-base font-bold shadow-sm"
              >
                Visit the Pet Shop <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </PReveal>
      </section>

      <Footer id="contact" />
    </div>
  )
}
