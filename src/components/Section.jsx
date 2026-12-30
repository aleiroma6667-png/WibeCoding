export default function Section({ id, title, children }) {
  return (
    <section id={id} className="container-page py-8 md:py-12">
      <h2 className="mb-6 text-2xl font-bold md:text-3xl">{title}</h2>
      {children}
    </section>
  )
}
