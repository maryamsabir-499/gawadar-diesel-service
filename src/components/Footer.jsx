import { email } from '../data'
export default function Footer() {
  return (
    <footer className="border-t border-blue-900 px-6 py-6 text-center text-sm text-blue-300">
      <p className="font-semibold text-white">Gawadar Diesel Service</p>
      <p lang="ar">غوادر لخدمات الديزل</p>
      <p className="mt-2">
        <a href="tel:+96895137196" className="hover:text-white">+968 9513 7196</a>
        <p className="mt-1"><a href={`mailto:${email}`} className="hover:text-white">{email}</a></p>
      </p>
      <p className="mt-2">© {new Date().getFullYear()} Gawadar Diesel Service</p>
    </footer>
  )
}