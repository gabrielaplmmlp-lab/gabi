'use client'

import { ProductCard } from './product-card'
import { Product } from '@/lib/types'
import { Package } from 'lucide-react'

interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Package className="h-16 w-16 text-muted-foreground/50" />
        <h3 className="mt-4 text-xl font-semibold text-foreground">
          Nenhum produto encontrado
        </h3>
        <p className="mt-2 text-muted-foreground">
          Tente buscar por outro termo ou selecione outra categoria
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
