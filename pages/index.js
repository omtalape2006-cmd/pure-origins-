import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import Layout from '../components/Layout'

const MARQUEE_ITEMS = [
  '100% Natural', 'Farm Sourced', 'No Chemicals', 'Healthy Living',
  'Authentic Taste', 'Pure Goodness', 'Traditional Methods', 'Rich Nutrition',
  '100% Natural', 'Farm Sourced', 'No Chemicals', 'Healthy Living',
  'Authentic Taste', 'Pure Goodness', 'Traditional Methods', 'Rich Nutrition',
]

const PRODUCTS = [
  {
    name: 'Jaggery Powder',
    desc: 'Stone-ground, unrefined natural sweetener. Rich in iron and minerals. A healthier alternative to refined sugar.',
    tag: 'Natural Sweetener',
    color: '#f5e6c8',
    img: 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=600&q=80',
    emoji: '🍯',
  },
  {
    name: 'Indian Masalas',
    desc: 'Sun-dried, hand-pounded spice blends using age-old family recipes. Full flavour, zero preservatives.',
    tag: 'Spice Blends',
    color: '#fde8d0',
    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80',
    emoji: '🌶️',
  },
  {
    name: 'Wood Pressed Oils',
    desc: 'Cold-extracted in traditional wooden churners (Ghani). Retains nutrients, aroma and natural goodness.',
    tag: 'Cold Pressed',
    color: '#e8f5e9',
    img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80',
    emoji: '🫙',
  },
]

const FEATURES = [
  { icon: '🌿', title: 'Natural Ingredients', desc: 'Every product starts at the farm — no artificial flavours, colours or preservatives.' },
  { icon: '⚗️', title: 'Traditional Methods', desc: 'Ancient processing techniques that protect nutrients and authentic taste.' },
  { icon: '💪', title: 'Rich Nutrition', desc: 'Minimally processed to retain maximum vitamins, minerals and antioxidants.' },
  { icon: '🚫', title: 'No Harmful Additives', desc: 'Zero chemicals, zero adulterants. What you see is exactly what you get.' },
  { icon: '✅', title: 'Trusted Quality', desc: 'Rigorous quality checks at every step — from farm sourcing to packaging.' },
  { icon: '🌾', title: 'Farm Fresh Supply', desc: 'Directly sourced from Indian farmers for maximum freshness and fair pricing.' },
]

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    location: 'Pune, Maharashtra',
    stars: 5,
    text: 'The jaggery powder from Pure Origins is absolutely amazing. My family has completely switched from refined sugar. It\'s so pure and naturally sweet!',
    avatar: 'PS',
    color: '#2E7D32',
  },
  {
    name: 'Ankit Verma',
    location: 'Bengaluru, Karnataka',
    stars: 5,
    text: 'Their wood pressed groundnut oil has the most incredible aroma. You can actually taste the difference. 100% authentic product, highly recommend.',
    avatar: 'AV',
    color: '#457d49',
  },
  {
    name: 'Meera Nair',
    location: 'Chennai, Tamil Nadu',
    stars: 5,
    text: 'Finally found masalas that taste exactly like what my grandmother used to make. Pure Origins delivers on every promise — truly farm fresh!',
    avatar: 'MN',
    color: '#4CAF50',
  },
]

