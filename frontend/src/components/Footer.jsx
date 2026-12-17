import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, MessageCircle, Star } from 'lucide-react'
import LogoMark from '../assets/vet-gerald-mark.svg'

const WHATSAPP_NUMBER = '254796000868'
const PHONE_NUMBER = '+254796000868'

const waMessage = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
const formattedPhone = '+254 796 000868'

export default function Footer({ id = 'contact' }) {
  return (
    <footer id={id} className="pt-10 pb-20 bg-[#14355E] text-[#FBF7EE] relative overflow-hidden">
      <div className="container max-w-6xl mx-auto">
        {/* Final call to action: rounded gold card (normal block, no overlap) */}
        <div className="final-cta rounded-[2rem] border-2 border-[#C9972B] px-6 py-6 shadow-xl mb-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-8 text-center lg:text-left">
            <div>
              <h2 className="text-[#14355E] text-xl lg:text-[24px] font-bold tracking-tight mb-1 lg:mb-0">
                Is your pet not feeling well?
              </h2>
              <p className="text-[#14355E] text-base font-medium mt-1 lg:mt-0">
                Message Vet Gerald on WhatsApp. Day or night, I'm here.
              </p>
            </div>
            <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 justify-center lg:justify-end flex-shrink-0">
              <a
                href={waMessage('Hi Vet Gerald, I need help with my pet.')}
                className="cta-btn-navy w-full sm:w-auto min-h-[44px] whitespace-nowrap flex-shrink-0"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" /> WhatsApp Vet Gerald
              </a>
              <a href={`tel:${PHONE_NUMBER}`} className="cta-btn-white w-full sm:w-auto min-h-[44px] whitespace-nowrap flex-shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" /> Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Main footer columns: brand / contact / Google */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8 lg:grid-cols-[1.2fr_1.6fr_1fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={LogoMark} alt="Vet Gerald logo" className="w-10 h-10 shrink-0" />
              <span className="header-brand-text">
                <span className="block font-heading font-bold text-xl tracking-tight text-[#FBF7EE] whitespace-nowrap">Vet Gerald</span>
                <span className="block font-heading text-sm text-[#C9972B] whitespace-nowrap">The Animal Dr at your service</span>
              </span>
            </div>
            <p className="text-base leading-relaxed text-[#D4D4D4]">Home visits and care for dogs and cats in Ndenderu, day and night.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            <div className="footer-contact-row">
              <span className="footer-icon-circle"><Phone className="w-5 h-5" aria-hidden="true" /></span>
              <div>
                <p className="text-sm font-bold text-[#FBF7EE]">Phone</p>
                <a href={`tel:${PHONE_NUMBER}`} className="footer-contact-value whitespace-nowrap">{formattedPhone}</a>
              </div>
            </div>
            <div className="footer-contact-row">
              <span className="footer-icon-circle"><MessageCircle className="w-5 h-5" aria-hidden="true" /></span>
              <div>
                <p className="text-sm font-bold text-[#FBF7EE]">WhatsApp</p>
                <a href={waMessage('Hi Vet Gerald, I have a question.')} className="footer-contact-value whitespace-nowrap">{formattedPhone}</a>
              </div>
            </div>
            <div className="footer-contact-row">
              <span className="footer-icon-circle"><MapPin className="w-5 h-5" aria-hidden="true" /></span>
              <div>
                <p className="text-sm font-bold text-[#FBF7EE]">Location</p>
                <p className="footer-contact-value whitespace-nowrap">Ndenderu</p>
              </div>
            </div>
            <div className="footer-contact-row">
              <span className="footer-icon-circle"><Clock className="w-5 h-5" aria-hidden="true" /></span>
              <div>
                <p className="text-sm font-bold text-[#FBF7EE]">Hours</p>
                <p className="footer-contact-value whitespace-nowrap">Open 24 hours</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-1" aria-label="Rated 5.0 out of 5 on Google">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#C9972B] text-[#C9972B]" aria-hidden="true" />
              ))}
            </div>
            <p className="mt-3 text-base text-[#FBF7EE]">Rated 5.0 on Google</p>
            <a
              href="https://share.google/oUHMptzoVYxF1vXX2"
              className="footer-review-btn mt-4"
              target="_blank"
              rel="noreferrer"
            >
              Leave a review
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom-bar mt-6 pt-4 pb-4 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm" style={{ color: 'rgba(255, 255, 255, 0.75)' }}>&copy; 2026 Vet Gerald, The Animal Dr</p>
          <div className="flex items-center gap-6 sm:gap-8 text-sm whitespace-nowrap">
            <Link to="/#hero" className="footer-bottom-link">Home</Link>
            <Link to="/#services" className="footer-bottom-link">Services</Link>
            <Link to="/shop" className="footer-bottom-link">Gerry's Pet Shop</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
