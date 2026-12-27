import Photo from './Photo.jsx'

// The navy title area at the top of each inner page. The photo reaches the edge of the screen.
export default function PageHeader({ title, image, children }) {
  return (
    <header className="relative bg-navy text-white print:bg-white print:text-ink">
      <div className="wrap flex items-end md:min-h-88 lg:min-h-104">
        <div className="py-12 md:w-1/2 md:py-14 md:pr-10 lg:py-18">
          <h1 className="font-serif text-[clamp(2.4rem,1.5rem+3.2vw,4.25rem)] leading-[1.04]">{title}</h1>
          {children && <div className="mt-5 max-w-xl text-lg text-[#c6d0de]">{children}</div>}
        </div>
      </div>
      <div className="relative overflow-hidden h-60 sm:h-72 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-1/2 print:hidden">
        <Photo name={image} decorative priority className="h-full" />
      </div>
    </header>
  )
}
