import { useState } from 'react'
import logo from '../assets/logo.png'
import { pages, whatsapp } from '../data'

export default function Header({ page }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-white text-[#14285c] shadow-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 md:px-6">
        <a href="#home" onClick={close} className="flex min-w-0 items-center gap-3">
          <img src={logo} alt="GDS logo" className="h-12" />
          <span className="text-sm font-bold leading-tight lg:text-base">
            Gawadar Diesel Service
            <span lang="ar" className="block text-xs font-normal text-slate-500 lg:text-sm">غوادر لخدمات الديزل</span>
          </span>
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Menu"
          className="cursor-pointer rounded-lg border-2 border-[#14285c] px-3 py-1 text-xl md:hidden"
        >
          {open ? '✕' : '☰'}
        </button>

        <nav className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 border-t border-slate-200 pt-2 font-semibold md:flex md:w-auto md:flex-row md:gap-6 md:border-0 md:pt-0 md:text-center md:text-sm`}>
          {Object.entries(pages).map(([key, [en, ar]]) => (
            <a
              key={key}
              href={`#${key}`}
              onClick={close}
              className={`flex justify-between border-b-2 py-2 md:block md:pb-1 md:pt-0 ${page === key ? 'border-yellow-400' : 'border-transparent hover:border-blue-600'}`}
            >
              {en}
              <span lang="ar" className="block font-normal text-slate-500 md:text-xs">{ar}</span>
            </a>
          ))}
          <a href={whatsapp} target="_blank" rel="noreferrer" onClick={close} className="mt-2 mb-1 rounded-full bg-yellow-400 px-5 py-3 text-center md:hidden">
            Book a service | <span lang="ar">احجز خدمة</span>
          </a>
        </nav>

        <a href={whatsapp} target="_blank" rel="noreferrer" className="hidden rounded-full bg-yellow-400 px-5 py-2 text-sm font-semibold lg:block">
          Book a service | <span lang="ar">احجز خدمة</span>
        </a>
      </div>
    </header>
  )
}