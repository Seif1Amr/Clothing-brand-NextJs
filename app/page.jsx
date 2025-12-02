import ProductCard from '../components/ProductCard'
import Link from 'next/link'

// Homepage: displays a responsive grid of product images 1.jpeg - 18.jpeg
export default function Home() {
  // Build an array of product ids (1..18)
  const products = Array.from({ length: 18 }, (_, i) => i + 1)

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-semibold">SAFE.</h1>
        <p className="text-sm text-slate-500">No login required — browse &amp; purchase</p>
      </div>

      {/* Responsive grid: 2 cols mobile, 3 sm, 4 md, 6 lg */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {products.map((id) => (
          // Link no longer requires a nested <a>; wrap the ProductCard directly
          <Link key={id} href={`/products/${id}`}>
            <ProductCard id={id} />
          </Link>
        ))}
      </div>
    </section>
  )
}
