import Head from 'next/head'\nimport Layout from '../../components/Layout'

export default function Gallery(){
  const images = ['https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1505691723518-36a2b9c1c31f?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1505691723518-36a2b9c1c31f?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1506812574058-fc75fa93fead?auto=format&fit=crop&w=1200&q=80']
  return (
    <Head>
  <title>Galería — SEA</title>
  <meta name="description" content="Galería de proyectos: tejados, fachadas, canalones, cristales y terrazas." />
  <meta property="og:title" content="Galería — SEA" />
  <meta property="og:description" content="Galería de proyectos: tejados, fachadas, canalones, cristales y terrazas." />
</Head>
\n      <Layout lang="es">
      <h2 className="text-2xl font-bold mb-4">Galería</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {images.map((src)=>(
          <div key={src} className="h-48 bg-gray-100 flex items-center justify-center border">
            <img loading="lazy" src={src} alt="" className="object-cover h-full w-full"/>
          </div>
        ))}
      </div>
    </Layout>
  )
}
