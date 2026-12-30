import { games } from '../data/games.js'
import GameCard from './GameCard.jsx'
import Section from './Section.jsx'

export default function GameGrid() {
  return (
    <Section id="releases" title="Релизы">
      <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {games.map((game) => <GameCard key={game.id} game={game} />)}
      </div>
    </Section>
  )
}
