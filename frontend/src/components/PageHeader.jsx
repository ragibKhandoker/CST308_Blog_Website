import Photo from './Photo.jsx'

// The navy title area at the top of each inner page.
export default function PageHeader({ title, image, children }) {
  return (
    <header className="bg-navy text-white print:bg-white print:text-ink">
      <div className="wrap grid items-end gap-x-14 gap-y-8 pt-12 md:grid-cols-[1.25fr_1fr] md:pt-0">
        <div className="md:py-16 lg:py-20">
          <h1 className="font-serif text-[clamp(2.25rem,1.6rem+2.4vw,3.6rem)] leading-[1.08]">{title}</h1>
          {children && <div className="mt-5 max-w-xl text-lg text-[#c6d0de]">{children}</div>}
        </div>
        <Photo name={image} decorative priority className="h-52 md:h-full md:max-h-88 md:min-h-64 print:hidden" />
      </div>
    </header>
  )
}
