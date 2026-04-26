import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import Layout from '../components/Layout'

const VALUES = [
  { icon: '🌾', title: 'Farm Rooted', desc: 'We work directly with Indian farmers who grow food the way nature intended.' },
  { icon: '🤝', title: 'Honest & Transparent', desc: 'No hidden ingredients, no misleading labels. Pure honesty from farm to table.' },
  { icon: '♻️', title: 'Sustainable', desc: 'Environmentally conscious processes that support a healthier planet.' },
  { icon: '🏺', title: 'Heritage Methods', desc: 'Processing techniques passed down through generations, unchanged because they work.' },
]

const MILESTONES = [
  { year: '2020', title: 'The Beginning', desc: 'Started with a simple idea — bring truly natural foods to Indian families.' },
  { year: '2021', title: 'First Products', desc: 'Launched our jaggery powder, sourced from a single farm in Maharashtra.' },
  { year: '2022', title: 'Expanding Range', desc: 'Added wood pressed oils and handcrafted masala blends to our catalogue.' },
  { year: '2024', title: 'Growing Strong', desc: 'Serving health-conscious families across India and growing every day.' },
]

export default function About() {
  return (
    <>
      <Head>
        <title>About Us – PURE ORIGINS</title>
        <meta name="description" content="Learn the story behind PURE ORIGINS — India's premium farm-to-table healthy food brand." />
      </Head>

      <Layout>
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden bg-brand-cream">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none"
            style={{ background: 'radial-gradient(circle at 70% 40%, #4CAF50 0%, transparent 70%)' }} />
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="section-label mb-4">Our Story</p>
                <h1 className="section-heading text-5xl md:text-6xl mb-6">
                  Born from a <span style={{ color: '#2E7D32' }}>love of</span> real food.
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  PURE ORIGINS was founded on a single belief: that food should be as nature made it. No chemicals, no artificial processing, no compromise on quality.
                </p>
                <p className="text-gray-500 leading-relaxed mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  We source directly from Indian farmers who use traditional, sustainable farming practices. Every product we offer carries the authenticity of its origin — hence our name, PURE ORIGINS.
                </p>
                <Link href="/contact" className="btn-primary">
                  Talk to Us
                </Link>
              </div>
              <div className="relative h-80 lg:h-[500px]">
                <div className="rounded-3xl overflow-hidden h-full shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80"
                    alt="Farmer harvesting"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -right-5 bg-brand-dark text-white rounded-2xl p-5 shadow-xl">
                  <div className="text-3xl font-black text-brand-green" style={{ fontFamily: 'Manrope, sans-serif' }}>India</div>
                  <div className="text-white/70 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>Proud origin</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 bg-brand-dark text-white">
          <div className="max-w-4xl mx-auto px-5 lg:px-10 text-center">
            <p className="section-label text-brand-green mb-4">Our Mission</p>
            <blockquote style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', lineHeight: 1.2 }}
              className="text-white">
              "To make authentic, chemical-free, farm-fresh foods accessible to every Indian family that values their health."
            </blockquote>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <div className="text-center mb-14 reveal">
              <p className="section-label mb-3">What We Stand For</p>
              <h2 className="section-heading text-4xl md:text-5xl">Our Core Values</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {VALUES.map((v, i) => (
                <div key={v.title} className="feature-card bg-brand-cream rounded-2xl p-7 text-center reveal"
                  style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div className="text-5xl mb-5">{v.icon}</div>
                  <h3 className="font-bold text-lg text-brand-text mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 bg-brand-cream">
          <div className="max-w-4xl mx-auto px-5 lg:px-10">
            <div className="text-center mb-14 reveal">
              <p className="section-label mb-3">Our Journey</p>
              <h2 className="section-heading text-4xl">Milestones</h2>
            </div>
            <div className="relative">
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-brand-light md:-translate-x-1/2" />
              {MILESTONES.map((m, i) => (
                <div key={m.year} className={`relative flex gap-6 mb-12 reveal ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`hidden md:flex flex-1 ${i % 2 === 0 ? 'justify-end pr-10' : 'justify-start pl-10'}`}>
                    {i % 2 !== 0 && (
                      <div className="bg-white rounded-2xl p-6 shadow-sm max-w-xs">
                        <h3 className="font-bold text-brand-text mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>{m.title}</h3>
                        <p className="text-gray-500 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>{m.desc}</p>
                      </div>
                    )}
                  </div>
                  {/* Dot */}
                  <div className="relative z-10 flex-shrink-0 w-16 h-16 bg-brand-dark rounded-full flex items-center justify-center shadow-lg md:absolute md:left-1/2 md:-translate-x-1/2 md:top-0">
                    <span className="text-brand-green font-black text-sm" style={{ fontFamily: 'Manrope, sans-serif' }}>{m.year}</span>
                  </div>
                  <div className={`flex-1 md:hidden`}>
                    <div className="bg-white rounded-2xl p-5 shadow-sm">
                      <h3 className="font-bold text-brand-text mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>{m.title}</h3>
                      <p className="text-gray-500 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>{m.desc}</p>
                    </div>
                  </div>
                  <div className={`hidden md:flex flex-1 ${i % 2 === 0 ? 'justify-start pl-10' : 'justify-end pr-10'}`}>
                    {i % 2 === 0 && (
                      <div className="bg-white rounded-2xl p-6 shadow-sm max-w-xs">
                        <h3 className="font-bold text-brand-text mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>{m.title}</h3>
                        <p className="text-gray-500 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>{m.desc}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-brand-mid text-white text-center">
          <div className="max-w-2xl mx-auto px-5">
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
              className="mb-5">
              Join the PURE ORIGINS family
            </h2>
            <p className="text-white/80 mb-8 text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Explore our products and make the switch to truly healthy, natural food.
            </p>
            <Link href="/products" className="btn-white">
              See Our Products
            </Link>
          </div>
        </section>
      </Layout>
    </>
  )
}
