const estilosPorVariante = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:outline-indigo-500',
  secondary: 'bg-slate-200 text-slate-900 hover:bg-slate-300 focus-visible:outline-slate-400 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
}

function Button({ children, variant = 'primary', className = '', ...props }) {
  const estiloVariante = estilosPorVariante[variant] ?? estilosPorVariante.primary

  return (
    <button
      className={`rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${estiloVariante} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
