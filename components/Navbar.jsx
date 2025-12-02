import Link from 'next/link'
import Image from 'next/image'

// Simple navigation bar with SAFE logo and minimal layout.
export default function Navbar() {
  return (
    <nav className="border-b">
      <div className="container flex items-center justify-between py-4">
        {/* Brand: logo + name. Image is served from public/assets/images/logo.svg */}
        <Link href="/" className="flex items-center gap-3">
          <Image src="/assets/images/logo.svg" alt="SAFE logo" width={40} height={40} />
          <span className="text-xl font-bold">SAFE.</span>
        </Link>

        <div className="space-x-4 text-sm text-slate-600">
          <span>Shop</span>
          <span>About</span>
          <span>Contact</span>
        </div>
      </div>
    </nav>
  )
}
