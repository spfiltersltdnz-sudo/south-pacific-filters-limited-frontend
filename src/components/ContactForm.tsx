import { useState, type FormEvent } from 'react'
import { submitContactForm } from '../lib/contactApi'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [feedback, setFeedback] = useState('')

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (status === 'error' || status === 'success') {
      setStatus('idle')
      setFeedback('')
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return

    setStatus('submitting')
    setFeedback('')

    try {
      const result = await submitContactForm({
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        message: form.message,
      })
      setStatus('success')
      setFeedback(result.message)
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again or email us directly.'
      )
    }
  }

  const isSubmitting = status === 'submitting'

  return (
    <div className="bg-white border border-slate-200 rounded-sm p-8 shadow-sm">
      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[12px] leading-4 font-medium text-(--color-text-secondary) mb-1.5 uppercase tracking-[0.02em]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="contact-name"
            name="name"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            disabled={isSubmitting}
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            className="w-full px-3 py-3 min-h-11 border border-slate-300 rounded-sm text-[14px] leading-5 text-(--color-text-secondary) bg-white focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            placeholder="Your full name"
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[12px] leading-4 font-medium text-(--color-text-secondary) mb-1.5 uppercase tracking-[0.02em]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="contact-email"
            name="email"
            required
            maxLength={200}
            autoComplete="email"
            disabled={isSubmitting}
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            className="w-full px-3 py-3 min-h-11 border border-slate-300 rounded-sm text-[14px] leading-5 text-(--color-text-secondary) bg-white focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            placeholder="your.email@company.com"
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[12px] leading-4 font-medium text-(--color-text-secondary) mb-1.5 uppercase tracking-[0.02em]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Phone Number
          </label>
          <input
            type="tel"
            id="contact-phone"
            name="phone"
            maxLength={40}
            autoComplete="tel"
            disabled={isSubmitting}
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            className="w-full px-3 py-3 min-h-11 border border-slate-300 rounded-sm text-[14px] leading-5 text-(--color-text-secondary) bg-white focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            placeholder="+64 XXX XXX XXXX"
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-[12px] leading-4 font-medium text-(--color-text-secondary) mb-1.5 uppercase tracking-[0.02em]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            minLength={5}
            maxLength={5000}
            disabled={isSubmitting}
            value={form.message}
            onChange={(e) => updateField('message', e.target.value)}
            className="w-full px-3 py-3 min-h-30 border border-slate-300 rounded-sm text-[14px] leading-5 text-(--color-text-secondary) bg-white focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-colors resize-none disabled:opacity-60 disabled:cursor-not-allowed"
            placeholder="Tell us about your filtration requirements..."
            style={{ fontFamily: "'Inter', sans-serif" }}
          />
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-sm border px-4 py-3 text-[13px] leading-5 ${
              status === 'success'
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-red-300 bg-red-50 text-red-800'
            }`}
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {feedback}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn btn--primary uppercase text-[12px] leading-4 tracking-[0.02em] font-medium px-8 py-3 rounded-sm shadow-none disabled:opacity-70 disabled:cursor-not-allowed"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {isSubmitting ? 'Sending…' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}

export default ContactForm
