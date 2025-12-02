import '../styles/globals.css'
import Navbar from '../components/Navbar'

// Root layout for the App Router. Exports a component that wraps all pages.
export const metadata = {
  title: 'SAFE. — Clothing',
  description: 'SAFE. clothing — minimal, durable, timeless pieces.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container py-8">{children}</main>
      </body>
    </html>
  )
}
