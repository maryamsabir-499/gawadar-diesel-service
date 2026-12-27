import workshop from '../assets/workshop.jpg'

export default function Hero() {
  return (
    <section className="relative flex min-h-[640px] items-center">
      <img
        src={workshop}
        alt="Mechanic working on an engine in a workshop"
        className="absolute inset-0 h-full w-full object-cover object-[75%_10%] md:object-[center_10%]"
      />
      <div className="absolute inset-0 bg-[#08245c]/75 md:bg-transparent md:bg-gradient-to-r md:from-[#08245c] md:via-[#08245c]/60 md:to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-6 text-white">
        <h1 className="max-w-xl text-4xl font-bold leading-tight md:text-6xl">Trucks and pickups, repaired right.</h1>
        <p dir="rtl" lang="ar" className="mt-3 w-fit text-xl">إصلاح الشاحنات والبيك أب بإتقان</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="https://wa.me/96895137196" className="rounded-full bg-yellow-400 px-6 py-3 font-semibold text-[#08245c]">Book on WhatsApp</a>
          <a href="tel:+96895137196" className="rounded-full border border-white px-6 py-3 font-semibold">Call +968 9513 7196</a>
        </div>
      </div>
    </section>
  )
}