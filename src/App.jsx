import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import GameGrid from './components/GameGrid.jsx'
import Section from './components/Section.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <GameGrid />
        <Section id="requirements" title="Системные требования">
          <p className="text-muted">Здесь будет адаптивная таблица.</p>
        </Section>
        <Section id="review" title="Оставить отзыв">
          <p className="text-muted">Здесь будет форма с валидацией.</p>
        </Section>
      </main>
      <Footer />
    </>
  )
}
