import Head from 'next/head'
import { useState } from 'react'
import Layout from '../components/Layout'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', product: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production, connect to your backend / email service
    setSent(true)
  }

  return (
    <>
      <Head>
        <title>Contact – PURE ORIGINS</title>
        <meta name="description" content="Get in touch with PURE ORIGINS. Enquire about our natural foods products." />
      </Head>

      <Layout>
        {/* Hero */}
        <section className="pt-36 pb-16 bg-brand-cream relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(#2E7D32 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          <div className="max-w-4xl mx-auto px-5 lg:px-10 text-center">
            <p className="section-label mb-3">Get In Touch</p>
            <h1 className="section-heading text-5xl md:text-6xl mb-5">
              Let's talk <span style={{ color: '#2E7D32' }}>healthy food.</span>
            </h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Have a question, want to place a bulk order, or just curious about our products? We'd love to hear from you.
            </p>
          </div>
        </section>

        {/* Contact grid */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Info panel */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="section-heading text-2xl mb-6">Contact Info</h2>
                <div className="space-y-5">
                  {[
                    { icon: '📞', label: 'Phone / WhatsApp', value: '+91 81779 28373', href: 'tel:8177928373' },
                    { icon: '📍', label: 'Location', value: 'India', href: null },
                    { icon: '🕐', label: 'Business Hours', value: 'Mon–Sat: 9AM – 6PM IST', href: null },
                  ].map(c => (
                    <div key={c.label} className="flex gap-4 items-start">
                      <div className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                        {c.icon}
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 font-medium uppercase tracking-widest mb-0.5"
                          style={{ fontFamily: 'Poppins, sans-serif' }}>
                          {c.label}
                        </div>
                        {c.href ? (
                          <a href={c.href} className="font-semibold text-brand-dark hover:text-brand-green transition-colors"
                            style={{ fontFamily: 'Manrope, sans-serif' }}>
                            {c.value}
                          </a>
                        ) : (
                          <span className="font-semibold text-brand-text" style={{ fontFamily: 'Manrope, sans-serif' }}>
                            {c.value}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a href="https://wa.me/918177928373?text=Hi%20PURE%20ORIGINS,%20I%20would%20like%20to%20enquire%20about%20your%20products."
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] text-white rounded-2xl px-6 py-4 hover:bg-[#1fba57] transition-colors font-semibold w-full"
                style={{ fontFamily: 'Manrope, sans-serif' }}>
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>

              {/* Brand values recap */}
              <div className="bg-brand-cream rounded-2xl p-6">
                <h3 className="font-bold text-brand-text mb-4" style={{ fontFamily: 'Manrope, sans-serif' }}>Why choose us?</h3>
                {['100% Natural products', 'Direct farm sourcing', 'No chemicals or additives', 'Traditional processing'].map(v => (
                  <div key={v} className="flex items-center gap-2 mb-2 text-sm text-gray-600" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    <span className="text-brand-green font-bold">✓</span> {v}
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {sent ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="text-7xl mb-6">🎉</div>
                  <h2 className="section-heading text-3xl mb-3">Thank you!</h2>
                  <p className="text-gray-500 text-lg max-w-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    We've received your message and will get back to you shortly. You can also reach us on WhatsApp for a quicker response.
                  </p>
                </div>
              ) : (
                <div className="bg-brand-cream rounded-3xl p-8 lg:p-10">
                  <h2 className="section-heading text-2xl mb-8">Send us a message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-widest"
                          style={{ fontFamily: 'Poppins, sans-serif' }}>
                          Full Name *
                        </label>
                        <input
                          type="text" name="name" required value={form.name} onChange={handleChange}
                          placeholder="Your name"
                          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green transition-colors"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-widest"
                          style={{ fontFamily: 'Poppins, sans-serif' }}>
                          Phone Number
                        </label>
                        <input
                          type="tel" name="phone" value={form.phone} onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green transition-colors"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-widest"
                        style={{ fontFamily: 'Poppins, sans-serif' }}>
                        Email Address *
                      </label>
                      <input
                        type="email" name="email" required value={form.email} onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green transition-colors"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-widest"
                        style={{ fontFamily: 'Poppins, sans-serif' }}>
                        Interested In
                      </label>
                      <select
                        name="product" value={form.product} onChange={handleChange}
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green transition-colors"
                        style={{ fontFamily: 'Poppins, sans-serif' }}>
                        <option value="">Select a product...</option>
                        <option value="jaggery">Jaggery Powder</option>
                        <option value="masalas">Indian Masalas</option>
                        <option value="oils">Wood Pressed Oils</option>
                        <option value="bulk">Bulk / Wholesale</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-widest"
                        style={{ fontFamily: 'Poppins, sans-serif' }}>
                        Message *
                      </label>
                      <textarea
                        name="message" required value={form.message} onChange={handleChange}
                        rows={5}
                        placeholder="Tell us how we can help you..."
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green transition-colors resize-none"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full text-center justify-center text-base py-4">
                      Send Message →
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </section>
      </Layout>
    </>
  )
}
