import { Ar } from '../components/Title'
import { services } from '../data'
import { details, photoFor, bookLink } from '../details'

export default function ServiceDetail({ name }) {
  const s = services[name]

  return (
    <section className="min-h-full bg-slate-100 px-6 py-12 text-[#14285c]">
      <div className="mx-auto max-w-4xl">
        <a href="#services" className="font-semibold text-blue-600 hover:underline">← All services</a>

        <article className="mt-4 overflow-hidden rounded-xl bg-white shadow-lg">
          {photoFor(name) && <img src={photoFor(name)} alt={name} className="aspect-video w-full object-cover" />}

          <div className="p-6 md:p-10">
            <h1 className="text-3xl font-bold md:text-4xl">{name}</h1>
            <Ar className="text-2xl font-semibold text-blue-600">{s.ar}</Ar>
            <p className="mt-4 text-lg text-slate-600">{s.en}</p>
            <Ar className="mt-2 text-lg text-slate-600">{s.info}</Ar>

            <ul className="mt-6 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">
              {(details[name] || []).map(([en, ar]) => (
                <li key={en} className="rounded-lg bg-slate-100 p-4">
                  <p className="font-semibold">✓ {en}</p>
                  <Ar className="text-slate-600">{ar}</Ar>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={bookLink(name)} target="_blank" rel="noreferrer" className="rounded-lg bg-[#14285c] px-6 py-3 font-semibold text-white hover:bg-blue-600">
                Book now | <span lang="ar">احجز الآن</span>
              </a>
              <a href="tel:+96895137196" className="rounded-lg border-2 border-[#14285c] px-6 py-3 font-semibold">
                Call | <span lang="ar">اتصل</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}