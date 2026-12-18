import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  MessageCircle,
  ShoppingCart,
} from 'lucide-react'
import LogoMark from '../assets/vet-gerald-mark.svg'
import Header from '../components/Header'
import Footer from '../components/Footer'
import EmergencyStrip from '../components/EmergencyStrip'
import { PRODUCTS, SHOW_PRICES } from '../data/products'

const WHATSAPP_NUMBER = '254796000868'

const waMessage = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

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
    document.title = "Gerry's Pet Shop | Vet Gerald, The Animal Dr"
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', "Gerry's Pet Shop — food and accessories for your pets, by Vet Gerald, The Animal Dr in Ndenderu. Order on WhatsApp.")
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo(0, 0)
  }

  return (
    <div className="min-h-screen bg-[#FBF7EE] text-[#23221F] pb-20">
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

        {/* Shop banner */}
        <section className="px-4 pt-0 pb-16 bg-[#FBF7EE]">
          <div className="container max-w-6xl mx-auto">
            <ScrollReveal delay={200}>
              <div className="flex justify-center">
                <img
                  src="/images/shop/display.webp"
                  alt="Gerry's Pet Shop products on display"
                  className="w-full max-w-3xl h-auto object-cover rounded-3xl shadow-2xl border-4 border-white"
                  width="800"
                  height="400"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Product grid */}
        <section id="products" className="section-premium section-light-blue">
          <ScrollReveal delay={200}>
            <div className="container">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {PRODUCTS.map((item, i) => (
                  <div key={item.id} className="card-premium p-6 flex flex-col" style={{ animationDelay: `${i * 80}ms` }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover rounded-2xl mb-6"
                      loading="lazy"
                      decoding="async"
                      width="400"
                      height="300"
                    />
                    <h3 className="text-xl font-bold text-[#14355E] mb-3">{item.name}</h3>
                    {SHOW_PRICES && <p className="text-[#C9972B] font-bold text-base mb-2">KES {item.price.toLocaleString()}</p>}
                    <p className="text-[#5A544D] text-base mb-6 flex-1 leading-relaxed">{item.shortDescription}</p>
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