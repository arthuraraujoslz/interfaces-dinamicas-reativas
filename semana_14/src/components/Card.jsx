function Card({ children, className = '' }) {
  return (
    <article className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/30 ${className}`}>
      {children}
    </article>
  )
}

export default Card
