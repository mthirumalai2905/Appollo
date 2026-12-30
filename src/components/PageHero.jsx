// The opening of every Appollo page: a large title, a short lead, and room for what comes next.
export default function PageHero({ title, lead, children }) {
  return (
    <section className="page-hero" data-theme="light">
      <div className="container">
        <h1>{title}</h1>
        <div>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}
