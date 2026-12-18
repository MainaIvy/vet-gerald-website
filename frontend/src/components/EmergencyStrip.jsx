import { Phone, MessageCircle } from 'lucide-react'

const WHATSAPP_NUMBER = '254796000868'
const PHONE_NUMBER = '+254796000868'

const waMessage = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

export default function EmergencyStrip() {
  return (
    <div className="emergency-strip" role="alert">
      <div className="emergency-strip-inner">
        <div className="emergency-strip-text">
          <span className="emergency-strip-dot animate-pulse" aria-hidden="true"></span>
          Emergency vet call-out, day or night
        </div>
        <div className="emergency-strip-actions">
          <a href={`tel:${PHONE_NUMBER}`} className="emergency-btn">
            <Phone className="w-4 h-4" aria-hidden="true" /> Call Now
          </a>
          <a
            href={waMessage('EMERGENCY I need an urgent vet call-out. Please respond ASAP.')}
            className="emergency-btn hidden md:inline-flex"
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}