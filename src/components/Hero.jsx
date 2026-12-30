export default function Hero() {
  return (
    <section className="container-page grid items-center gap-8 py-8 md:grid-cols-2 md:py-16">
      <div>
        <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight">Игры, созданные вопреки шаблонам</h1>
        <p className="mt-5 text-muted">Подборка свежих независимых релизов от соло-разработчиков и небольших студий. Без лутбоксов — только геймплей, стиль и история.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#releases" className="btn-primary">Смотреть каталог</a>
          <a href="#requirements" className="btn-secondary">Системные требования</a>
        </div>
      </div>
      <div className="grid aspect-video place-items-center rounded-xl bg-indigo-950 text-violet-300">Арт 16:9</div>
    </section>
  )
}
