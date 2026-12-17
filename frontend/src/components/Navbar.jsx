import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LogOut, Menu, X, Phone, MapPin, MessageCircle } from 'lucide-react'

export default function Navbar({ user, isAuthenticated, onLogout, isMenuOpen, setIsMenuOpen }) {
  const navigate = useNavigate()
  const { logout } = useAuth()

  return (
    <nav className="sticky top-0 z-50 border-b border-[#E7E5E4] bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="container flex items-center justify-between h-16 px-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-[#D97706] flex items-center justify-center text-white text-sm font-bold shadow-lg">VG</div>
          <Link to="/" className="font-bold text-xl tracking-tight text-[#14532D]">Vet Gerald<span className="text-[#D97706]">, The Animal Dr</span></Link>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-bold text-[#374151] hover:text-[#D97706] transition">Home</Link>
          <Link to="/#services" className="text-sm font-bold text-[#374151] hover:text-[#D97706] transition">Vet Services</Link>
          <button onClick={() => navigate('/#book')} className="text-sm font-bold text-[#374151] hover:text-[#D97706] transition">Book a House Call</button>
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              {user.role === 'vet' ? (
                <Link to="/vet/dashboard" className="btn-pill btn-forest px-5 py-2.5 text-xs font-bold shadow-lg">Vet Dashboard</Link>
              ) : (
                <Link to="/portal" className="btn-pill btn-forest px-5 py-2.5 text-xs font-bold shadow-lg">Client Portal</Link>
              )}
              <button onClick={logout} className="text-sm text-[#374151] hover:text-[#DC2626]">Sign out</button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="btn-pill btn-outline-orange px-5 py-2.5 text-xs font-bold shadow-sm">Login</Link>
              <Link to="/signup" className="btn-pill btn-orange px-5 py-2.5 text-xs font-bold shadow-lg">Sign Up</Link>
            </div>
          )}
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
    </nav>
  )
}
