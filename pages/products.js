import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import Layout from '../components/Layout'

const PRODUCTS = [
  {
    name: 'Jaggery Powder',
    shortName: 'Jaggery',
    tag: 'Natural Sweetener',
    emoji: '🍯',
    tagColor: '#f5e6c8',
    img: 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=700&q=80',
    desc: 'Our jaggery powder is made from pure sugarcane juice, sun-dried and ground without any refining process. It retains all natural minerals like iron, calcium, and potassium that are stripped away from white sugar.',
    benefits: ['Rich in Iron & Minerals', 'Aids Digestion', 'Boosts Immunity', 'Natural Energy Source', 'No Artificial Processing'],
    uses: 'Use in tea, sweets, ladoos, chutneys, marinades, or as a sugar substitute in baking.',
    weight: ['250g', '500g', '1kg'],
  },
  {
    name: 'Indian Masalas',
    shortName: 'Masalas',
    tag: 'Spice Blends',
    emoji: '🌶️',
    tagColor: '#fde8d0',
    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700&q=80',
    desc: 'Our masalas are hand-blended using whole spices sourced from the spice gardens of India. Sun-dried and ground fresh, each batch preserves the essential oils and authentic aroma that make Indian cooking extraordinary.',
    benefits: ['No Preservatives', 'Anti-inflammatory Properties', 'Authentic Aroma', 'Hand Blended', 'Farm Fresh Spices'],
    uses: 'Perfect for curries, rice dishes, marinades, dals, vegetables, and street food recipes.',
    weight: ['100g', '200g', '500g'],
  },
  {
    name: 'Wood Pressed Oils',
    shortName: 'Oils',
    tag: 'Cold Pressed',
    emoji: '🫙',
    tagColor: '#e8f5e9',
    img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=700&q=80',
    desc: 'Extracted using traditional wooden Ghani (oil press) at slow speeds without any heat or chemicals. This cold-press method preserves natural vitamins, fatty acids, and the distinctive nutty aroma of each oil.',
    benefits: ['Cold Pressed', 'Rich in Vitamins', 'No Chemical Extraction', 'High Smoke Point', 'Deep Authentic Flavour'],
    uses: 'Ideal for cooking, tempering, salad dressings, hair care, and traditional Ayurvedic recipes.',
    weight: ['250ml', '500ml', '1L'],
  },
]

export default function Products() {
  return (
    <>
      <Head>
        <title>Products – PURE ORIGINS | Natural Foods</title>
        <meta name="description" content="Shop jaggery powder, Indian masalas, and wood pressed oils from PURE ORIGINS — 100% natural and farm sourced." />
      </Head>

      <Layout>
        {/* Page hero */}
        <section className="pt-36 pb-16 bg-brand-cream relative overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-brand-green/5 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-5 lg:px-10 text-center relative z-10">
            <p className="section-label mb-3">Our Products</p>
            <h1 className="section-heading text-5xl md:text-6xl mb-5">
              Farm-Fresh.<br />
              <span style={{ color: '#2E7D32' }}>Always Pure.</span>
            </h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Every product is sourced from verified Indian farms and processed using traditional methods that honour natural goodness.
            </p>
          </div>
        </section>

        {/* Product cards */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 space-y-24">
            {PRODUCTS.map((p, i) => (
              <div key={p.name} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center reveal ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Image */}
                <div className={`relative h-80 lg:h-[460px] ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl">
                    <Image src={p.img} alt={p.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  <div className="absolute -bottom-5 left-6 bg-white rounded-2xl px-5 py-3 shadow-lg flex items-center gap-3">
                    <span className="text-2xl">{p.emoji}</span>
                    <span className="font-bold text-brand-dark text-sm" style={{ fontFamily: 'Manrope, sans-serif' }}>{p.tag}</span>
                  </div>
                </div>

                {/* Content */}
                <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                  <div className="inline-block bg-brand-light text-brand-dark text-xs font-bold tracking-widest uppercase rounded-full px-3 py-1 mb-4"
                    style={{ fontFamily: 'Manrope, sans-serif' }}>
                    {p.shortName}
                  </div>
                  <h2 className="section-heading text-4xl md:text-5xl mb-4">{p.name}</h2>
                  <p className="text-gray-500 leading-relaxed mb-7" style={{ fontFamily: 'Poppins, sans-serif' }}>{p.desc}</p>

                  {/* Benefits */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {p.benefits.map(b => (
                      <span key={b} className="flex items-center gap-1.5 bg-brand-light rounded-full px-3 py-1.5 text-xs font-medium text-brand-dark"
                        style={{ fontFamily: 'Poppins, sans-serif' }}>
                        <span className="text-brand-green">✓</span> {b}
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-7 italic" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    💡 {p.uses}
                  </p>

                  {/* Sizes */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {p.weight.map(w => (
                      <span key={w} className="border border-brand-mid text-brand-dark rounded-lg px-4 py-1.5 text-sm font-semibold"
                        style={{ fontFamily: 'Manrope, sans-serif' }}>
                        {w}
                      </span>
                    ))}
                  </div>

                  <Link href="/contact" className="btn-primary">
                    Enquire About This Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Promise strip */}
        <section className="bg-brand-dark py-14">
          <div className="max-w-6xl mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { icon: '🌿', label: '100% Natural' },
                { icon: '🚫', label: 'Zero Chemicals' },
                { icon: '🌾', label: 'Farm Sourced' },
                { icon: '🏆', label: 'Trusted Quality' },
              ].map(item => (
                <div key={item.label} className="text-white">
                  <div className="text-4xl mb-2">{item.icon}</div>
                  <div className="font-bold tracking-wide text-sm text-brand-green" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coming soon */}
        <section className="py-20 bg-brand-cream text-center">
          <div className="max-w-2xl mx-auto px-5">
            <p className="section-label mb-3">Future Products</p>
            <h2 className="section-heading text-3xl md:text-4xl mb-4">More Goodness Coming</h2>
            <p className="text-gray-500 mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>
              We're expanding our farm-sourced range. Stay tuned for more authentic, healthy foods from India's best farms.
            </p>
            <Link href="/contact" className="btn-primary">
              Stay Updated
            </Link>
          </div>
        </section>
      </Layout>
    </>
  )
}
