'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Search, Menu, X, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useStore } from '@/lib/store-context'

interface HeaderProps {
  onSearch: (query: string) => void
  searchQuery: string
}

export function Header({ onSearch, searchQuery }: HeaderProps) {
  const { itemCount, isAuthenticated, user, logout } = useStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-16 w-16 animate-glow">
            <Image
              src="/images/logo.jpeg"
              alt="ForteCell Logo"
              fill
              className="rounded-full object-cover"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-primary">ForteCell</h1>
            <p className="text-xs text-muted-foreground">Atacado e Varejo</p>
          </div>
        </Link>

        <div className="hidden flex-1 max-w-md mx-8 md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar produtos..."
              className="pl-10 bg-secondary border-border"
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm text-muted-foreground">
                Olá, <span className="text-primary font-medium">{user?.name.split(' ')[0]}</span>
              </span>
              <Button variant="ghost" size="sm" onClick={logout}>
                Sair
              </Button>
            </div>
          ) : (
            <Link href="/login" className="hidden md:block">
              <Button variant="ghost" size="sm" className="gap-2">
                <User className="h-4 w-4" />
                Entrar
              </Button>
            </Link>
          )}

          <Link href="/carrinho">
            <Button variant="outline" size="icon" className="relative border-primary/50 hover:border-primary">
              <ShoppingCart className="h-5 w-5 text-primary" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </Button>
          </Link>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-background">
              <div className="flex flex-col gap-6 pt-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Buscar produtos..."
                    className="pl-10 bg-secondary"
                    value={searchQuery}
                    onChange={(e) => {
                      onSearch(e.target.value)
                      setMobileMenuOpen(false)
                    }}
                  />
                </div>
                
                {isAuthenticated ? (
                  <div className="flex flex-col gap-2">
                    <span className="text-sm text-muted-foreground">
                      Olá, <span className="text-primary font-medium">{user?.name}</span>
                    </span>
                    <Button variant="outline" onClick={() => { logout(); setMobileMenuOpen(false); }}>
                      Sair
                    </Button>
                  </div>
                ) : (
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full gap-2">
                      <User className="h-4 w-4" />
                      Entrar / Cadastrar
                    </Button>
                  </Link>
                )}

                <Link href="/carrinho" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="default" className="w-full gap-2">
                    <ShoppingCart className="h-4 w-4" />
                    Carrinho ({itemCount})
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
