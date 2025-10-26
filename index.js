import Link from 'next/link'
import Head from 'next/head'\nimport Layout from '../../components/Layout'

export default function Home() {
  return (
    <Head>
  <title>SEA — Trabajos en Altura | Limpiezas técnicas en Catalunya</title>
  <meta name="description" content="Limpieza de tejados, canalones, fachadas, limpieza de cristales e impermeabilizaciones. Servicio en Barcelona, Girona, Tarragona y Lleida." />
  <meta property="og:title" content="SEA — Trabajos en Altura | Limpiezas técnicas en Catalunya" />
  <meta property="og:description" content="Limpieza de tejados, canalones, fachadas, limpieza de cristales e impermeabilizaciones. Servicio en Barcelona, Girona, Tarragona y Lleida." />
</Head>
\n      <Layout lang="es">
<div className="mb-6 h-56 overflow-hidden rounded">
  <img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80" alt="Teulades i manteniment" className="w-full h-full object-cover"/>
</div>
      <section className="mb-6">
        <h2 className="text-3xl font-bold mb-2">Trabajos en altura y limpiezas técnicas en toda Catalunya</h2>
        <p>SEA ofrece servicios profesionales: limpieza de tejados, canalones, fachadas, limpieza de cristales e impermeabilizaciones. Servicio en Barcelona, Girona, Tarragona y Lleida.</p>
        <div className="mt-4">
          <Link href="/es/services"><a className="bg-[#0b3d91] text-white px-4 py-2 rounded">Servicios</a></Link>
        </div>
      </section>
    </Layout>
  )
}
