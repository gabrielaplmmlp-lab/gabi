'use client'

import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { useStore } from '@/lib/store-context'
import { Header } from '@/components/header'
import { HeroBanner } from '@/components/hero-banner'
import { CategoryFilter } from '@/components/category-filter'
import { ProductGrid } from '@/components/product-grid'
import { Footer } from '@/components/footer'
import { Input } from '@/components/ui/input'
import { products } from '@/lib/products'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesCategory =
        selectedCategory === 'Todos' || product.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <div className="min-h-screen flex flex-col">
      <Header onSearch={setSearchQuery} searchQuery={searchQuery} />
      <HeroBanner />
      
      {/* Barra de Pesquisa na Tela Inicial */}
      <div className="container mx-auto px-4 py-6">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar produtos por nome ou descricao..."
            className="pl-12 py-6 text-lg bg-secondary border-border/50 focus:border-primary rounded-xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      
      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <main className="container mx-auto flex-1 px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">
            {selectedCategory === 'Todos' ? 'Todos os Produtos' : selectedCategory}
          </h2>
          <span className="text-sm text-muted-foreground">
            {filteredProducts.length} produto(s) encontrado(s)
          </span>
        </div>
        <ProductGrid products={filteredProducts} />
      </main>
      <Footer />
    </div>
  )
}
