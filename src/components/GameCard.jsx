export default function GameCard({ game }) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-4 transition hover:border-violet-400 hover:shadow-lg hover:shadow-violet-900/40">
      <div className="grid aspect-video place-items-center rounded-xl bg-indigo-950 text-sm text-violet-300">Обложка 16:9</div>
      <p className="text-sm text-violet-300">{game.genre}, {game.year}</p>
      <h3 className="text-xl font-bold">{game.title}</h3>
      <p className="line-clamp-2 min-h-10 text-sm text-muted">{game.text}</p>
      <div className="mt-auto flex items-center justify-between">
        <span>★ {game.rating}</span>
        <button className="btn-secondary">Подробнее</button>
      </div>
    </article>
  )
}
