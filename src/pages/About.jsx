import Title, { Ar } from '../components/Title'
import { address, addressAr, whatsapp } from '../data'
import photo from '../assets/services/truck-service.jpg'

const points = [
  ['Diesel work', 'أعمال الديزل', 'Engines and diesel injectors.', 'المحركات وبخاخات الديزل.'],
  ['Trucks and pickups', 'الشاحنات والبيك أب', 'Repairs, oil changes and truck service.', 'الإصلاحات وتغيير الزيت وخدمة الشاحنات.'],
  ['Easy booking', 'حجز سهل', 'Book on WhatsApp or call us.', 'احجز عبر واتساب أو اتصل بنا.'],
]

export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="text-lg">
          <Title en="About GDS" ar="من نحن" />
          <p className="mt-6">Gawadar Diesel Service is a vehicle workshop in {address}. We work on engines, diesel injectors, general repairs, oil changes and trucks.</p>
          <Ar className="mt-4">غوادر لخدمات الديزل ورشة للمركبات في {addressAr}. نعمل في المحركات وبخاخات الديزل والإصلاحات العامة وتغيير الزيت والشاحنات.</Ar>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-yellow-400 px-6 py-3 text-base font-semibold text-[#14285c] hover:bg-yellow-300">
            WhatsApp us | <span lang="ar">راسلنا</span>
          </a>
        </div>
        <img src={photo} alt="Trucks being serviced in a workshop" className="aspect-video w-full rounded-xl object-cover shadow-lg" />
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {points.map(([en, ar, text, textAr]) => (
          <div key={en} className="rounded-xl border-t-4 border-yellow-400 bg-white p-6 text-[#14285c] shadow-lg">
            <h3 className="text-xl font-bold">{en}</h3>
            <Ar className="font-semibold text-blue-600">{ar}</Ar>
            <p className="mt-3 text-slate-600">{text}</p>
            <Ar className="mt-1 text-slate-600">{textAr}</Ar>
          </div>
        ))}
      </div>
    </section>
  )
}