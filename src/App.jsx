import { Header } from './components/Header'
import { ProductCatalog } from './components/ProductCatalog'
import { products } from './data/products'

export function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <ProductCatalog products={products} />
      </main>
    </div>
  )
}

export default App
