import Link from 'next/link'

export default function Layout({ children, lang='ca' }) {
  const otherLang = lang === 'ca' ? '/es' : '/'
  const flag = '🏴' // Catalonia flag placeholder; browsers don't have official emoji for Catalonia. We show 'CAT' label.
  // We'll render "CAT" with emoji — actual 🇦🇩 not available for Catalonia; keep simple.
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-[#0b3d91] text-white p-4">
        <div className="container flex items-center justify-between">
          <h1 className="text-xl font-bold">SEA — Serveis Especials en Altura</h1>
          <nav className="flex items-center gap-4">
            <Link href={lang === 'ca' ? '/' : '/es'}><a className="hover:underline">{lang === 'ca' ? 'Inici' : 'Inicio'}</a></Link>
            <Link href={lang === 'ca' ? '/services' : '/es/services'}><a className="hover:underline">{lang === 'ca' ? 'Serveis' : 'Servicios'}</a></Link>
            <Link href={lang === 'ca' ? '/gallery' : '/es/gallery'}><a className="hover:underline">{lang === 'ca' ? 'Galeria' : 'Galería'}</a></Link>
            <Link href={lang === 'ca' ? '/about' : '/es/about'}><a className="hover:underline">{lang === 'ca' ? 'Nosaltres' : 'Nosotros'}</a></Link>
            <Link href={lang === 'ca' ? '/contact' : '/es/contact'}><a className="hover:underline">{lang === 'ca' ? 'Contacte' : 'Contacto'}</a></Link>
            <Link href={otherLang}><a className="ml-4 px-2 py-1 bg-white text-[#0b3d91] rounded flex items-center gap-2">
              <span aria-hidden="true">🇪🇸</span>
              <span className="text-sm">{lang === 'ca' ? 'CAT' : 'ES'}</span>
            </a></Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 container p-6">
        {children}
      </main>

      <footer className="bg-gray-100 p-6 text-center">
        © {new Date().getFullYear()} SEA — Serveis Especials en Altura
      </footer>
    </div>
  )
}
