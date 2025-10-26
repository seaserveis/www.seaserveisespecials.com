import { useState } from 'react'
import Head from 'next/head'\nimport Layout from '../../components/Layout'

export default function Contact(){
  const [status, setStatus] = useState(null)

  async function handleSubmit(e){
    e.preventDefault()
    setStatus('sending')
    const form = new FormData(e.target)
    const res = await fetch('/api/contact', {
      method: 'POST',
      body: form
    })
    if(res.ok){
      setStatus('ok')
      e.target.reset()
    } else {
      const data = await res.json()
      setStatus(data?.error || 'error')
    }
  }

  return (
    <Head>
  <title>Contacto — SEA</title>
  <meta name="description" content="Contacta con SEA para solicitar presupuesto en trabajos en altura y limpiezas técnicas." />
  <meta property="og:title" content="Contacto — SEA" />
  <meta property="og:description" content="Contacta con SEA para solicitar presupuesto en trabajos en altura y limpiezas técnicas." />
</Head>
\n      <Layout lang="es">
      <h2 className="text-2xl font-bold mb-4">Contacto</h2>

      <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
        <div><label className="block mb-1">Nombre</label><input name="name" required className="w-full border px-3 py-2" /></div>
        <div><label className="block mb-1">Email</label><input name="email" type="email" required className="w-full border px-3 py-2" /></div>
        <div><label className="block mb-1">Teléfono</label><input name="phone" className="w-full border px-3 py-2" /></div>
        <div><label className="block mb-1">Mensaje</label><textarea name="message" required className="w-full border px-3 py-2 h-32"></textarea></div>

        <button type="submit" className="bg-[#0b3d91] text-white px-4 py-2 rounded">Enviar</button>

        {status === 'sending' && <p>Enviando...</p>}
        {status === 'ok' && <p className="text-green-600">Mensaje enviado correctamente.</p>}
        {status && status !== 'sending' && status !== 'ok' && <p className="text-red-600">Error: {status}</p>}
      </form>
    </Layout>
  )
}
