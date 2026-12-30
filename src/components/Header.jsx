import { useState } from 'react'

const links = [['#releases', 'Релизы'], ['#requirements', 'Требования'], ['#review', 'Оставить отзыв']]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="border-b border-line">
      <div className="container-page flex flex-wrap items-center justify-between py-3">
        <a href="#" className="text-xl font-bold">IndieVault</a>
        <button className="btn-secondary md:hidden" aria-label="Меню" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <nav className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:pt-0`}>
          {links.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-violet-400" onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a href="#review" className="btn-primary hidden md:inline-flex">Предложить игру</a>
      </div>
    </header>
  )
}
