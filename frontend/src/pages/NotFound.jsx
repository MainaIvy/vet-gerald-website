import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FBF7EE] text-[#23221F] flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl lg:text-8xl font-bold text-[#14355E] mb-4">404</h1>
        <p className="text-[#5A544D] text-lg lg:text-xl mb-8">Page not found</p>
        <Link to="/" className="btn-navy-blue px-8 py-4 text-xl font-bold shadow-xl">
          Back to Home
        </Link>
      </div>
    </div>
  )
}
