export function ProductCard({ product }) {
  const {
    nombre,
    descripcionCorta,
    material,
    precio,
    categoria,
    disponible,
    imagenUrl,
  } = product

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={imagenUrl}
          alt={nombre}
          className={`h-full w-full object-cover ${
            disponible ? '' : 'opacity-65'
          }`}
        />
        {!disponible && (
          <span className="absolute top-3 right-3 rounded-full bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            Agotado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-700">
            {categoria}
          </span>
          <span className="rounded-md bg-sky-50 px-2 py-0.5 text-sky-700">
            {material}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-slate-900">{nombre}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
          {descripcionCorta}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-lg font-bold text-slate-900">
            S/{precio.toFixed(2)}
          </span>
          <span
            className={`text-xs font-semibold ${
              disponible ? 'text-emerald-700' : 'text-rose-600'
            }`}
          >
            {disponible ? 'Disponible' : 'Agotado'}
          </span>
        </div>
      </div>
    </article>
  )
}
