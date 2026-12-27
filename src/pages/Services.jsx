import { Ar } from '../components/Title'
import { services, whatsapp } from '../data'
import { slug, photoFor, bookLink } from '../details'

export default function Services() {
  return (
    <section className="bg-slate-100 px-6 py-16 text-[#14285c]">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-4xl font-bold">Our Services</h2>
          <p lang="ar" className="mt-1 text-2xl font-bold text-blue-600">خدماتنا</p>
          <div className="mx-auto mt-3 h-1 w-20 bg-yellow-400" />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(services).map(([name, s], i) => (
            <article key={name} className="flex flex-col overflow-hidden rounded-xl border-t-4 border-blue-600 bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
              {photoFor(name) && (
                <a href={`#service/${slug(name)}`} className="-mx-6 -mt-6 mb-4 block">
                  <img src={photoFor(name)} alt={name} loading="lazy" className="aspect-video w-full object-cover" />
                </a>
              )}
              <span className="text-3xl font-bold text-yellow-500">0{i + 1}</span>
              <h3 className="mt-2 text-2xl font-bold">
                <a href={`#service/${slug(name)}`} className="hover:text-blue-600">{name}</a>
              </h3>
              <Ar className="text-lg font-semibold text-blue-600">{s.ar}</Ar>
              <p className="mt-3 text-slate-600">{s.en}</p>
              <Ar className="mt-2 text-slate-600">{s.info}</Ar>

              <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
                <a href={`#service/${slug(name)}`} className="flex items-center justify-center rounded-lg border-2 border-[#14285c] px-2 py-2 text-center text-sm font-semibold hover:bg-slate-100">
                  Details | <span lang="ar" className="ml-1">التفاصيل</span>
                </a>
                <a href={bookLink(name)} target="_blank" rel="noreferrer" className="flex items-center justify-center rounded-lg bg-[#14285c] px-2 py-2 text-center text-sm font-semibold text-white hover:bg-blue-600">
                  Book | <span lang="ar" className="ml-1">احجز</span>
                </a>
              </div>
            </article>
          ))}

          <a href={whatsapp} target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center rounded-xl bg-[#14285c] p-6 py-12 text-center text-white shadow-lg hover:bg-blue-700">
            <span className="text-2xl font-bold">Need help with your vehicle?</span>
            <span lang="ar" className="mt-2 text-xl">تحتاج مساعدة؟</span>
            <span className="mt-4 rounded bg-yellow-400 px-4 py-2 font-semibold text-[#14285c]">WhatsApp us</span>
          </a>
        </div>
      </div>
    </section>
  )
}