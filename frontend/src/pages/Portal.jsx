import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../lib/api'
import { Calendar, PawPrint, ShieldCheck, Clock, Phone, ChevronRight } from 'lucide-react'

export default function Portal() {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [animals, setAnimals] = useState([])
  const [animalForm, setAnimalForm] = useState({ owner_name: '', owner_phone: '', animal_type: 'Dog', name_or_tag: '', breed: '', age_or_weight: '', notes: '' })
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/appointments/').then((r) => setAppointments(r.data)).catch(() => {})
    api.get('/api/animals/').then((r) => setAnimals(r.data)).catch(() => {})
  }, [])

  const statusColor = (s) => {
    if (s === 'Confirmed') return 'bg-[#E7F2EA] text-[#1B4332]'
    if (s === 'Completed') return 'bg-[#EFF6FF] text-[#1D4ED8]'
    if (s === 'Cancelled') return 'bg-[#FBEDED] text-[#DC2626]'
    return 'bg-[#FDF0E3] text-[#B45309]'
  }

  const handleAnimal = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await api.post('/api/animals/', { ...animalForm, owner: user.id })
      setAnimals([res.data, ...animals])
      setOpen(false)
      setAnimalForm({ owner_name: '', owner_phone: '', animal_type: 'Dog', name_or_tag: '', breed: '', age_or_weight: '', notes: '' })
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to add animal.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-ink">Client Portal</h1>
          <p className="text-muted">Manage your pets, livestock and appointments</p>
        </div>
        <Link to="/" className="btn-ghost px-4 py-2 rounded-md text-sm border border-border">← Back to Home</Link>
      </div>

      {/* Upcoming Appointments */}
      <section className="mb-8">
        <h2 className="text-lg font-bold text-ink mb-4 flex items-center gap-2"><Calendar className="w-5 h-5 text-primary" /> Upcoming &amp; Past Appointments</h2>
        <div className="space-y-3">
          {appointments.length === 0 ? (
            <p className="text-muted text-center py-6">No appointments yet.</p>
          ) : (
            appointments.map((a) => (
              <div key={a.id} className="card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`badge ${statusColor(a.status)} text-xs`}>{a.status}</span>
                    {a.urgency === 'Emergency' && <span className="badge badge-emergency text-xs">EMERGENCY</span>}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted mb-1">
                    <MapPin className="w-4 h-4" /> {a.visit_mode} · {a.location_area || 'Clinic'}
                  </div>
                  <p className="text-lg font-bold text-ink">{a.animal_name_or_tag} ({a.animal_type})</p>
                  <p className="text-sm text-muted">{a.service?.name || 'Service'} · {a.preferred_date} at {a.preferred_time}</p>
                  {a.symptoms_or_notes && <p className="text-sm text-ink mt-1">{a.symptoms_or_notes}</p>}
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-ink">{a.preferred_date}</p>
                  <p className="text-xs text-muted">{a.preferred_time}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Add Animal */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-ink flex items-center gap-2"><Paw className="w-5 h-5 text-primary" /> My Pets &amp; Livestock</h2>
          <button onClick={() => setOpen(true)} className="btn-primary px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider">Add Animal</button>
        </div>
        <div className="space-y-3">
          {animals.length === 0 ? (
            <p className="text-muted text-center py-6">No animals registered yet. Add your first pet or livestock.</p>
          ) : (
            animals.map((animal) => (
              <div key={animal.id} className="card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="badge badge-primary text-xs">{animal.animal_type}</span>
                  </div>
                  <p className="text-lg font-bold text-ink">{animal.name_or_tag}</p>
                  <p className="text-sm text-muted">{animal.breed || 'Breed not specified'} · {animal.age_or_weight || 'Age/weight not specified'}</p>
                  {animal.notes && <p className="text-sm text-ink mt-1">{animal.notes}</p>}
                </div>
                <div className="text-right">
                  {animal.medical_records && animal.medical_records.length > 0 ? (
                    <div>
                      <p className="text-xs font-semibold text-ink">Last record:</p>
                      <p className="text-sm text-muted">{animal.medical_records[0].diagnosis_or_procedure}</p>
                      {animal.medical_records[0].next_due_date && (
                        <p className="text-xs text-emergency font-semibold">Next due: {animal.medical_records[0].next_due_date}</p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-muted">No medical records yet</p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Add Animal Modal */}
      <div className={`fixed inset-0 z-[60] ${open ? 'flex' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div className="fixed left-[50%] top-[50%] -translate-x-[50%] -translate-y-[50%] w-full max-w-md bg-white border border-border rounded-xl p-6 shadow-2xl">
          <h2 className="text-xl font-bold text-ink mb-6">Add Pet / Livestock</h2>
          <form onSubmit={handleAnimal} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="label">Owner Name</label>
                <input className="input" required value={animalForm.owner_name} onChange={(e) => setAnimalForm({ ...animalForm, owner_name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="label">Owner Phone</label>
                <input className="input" required type="tel" value={animalForm.owner_phone} onChange={(e) => setAnimalForm({ ...animalForm, owner_phone: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="label">Animal Type</label>
                <select className="input" value={animalForm.animal_type} onChange={(e) => setAnimalForm({ ...animalForm, animal_type: e.target.value })}>
                  {['Dog', 'Cat', 'Cattle', 'Goat / Sheep', 'Poultry', 'Other'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="label">Name / Tag</label>
                <input className="input" required value={animalForm.name_or_tag} onChange={(e) => setAnimalForm({ ...animalForm, name_or_tag: e.target.value })} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="label">Breed</label>
              <input className="input" value={animalForm.breed} onChange={(e) => setAnimalForm({ ...animalForm, breed: e.target.value })} />
            </div>
            <div className="space-y-2">
              <label className="label">Age / Weight</label>
              <input className="input" value={animalForm.age_or_weight} onChange={(e) => setAnimalForm({ ...animalForm, age_or_weight: e.target.value })} />
            </div>
            <div className="space-y-2">
              <label className="label">Notes</label>
              <textarea className="input" rows={3} value={animalForm.notes} onChange={(e) => setAnimalForm({ ...animalForm, notes: e.target.value })} />
            </div>
            {error && <div className="text-sm text-emergency bg-emergency/10 p-3 rounded border border-emergency/30">{error}</div>}
            <div className="flex gap-3 pt-4">
              <button type="button" onClick={() => setOpen(false)} className="flex-1 btn-ghost py-2 rounded-md border border-border">Cancel</button>
              <button type="submit" disabled={submitting} className="flex-1 btn-primary py-2 rounded-md font-bold disabled:opacity-60 uppercase tracking-wider text-xs">Save Animal</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
