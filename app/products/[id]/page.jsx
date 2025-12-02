import Image from 'next/image'
import Link from 'next/link'

// Product details template page. Replace placeholder content later with real product data.
export default function ProductPage({ params }) {
  const { id } = params

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        {/* Use Link without nested <a> to avoid runtime error in Next.js */}
        <Link href="/" className="text-sm text-slate-500">← Back to shop</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Large product image (served from public/assets/images) */}
        <div className="w-full rounded overflow-hidden bg-slate-50">
          <Image
            src={`/assets/images/${id}.jpeg`}
            alt={`OverSize Shirt ${id}`}
            width={1200}
            height={1200}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Placeholder details */}
        <div>
          {/* Use the same product name for all products per request */}
          <h2 className="text-2xl font-semibold mb-2">OverSize Shirt</h2>
          <p className="text-lg text-slate-700 mb-4">$99.00</p>
          <p className="text-slate-600 mb-6">
            This is a product details template. Add dynamic product info later (description,
            materials, sizes, etc.).
          </p>

          <button className="px-4 py-2 bg-black text-white rounded">Add to cart</button>
        </div>
      </div>
    </div>
  )
}
