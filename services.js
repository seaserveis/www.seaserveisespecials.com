import Head from 'next/head'\nimport Layout from '../../components/Layout'

export default function Services(){
  return (
    <Head>
  <title>Servicios — SEA</title>
  <meta name="description" content="Limpieza y mantenimiento de canalones, limpiezas en altura, limpieza de cristales, rehabilitación y pintura de fachadas, impermeabilizaciones y trabajos verticales IRATA." />
  <meta property="og:title" content="Servicios — SEA" />
  <meta property="og:description" content="Limpieza y mantenimiento de canalones, limpiezas en altura, limpieza de cristales, rehabilitación y pintura de fachadas, impermeabilizaciones y trabajos verticales IRATA." />
</Head>
\n      <Layout lang="es">
      <h2 className="text-2xl font-bold mb-4">Servicios</h2>

      <section className="mb-6">
        <h3 className="font-semibold">Limpieza y mantenimiento de canalones</h3>
        <p>La limpieza periódica de los canalones evita atascos que pueden provocar filtraciones, humedades y daños estructurales. Realizamos retirada de obstáculos, desinfección y comprobación de bajantes.</p>
      </section>

      <section className="mb-6">
        <h3 className="font-semibold">Limpiezas técnicas en altura</h3>
        <p>Trabajamos en zonas de difícil acceso con equipos especializados y medidas de seguridad estrictas para industrias, naves y edificios.</p>
      </section>

      <section className="mb-6">
        <h3 className="font-semibold">Limpieza de cristales en edificios</h3>
        <p>Limpiamos fachadas y cristales sin necesidad de andamios mediante técnicas de acceso por cuerda o plataformas.</p>
      </section>

      <section className="mb-6">
        <h3 className="font-semibold">Rehabilitación y pintura de fachadas y patios de luces</h3>
        <p>Reparaciones puntuales, saneamiento, imprimaciones y pinturas técnicas para alargar la vida de la fachada.</p>
      </section>

      <section className="mb-6">
        <h3 className="font-semibold">Impermeabilización de terrazas</h3>
        <p>Aplicación de membranas y sistemas de impermeabilización para evitar filtraciones y humedades interiores.</p>
      </section>

      <section>
        <h3 className="font-semibold">Trabajos verticales y acceso por cuerda (IRATA)</h3>
        <p>Equipo cualificado con certificación IRATA para intervenciones seguras y rápidas en altura.</p>
      </section>
    </Layout>
  )
}
