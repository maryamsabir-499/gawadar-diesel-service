import Title, { Ar } from '../components/Title'
import { whatsapp, map, address, addressAr, email } from '../data'

// Google Maps > Share > Embed a map > Copy HTML, then paste only the src="..." link here
const mapEmbed = ''

export default function Contact() {
  return (
    <section className={`mx-auto grid gap-10 px-6 py-16 ${mapEmbed ? 'max-w-6xl items-center lg:grid-cols-2' : 'max-w-3xl'}`}>
      <div>
        <Title en="Visit the workshop" ar="زوروا الورشة" />
        <p className="mt-6 text-lg">{address}</p>
        <Ar className="text-lg">{addressAr}</Ar>
        <p className="mt-4 text-3xl font-bold">+968 9513 7196</p>
        <p className="mt-2 text-lg"><a href={`mailto:${email}`} className="hover:underline">✉️ {email}</a></p>
        <div className="mt-5 flex flex-col gap-3 text-center sm:flex-row sm:flex-wrap">
          <a href="tel:+96895137196" className="rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-500">Call now | <span lang="ar">اتصل الآن</span></a>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-lg bg-green-700 px-4 py-3 font-semibold text-white hover:bg-green-600">WhatsApp | <span lang="ar">واتساب</span></a>
          <a href={map} target="_blank" rel="noreferrer" className="rounded-lg bg-yellow-400 px-4 py-3 font-semibold text-[#14285c] hover:bg-yellow-300">Get directions | <span lang="ar">الخريطة</span></a>
        </div>
      </div>

      {mapEmbed && (
        <iframe
          src={mapEmbed}
          title="Gawadar Diesel Service location"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-[380px] w-full rounded-xl border-0 shadow-lg"
        />
      )}
    </section>
  )
}