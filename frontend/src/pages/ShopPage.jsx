import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  ShoppingCart,
  Menu,
  X,
} from 'lucide-react'
import LogoMark from '../assets/vet-gerald-mark.svg'
import Header from '../components/Header'
import Footer from '../components/Footer'
import EmergencyStrip from '../components/EmergencyStrip'

const WHATSAPP_NUMBER = '254796000868'

const waMessage = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

const SHOP_PRODUCTS = [
  {
    key: 'pet-accessories',
    name: 'Pet accessories',
    description: 'Collars, leads, bowls, toys and beds.',
    icon: <ShoppingCart className="w-8 h-8" />,
    image: undefined,
  },
  {
    key: 'broken-rice',
    name: 'Broken rice',
    description: 'Quality broken rice.',
    icon: <RiceIcon className="w-8 h-8" />,
    image: undefined,
  },
  {
    key: 'chicken-feet-heads',
    name: 'Chicken feet and heads',
    description: 'Chicken feet and heads.',
    icon: <ChickenIcon className="w-8 h-8" />,
    image: undefined,
  },
  {
    key: 'commercial-dog-food',
    name: 'Commercial dog food',
    description: 'Complete commercial dog food.',
    icon: <DogFoodIcon className="w-8 h-8" />,
    image: undefined,
  },
  {
    key: 'commercial-cat-food',
    name: 'Commercial cat food',
    description: 'Complete commercial cat food.',
    icon: <CatFoodIcon className="w-8 h-8" />,
    image: undefined,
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
      <circle cx="11" cy="14" r="1.5" fill="#FBF7EE"/>
      <circle cx="17" cy="14" r="1.5" fill="#FBF7EE"/>
    </svg>
  )
}
function CatFoodIcon({ className }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="14" height="18" x="7" y="6" rx="4" stroke="#8C8376" strokeWidth="2.5" fill="none"/>
      <path d="M7 6L14 2L21 6" stroke="#8C8376" strokeWidth="2.5" strokeLinejoin="round" fill="none"/>
      <path d="M12 12Q14 10 16 12" stroke="#8C8376" strokeWidth="2.5" fill="none"/>
      <circle cx="13" cy="16" r="1.5" fill="#FBF7EE"/>
      <circle cx="19" cy="16" r="1.5" fill="#FBF7EE"/>
    </svg>
  )
}

export default function ShopPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location])

  // Set page title and meta description
  useEffect(() => {
    document.title = 'Gerry\'s Pet Shop | Vet Gerald, The Animal Dr'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Gerry\'s Pet Shop — food and accessories for your pets, by Vet Gerald, The Animal Dr in Ndenderu. Order on WhatsApp.')
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo(0, 0)
  }

  return (
    <div className="min-h-screen bg-[#FBF7EE] text-[#23221F]">
      <Header currentPage="shop" />
      <EmergencyStrip />

      <main>
        {/* Page header */}
        <section className="px-4 pt-20 pb-10 bg-[#FBF7EE]">
          <div className="container max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Link to="/" onClick={scrollToTop} className="inline-flex items-center min-h-[44px] text-[#2E6F95] text-sm font-medium hover:underline">
                ← Back to Home
              </Link>
            </div>
            <ScrollReveal delay={200}>
              <div className="space-y-4">
                <h1 className="fluid-page-title font-bold text-[#14355E] tracking-tight mb-3">Gerry's Pet Shop</h1>
                <p className="text-[#5A544D] text-lg lg:text-xl max-w-2xl leading-relaxed">
                  Everything for your pets, by Vet Gerald, The Animal Dr. Order on WhatsApp.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Product grid */}
        <section id="products" className="section-premium section-light-blue">
          <ScrollReveal delay={200}>
            <div className="container">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {SHOP_PRODUCTS.map((item, i) => (
                  <div key={item.key} className="card-premium p-6 flex flex-col" style={{ animationDelay: `${i * 80}ms` }}>
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-48 object-cover rounded-2xl mb-6"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-[#FBF7EE] border border-[#E8E2D8] mx-auto">
                        {item.icon}
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-[#14355E] mb-3">{item.name}</h3>
                    <p className="text-[#5A544D] text-base mb-6 flex-1 leading-relaxed">{item.description}</p>
                    <a
                      href={waMessage(`Hi Vet Gerald, I\u2019d like to order ${item.name}.`)}
                      className="inline-flex items-center justify-center gap-2 btn-gold w-full py-3.5 text-sm font-bold shadow-sm"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ShoppingCart className="w-4 h-4" /> Order on WhatsApp
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Can't find what you need? */}
        <section className="px-4 pt-12 pb-8 bg-[#FBF7EE]">
          <div className="container max-w-6xl mx-auto">
            <div className="card-premium p-8 rounded-3xl">
              <div className="flex items-center gap-3 mb-4">
                <MessageCircle className="w-6 h-6 text-[#14355E]" aria-hidden="true" />
                <h3 className="text-xl font-bold text-[#14355E]">Can't find what you need?</h3>
              </div>
              <p className="text-[#5A544D] text-base mb-6">Message us on WhatsApp and we'll help you find the right product for your pet.</p>
              <a
                href={waMessage('Hi Vet Gerald, I\u2019m looking for a product from Gerry\'s Pet Shop. Can you help me?')}
                className="btn-navy-blue w-full py-3.5 text-sm font-bold shadow-sm text-center"
                target="_blank"
                rel="noreferrer"
              >
                Ask us on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Feeding advice */}
        <section className="px-4 pt-8 pb-16 bg-[#E6EEF7]">
          <div className="container max-w-6xl mx-auto">
            <div className="card-premium p-8 rounded-3xl text-center">
              <h3 className="text-xl font-bold text-[#14355E] mb-3">Need advice on what to feed your pet?</h3>
              <p className="text-[#5A544D] text-base mb-6">Ask Vet Gerald about the best food for your dog, cat or farm animal.</p>
              <a
                href={waMessage('Hi Vet Gerald, I need advice on what to feed my pet. Can you help?')}
                className="btn-gold px-6 py-3.5 text-sm font-bold shadow-sm"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="w-4 h-4" /> Ask Vet Gerald
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Shop hours and location TODO */}
      {/* TODO: Confirm if shop location and hours differ from the vet service. Do not copy vet hours unless confirmed. */}

      <Footer />
    </div>
  )
}
