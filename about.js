import Head from 'next/head'\nimport Layout from '../../components/Layout'

export default function About(){
  return (
    <Head>
  <title>Nosotros — SEA</title>
  <meta name="description" content="Equipo con experiencia en trabajos en altura, priorizando la seguridad y la calidad." />
  <meta property="og:title" content="Nosotros — SEA" />
  <meta property="og:description" content="Equipo con experiencia en trabajos en altura, priorizando la seguridad y la calidad." />
</Head>
\n      <Layout lang="es">
      <h2 className="text-2xl font-bold mb-4">Nosotros</h2>
      <p>SEA es una empresa especializada en trabajos en altura con experiencia y prioridad en seguridad. Contamos con técnicos formados y equipos homologados para garantizar calidad y rapidez.</p>
    </Layout>
  )
}
