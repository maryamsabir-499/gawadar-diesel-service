export function Ar({ children, className = '' }) {
  return <p dir="rtl" lang="ar" className={`text-left ${className}`}>{children}</p>
}

export default function Title({ en, ar }) {
  return (
    <>
      <h1 className="text-4xl font-bold italic">{en}</h1>
      <Ar className="mt-1 text-2xl font-bold text-yellow-400">{ar}</Ar>
    </>
  )
}