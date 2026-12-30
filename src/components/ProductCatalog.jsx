import { ProductCard } from './ProductCard'

export function ProductCatalog({ products }) {
  return (
    <section aria-labelledby="catalog-title">
      <div className="mb-6">
        <h2
          id="catalog-title"
          className="text-xl font-semibold tracking-tight text-slate-900"
        >
          Catálogo de productos
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Piezas diseñadas e impresas bajo demanda en distintos materiales.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
