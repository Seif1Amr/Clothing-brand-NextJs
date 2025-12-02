import Image from 'next/image'

// Reusable product card component. Expects image files to be at /public/assets/images/1.jpeg etc.
export default function ProductCard({ id }) {
  return (
    <div className="bg-white rounded overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="w-full h-40 relative">
        {/* Image served from `public/assets/images/{id}.jpeg` and fills the card */}
        <Image
          src={`/assets/images/${id}.jpeg`}
          alt={`OverSize Shirt ${id}`}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-3">
        {/* All product names are the same as requested */}
        <h3 className="text-sm font-medium">OverSize Shirt</h3>
        <p className="text-xs text-slate-500">$99</p>
      </div>
    </div>
  )
}