export default function Home() {
  return (
    <>
      <Head>
        <title>PURE ORIGINS – Healthy Food From Real Farms</title>
        <meta name="description" content="Premium jaggery powder, Indian masalas and wood pressed oils. Farm-sourced, naturally made healthy foods from India." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1600&q=85"
              alt="Healthy natural foods"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="hero-overlay absolute inset-0" />
          </div>

          {/* Floating leaf shapes */}
          <div className="absolute top-32 right-20 w-64 h-64 rounded-full bg-brand-green/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-brand-dark/20 blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 pt-28 pb-24 w-full">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
                <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                <span className="text-white/90 text-xs font-medium tracking-widest uppercase" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Farm to Table • 100% Natural
                </span>
              </div>

              <h1 className="text-white mb-6 animate-[fadeUp_0.8s_ease_forwards]"
                style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: 'clamp(2.6rem, 6vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
                Healthy Food<br />
                <span className="text-brand-green">From Real Farms</span>
              </h1>

              <p className="text-white/80 mb-10 max-w-xl text-lg leading-relaxed animate-[fadeUp_0.9s_ease_0.1s_forwards] opacity-0"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400 }}>
                Premium jaggery powder, Indian masalas and wood pressed oils — crafted with traditional methods for modern healthy living.
              </p>

              <div className="flex flex-wrap gap-4 animate-[fadeUp_1s_ease_0.2s_forwards] opacity-0">
                <Link href="/products" className="btn-white">
                  Explore Products →
                </Link>
                <Link href="/contact" className="btn-outline" style={{ borderColor: 'rgba(255,255,255,0.6)', color: '#fff' }}>
                  Contact Us
                </Link>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-10 mt-14 animate-[fadeUp_1s_ease_0.3s_forwards] opacity-0">
                {[
                  { val: '100%', label: 'Natural' },
                  { val: '0', label: 'Chemicals' },
                  { val: '3+', label: 'Products' },
                ].map(s => (
                  <div key={s.label}>
                    <div className="text-white font-black text-3xl" style={{ fontFamily: 'Manrope, sans-serif' }}>{s.val}</div>
                    <div className="text-white/60 text-sm mt-0.5" style={{ fontFamily: 'Poppins, sans-serif' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
            <span className="text-white/50 text-xs tracking-widest uppercase" style={{ fontFamily: 'Poppins, sans-serif' }}>Scroll</span>
            <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
          </div>
        </section>

        {/* ── MARQUEE STRIP ─────────────────────────────────────── */}
        <section className="bg-brand-dark py-4 overflow-hidden">
          <div className="marquee-track">
            {MARQUEE_ITEMS.map((item, i) => (
              <span key={i} className="flex items-center gap-6 px-6 text-white text-sm font-semibold tracking-widest uppercase whitespace-nowrap"
                style={{ fontFamily: 'Manrope, sans-serif' }}>
                {item}
                <span className="text-brand-green text-lg">✦</span>
              </span>
            ))}
          </div>
        </section>

        {/* ── PRODUCTS SECTION ──────────────────────────────────── */}
        <section className="py-24 lg:py-32 bg-brand-cream">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <div className="text-center mb-16 reveal">
              <p className="section-label mb-3">Our Products</p>
              <h2 className="section-heading text-4xl md:text-5xl mb-4">
                Pure. Natural. Authentic.
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Every product is sourced directly from Indian farms and processed using traditional methods to preserve nature's goodness.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PRODUCTS.map((p, i) => (
                <div key={p.name} className="product-card bg-white rounded-3xl overflow-hidden shadow-sm cursor-pointer reveal"
                  style={{ transitionDelay: `${i * 0.1}s` }}>
                  {/* Image */}
                  <div className="relative h-60 overflow-hidden">
                    <Image src={p.img} alt={p.name} fill className="object-cover transition-transform duration-700 hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-brand-dark"
                      style={{ fontFamily: 'Manrope, sans-serif' }}>
                      {p.tag}
                    </div>
                  </div>
                  {/* Content */}
                  <div className="p-7">
                    <div className="text-3xl mb-3">{p.emoji}</div>
                    <h3 className="text-xl font-bold mb-2 text-brand-text" style={{ fontFamily: 'Manrope, sans-serif' }}>
                      {p.name}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-5" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {p.desc}
                    </p>
                    <Link href="/products"
                      className="inline-flex items-center gap-2 text-brand-dark font-semibold text-sm hover:gap-3 transition-all"
                      style={{ fontFamily: 'Manrope, sans-serif' }}>
                      Learn More <span>→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12 reveal">
              <Link href="/products" className="btn-primary">
                View All Products
              </Link>
            </div>
          </div>
        </section>

        {/* ── WHY CHOOSE US ─────────────────────────────────────── */}
        <section id="why-us" className="py-24 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <div className="reveal">
                <p className="section-label mb-3">Why Choose Us</p>
                <h2 className="section-heading text-4xl md:text-5xl mb-5">
                  We take purity<br />seriously.
                </h2>
                <p className="text-gray-500 leading-relaxed mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  At PURE ORIGINS, we believe that healthy food should be just that — truly healthy. No shortcuts, no compromises, no chemicals.
                </p>
                <Link href="/about" className="btn-primary">
                  Our Story →
                </Link>
              </div>
              <div className="relative reveal">
                <div className="rounded-3xl overflow-hidden h-80 lg:h-96 shadow-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80"
                    alt="Fresh natural ingredients"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-brand-dark text-white rounded-2xl px-6 py-4 shadow-xl">
                  <div className="text-2xl font-black" style={{ fontFamily: 'Manrope, sans-serif' }}>100%</div>
                  <div className="text-white/80 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>Chemical Free</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((f, i) => (
                <div key={f.title} className="feature-card bg-brand-cream rounded-2xl p-7 reveal"
                  style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="text-4xl mb-4">{f.icon}</div>
                  <h3 className="font-bold text-brand-text mb-2 text-lg" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    {f.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── LIFESTYLE SECTION ─────────────────────────────────── */}
        <section className="py-24 lg:py-36 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1600&q=80"
              alt="Healthy lifestyle"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/85 via-brand-dark/60 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10">
            <div className="max-w-2xl reveal">
              <p className="section-label text-brand-green mb-4">Healthy Lifestyle</p>
              <h2 className="text-white mb-6"
                style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: 'clamp(2.2rem, 5vw, 4rem)', lineHeight: 1.1 }}>
                Eat Better.<br />Live Better.
              </h2>
              <p className="text-white/75 text-lg mb-8 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Choose PURE ORIGINS for food that nourishes your body, respects your health, and honours ancient Indian traditions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products" className="btn-white">
                  Shop Now
                </Link>
                <Link href="/about" className="btn-outline" style={{ borderColor: 'rgba(255,255,255,0.5)', color: '#fff' }}>
                  Our Story
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ──────────────────────────────────────── */}
        <section className="py-24 lg:py-32 bg-brand-light">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <div className="text-center mb-16 reveal">
              <p className="section-label mb-3">Customer Love</p>
              <h2 className="section-heading text-4xl md:text-5xl">
                What our customers say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <div key={t.name} className="testimonial-card bg-white rounded-3xl p-8 reveal"
                  style={{ transitionDelay: `${i * 0.1}s` }}>
                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(t.stars)].map((_, j) => (
                      <span key={j} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                      style={{ backgroundColor: t.color, fontFamily: 'Manrope, sans-serif' }}>
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-brand-text" style={{ fontFamily: 'Manrope, sans-serif' }}>{t.name}</div>
                      <div className="text-gray-400 text-xs" style={{ fontFamily: 'Poppins, sans-serif' }}>{t.location}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT CTA ───────────────────────────────────────── */}
        <section className="py-24 bg-brand-dark">
          <div className="max-w-4xl mx-auto px-5 lg:px-10 text-center reveal">
            <p className="section-label text-brand-green mb-4">Get In Touch</p>
            <h2 className="text-white mb-5"
              style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', lineHeight: 1.1 }}>
              Ready to choose<br />healthier foods?
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Talk to us today. We'd love to help you make the switch to pure, natural, farm-fresh foods.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="btn-white">
                Contact PURE ORIGINS
              </Link>
              <a href="tel:8177928373"
                className="inline-flex items-center gap-2 text-white/80 font-medium hover:text-white transition-colors"
                style={{ fontFamily: 'Poppins, sans-serif' }}>
                <span className="text-brand-green">📞</span> +91 81779 28373
              </a>
            </div>
          </div>
        </section>
      </Layout>
    </>
  )
}
