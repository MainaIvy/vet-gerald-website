import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../lib/api'
import { Calendar, PawPrint, ShieldCheck, Clock, Phone, MessageCircle, Plus, Edit2, Check, X, ChevronRight } from 'lucide-react'

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled']
const MODE_OPTIONS = ['All', 'In-Clinic', 'Mobile House Call', 'Farm Visit']

export default function VetDashboard() {
  const { user } = useAuth()
  const [tab, setTab] = useState('queue')
  const [appointments, setAppointments] = useState([])
  const [services, setServices] = useState([])
  const [reminders, setReminders] = useState([])
  const [statusFilter, setStatusFilter] = useState('All')
  const [modeFilter, setModeFilter] = useState('All')

  // Modals
  const [recordOpen, setRecordOpen] = useState(false)
  const [recordAppt, setRecordAppt] = useState(null)
  const [recordForm, setRecordForm] = useState({ diagnosis_or_procedure: '', treatment_given: '', next_due_date: '', reminder_type: '', vet_notes: '' })
  const [serviceOpen, setServiceOpen] = useState(false)
  const [editService, setEditService] = useState(null)
  const [serviceForm, setServiceForm] = useState({ name: '', category: 'Companion Pets', visit_type: 'Clinic Only', description: '', estimated_price_kes: '', duration_minutes: '30', is_active: true })

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchAll()
  }, [])

  const fetchAll = () => {
    api.get('/api/appointments/').then((r) => setAppointments(r.data)).catch(() => {})
    api.get('/api/services/').then((r) => setServices(r.data)).catch(() => {})
    api.get('/api/reminders/').then((r) => setReminders(r.data)).catch(() => {})
  }

  const today = new Date().toISOString().slice(0, 10)
  const todays = appointments.filter((a) => a.preferred_date === today)
  const pendingCalls = appointments.filter((a) => (a.status === 'Pending' || a.status === 'Confirmed') && (a.visit_mode === 'Mobile House Call' || a.visit_mode === 'Farm Visit'))
  const upcomingReminders = reminders.length

  const filtered = appointments.filter((a) => {
    if (statusFilter !== 'All' && a.status !== statusFilter) return false
    if (modeFilter !== 'All' && a.visit_mode !== modeFilter) return false
    return true
  })

  const waText = (phone, text) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`

  // ---- Record modal handlers ----
  const openRecord = (a) => {
    setRecordAppt(a)
    setRecordForm({ diagnosis_or_procedure: '', treatment_given: '', next_due_date: '', reminder_type: '', vet_notes: '' })
    setRecordOpen(true)
  }

  const handleRecord = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      await api.post('/api/records/', {
        appointment: recordAppt.id,
        animal_name_or_tag: recordAppt.animal_name_or_tag,
        diagnosis_or_procedure: recordForm.diagnosis_or_procedure,
        treatment_given: recordForm.treatment_given,
        next_due_date: recordForm.next_due_date || null,
        reminder_type: recordForm.reminder_type,
        vet_notes: recordForm.vet_notes,
      })
      setRecordOpen(false)
      setRecordAppt(null)
      setRecordForm({ diagnosis_or_procedure: '', treatment_given: '', next_due_date: '', reminder_type: '', vet_notes: '' })
      fetchAll()
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to log record.')
    } finally {
      setSubmitting(false)
    }
  }

  // ---- Service modal handlers ----
  const openService = (s = null) => {
    setEditService(s)
    setServiceForm(s ? { ...s, estimated_price_kes: s.estimated_price_kes.toString(), duration_minutes: s.duration_minutes.toString() } : { name: '', category: 'Companion Pets', visit_type: 'Clinic Only', description: '', estimated_price_kes: '', duration_minutes: '30', is_active: true })
    setServiceOpen(true)
  }

  const handleService = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const payload = { ...serviceForm, estimated_price_kes: Number(serviceForm.estimated_price_kes), duration_minutes: Number(serviceForm.duration_minutes) }
      if (editService) {
        await api.patch(`/api/services/${editService.id}/`, payload)
      } else {
        await api.post('/api/services/create/', payload)
      }
      setServiceOpen(false)
      setEditService(null)
      fetchAll()
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to save service.')
    } finally {
      setSubmitting(false)
    }
  }

  const confirmAppt = async (id) => {
    try {
      await api.patch(`/api/appointments/${id}/`, { status: 'Confirmed' })
      fetchAll()
    } catch (err) {
      setError('Failed to confirm appointment.')
    }
  }

  const completeAppt = async (id) => {
    try {
      await api.patch(`/api/appointments/${id}/`, { status: 'Completed' })
      fetchAll()
    } catch (err) {
      setError('Failed to mark completed.')
    }
  }

  return (
    <div className="container px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-ink">Vet Dashboard</h1>
          <p className="text-muted">Clinic &amp; farm appointments, reminders and services</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/" className="btn-ghost px-4 py-2 rounded-md text-sm border border-border">View Website</Link>
          <button onClick={() => { localStorage.removeItem('vet_access_token'); localStorage.removeItem('vet_user'); window.location.reload() }} className="text-sm text-muted hover:text-emergency">Sign out</button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card p-5">
          <p className="text-sm text-muted">Today's Appointments</p>
          <p className="text-2xl font-bold text-ink">{todays.length}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-muted">Pending Farm / House Calls</p>
          <p className="text-2xl font-bold text-ink">{pendingCalls.length}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-muted">Upcoming Booster Reminders</p>
          <p className="text-2xl font-bold text-ink">{upcomingReminders}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-border">
        {['queue', 'reminders', 'services'].map((t) => {
          const label = t === 'queue' ? 'Appointments Queue' : t === 'reminders' ? 'Vaccine &amp; Deworming Reminders' : 'Services Manager'
          const icon = t === 'queue' ? <Calendar className="w-4 h-4" /> : t === 'reminders' ? <ShieldCheck className="w-4 h-4" /> : <PawPrint className="w-4 h-4" />
          return (
            <button key={t} onClick={() => setTab(t)} className={`-mb-px border-b-2 px-4 py-3 text-sm font-medium transition ${tab === t ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-primary'}`}>
              {icon} {label}
            </button>
          )
        })}
      </div>

      {/* QUEUE TAB */}
      {tab === 'queue' && (
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 mb-4">
            <div className="flex gap-2">
              {STATUS_OPTIONS.map((s) => (
                <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1.5 rounded-md text-sm font-medium border transition ${statusFilter === s ? 'bg-primary text-white border-primary' : 'bg-white text-muted border-border'}`}>
                  {s}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {MODE_OPTIONS.map((m) => (
                <button key={m} onClick={() => setModeFilter(m)} className={`px-3 py-1.5 rounded-md text-sm font-medium border transition ${modeFilter === m ? 'bg-primary text-white border-primary' : 'bg-white text-muted border-border'}`}>
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            {filtered.length === 0 ? (
              <p className="text-muted text-center py-8">No appointments match your filters.</p>
            ) : (
              filtered.map((a) => (
                <div key={a.id} className="card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`badge ${statusColor(a.status)} text-xs`}>{a.status}</span>
                      {a.urgency === 'Emergency' && <span className="badge badge-emergency text-xs">EMERGENCY</span>}
                    </div>
                    <p className="text-lg font-bold text-ink">{a.client_name}</p>
                    <p className="text-sm text-muted">{a.animal_name_or_tag} ({a.animal_type}) · {a.service?.name || 'General visit'}</p>
                    <p className="text-sm text-muted">{a.visit_mode} · {a.location_area || 'Clinic'} · {a.preferred_date} at {a.preferred_time}</p>
                    {a.symptoms_or_notes && <p className="text-sm text-ink mt-1">{a.symptoms_or_notes}</p>}
                  </div>
                  <div className="flex gap-2">
                    {a.status === 'Pending' && (
                      <button onClick={() => confirmAppt(a.id)} disabled={submitting} className="btn-outline px-3 py-1.5 text-xs font-bold border-primary text-primary">Confirm</button>
                    )}
                    {a.status !== 'Completed' && (
                      <button onClick={() => completeAppt(a.id)} disabled={submitting} className="btn-outline px-3 py-1.5 text-xs font-bold border-[#1D4ED8] text-[#1D4ED8]">Complete</button>
                    )}
                    {a.status !== 'Completed' && (
                      <button onClick={() => openRecord(a)} disabled={submitting} className="btn-outline px-3 py-1.5 text-xs font-bold border-[#2D6A4F] text-[#2D6A4F]">Log Record</button>
                    )}
                    <a href={waText(a.client_phone, `Hi ${a.client_name}, this is Vet Gerald, The Animal Dr. Your appointment for ${a.animal_name_or_tag} on ${a.preferred_date} at ${a.preferred_time} is confirmed. Thank you!`)} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-md text-xs font-bold border border-border bg-white text-ink hover:bg-[#F3F2EC] flex items-center gap-1.5">
                      <MessageCircle className="w-3 h-3" /> WhatsApp
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* REMINDERS TAB */}
      {tab === 'reminders' && (
        <div>
          <h2 className="text-lg font-bold text-ink mb-4 flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-primary" /> Upcoming Booster Reminders</h2>
          <div className="space-y-3">
            {reminders.length === 0 ? (
              <p className="text-muted text-center py-8">No upcoming booster reminders.</p>
            ) : (
              reminders.map((r) => (
                <div key={r.id} className="card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="badge badge-amber text-xs">{r.reminder_type || 'Booster'}</span>
                    </div>
                    <p className="text-lg font-bold text-ink">{r.animal_name} ({r.animal_type})</p>
                    <p className="text-sm text-muted">Owner: {r.owner_name} · {r.owner_phone}</p>
                    <p className="text-sm text-muted">{r.diagnosis_or_procedure}</p>
                    <p className="text-sm font-semibold text-ink">Due: {r.next_due_date}</p>
                  </div>
                  <a href={r.whatsapp_url} target="_blank" rel="noreferrer" className="btn-primary px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap">
                    <MessageCircle className="w-3.5 h-3.5 mr-1.5" /> Send WhatsApp Reminder
                  </a>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* SERVICES TAB */}
      {tab === 'services' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-ink flex items-center gap-2"><PawPrint className="w-5 h-5 text-primary" /> Services Manager</h2>
            <button onClick={() => openService()} className="btn-primary px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" /> Add Service
            </button>
          </div>
          <div className="space-y-3">
            {services.length === 0 ? (
              <p className="text-muted text-center py-8">No services yet.</p>
            ) : (
              services.map((s) => (
                <div key={s.id} className="card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`badge ${s.category === 'Emergency & Surgery' ? 'badge-emergency' : s.category === 'Livestock & Farm' ? 'badge-amber' : 'badge-primary'} text-xs`}>{s.category}</span>
                      <span className={`badge ${s.is_active ? 'badge-primary' : 'badge-clinic'} text-xs`}>{s.is_active ? 'Active' : 'Inactive'}</span>
                    </div>
                    <p className="text-lg font-bold text-ink">{s.name}</p>
                    <p className="text-sm text-muted">{s.description}</p>
                    <p className="text-sm text-muted">{s.visit_type} · KES {s.estimated_price_kes} · {s.duration_minutes} min</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => openService(s)} className="btn-outline px-3 py-1.5 text-xs font-bold border-primary text-primary">Edit</button>
                    <button onClick={() => {
                      if (!confirm('Deactivate this service?')) return
                      api.patch(`/api/services/${s.id}/`, { is_active: false }).then(fetchAll).catch(() => setError('Failed to deactivate.'))
                    }} className="px-3 py-1.5 rounded-md text-xs font-bold border border-border text-emergency hover:bg-emergency/10">Deactivate</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Log Record Modal */}
      <div className={`fixed inset-0 z-[60] ${recordOpen ? 'flex' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setRecordOpen(false)} />
        <div className="fixed left-[50%] top-[50%] -translate-x-[50%] -translate-y-[50%] w-full max-w-md max-h-[90vh] overflow-y-auto bg-white border border-border rounded-xl p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-ink">Complete &amp; Log Medical Record</h2>
            <button onClick={() => setRecordOpen(false)} className="text-muted hover:text-ink"><X className="w-5 h-5" /></button>
          </div>
          <p className="text-sm text-muted mb-4">{recordAppt?.client_name} — {recordAppt?.animal_name_or_tag} ({recordAppt?.animal_type})</p>
          <form onSubmit={handleRecord} className="space-y-4">
            <div className="space-y-2">
              <label className="label">Diagnosis / Procedure</label>
              <input className="input" required value={recordForm.diagnosis_or_procedure} onChange={(e) => setRecordForm({ ...recordForm, diagnosis_or_procedure: e.target.value })} />
            </div>
            <div className="space-y-2">
              <label className="label">Treatment Given</label>
              <textarea className="input" rows={3} required value={recordForm.treatment_given} onChange={(e) => setRecordForm({ ...recordForm, treatment_given: e.target.value })} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="label">Next Due Date (optional)</label>
                <input className="input" type="date" value={recordForm.next_due_date} onChange={(e) => setRecordForm({ ...recordForm, next_due_date: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="label">Reminder Type</label>
                <select className="input" value={recordForm.reminder_type} onChange={(e) => setRecordForm({ ...recordForm, reminder_type: e.target.value })}>
                  <option value="">None</option>
                  {['Rabies Booster', 'DHPPiL', 'Deworming', 'FMD / ECF Vaccine', 'Follow-up Check'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="label">Vet Notes</label>
              <textarea className="input" rows={2} value={recordForm.vet_notes} onChange={(e) => setRecordForm({ ...recordForm, vet_notes: e.target.value })} />
            </div>
            {error && <div className="text-sm text-emergency bg-emergency/10 p-3 rounded border border-emergency/30">{error}</div>}
            <div className="flex gap-3 pt-4">
              <button type="button" onClick={() => setRecordOpen(false)} className="flex-1 btn-ghost py-2 rounded-md border border-border">Cancel</button>
              <button type="submit" disabled={submitting} className="flex-1 btn-primary py-2 rounded-md font-bold disabled:opacity-60 uppercase tracking-wider text-xs">Save Record</button>
            </div>
          </form>
        </div>
      </div>

      {/* Service Modal */}
      <div className={`fixed inset-0 z-[60] ${serviceOpen ? 'flex' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setServiceOpen(false)} />
        <div className="fixed left-[50%] top-[50%] -translate-x-[50%] -translate-y-[50%] w-full max-w-md bg-white border border-border rounded-xl p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-ink">{editService ? 'Edit Service' : 'Add Service'}</h2>
            <button onClick={() => setServiceOpen(false)} className="text-muted hover:text-ink"><X className="w-5 h-5" /></button>
          </div>
          <form onSubmit={handleService} className="space-y-4">
            <div className="space-y-2">
              <label className="label">Service Name</label>
              <input className="input" required value={serviceForm.name} onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })} />
            </div>
            <div className="space-y-2">
              <label className="label">Category</label>
              <select className="input" value={serviceForm.category} onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}>
                {['Companion Pets', 'Livestock & Farm', 'Emergency & Surgery'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="label">Visit Type</label>
              <select className="input" value={serviceForm.visit_type} onChange={(e) => setServiceForm({ ...serviceForm, visit_type: e.target.value })}>
                {['Clinic Only', 'Mobile / Farm Call', 'Both'].map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="label">Description</label>
              <textarea className="input" rows={3} value={serviceForm.description} onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="label">Price (KES)</label>
                <input className="input" type="number" value={serviceForm.estimated_price_kes} onChange={(e) => setServiceForm({ ...serviceForm, estimated_price_kes: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="label">Duration (min)</label>
                <input className="input" type="number" value={serviceForm.duration_minutes} onChange={(e) => setServiceForm({ ...serviceForm, duration_minutes: e.target.value })} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="label">Active</label>
              <select className="input" value={serviceForm.is_active.toString()} onChange={(e) => setServiceForm({ ...serviceForm, is_active: e.target.value === 'true' })}>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </div>
            {error && <div className="text-sm text-emergency bg-emergency/10 p-3 rounded border border-emergency/30">{error}</div>}
            <div className="flex gap-3 pt-4">
              <button type="button" onClick={() => setServiceOpen(false)} className="flex-1 btn-ghost py-2 rounded-md border border-border">Cancel</button>
              <button type="submit" disabled={submitting} className="flex-1 btn-primary py-2 rounded-md font-bold disabled:opacity-60 uppercase tracking-wider text-xs">Save Service</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

function statusColor(s) {
  if (s === 'Confirmed') return 'bg-[#E7F2EA] text-[#1B4332]'
  if (s === 'Completed') return 'bg-[#EFF6FF] text-[#1D4ED8]'
  if (s === 'Cancelled') return 'bg-[#FBEDED] text-[#DC2626]'
  return 'bg-[#FDF0E3] text-[#B45309]'
}
