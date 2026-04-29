'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Minus, Plus, Trash2, Tag, ShoppingBag, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useStore } from '@/lib/store-context'

export default function CarrinhoPage() {
  const router = useRouter()
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
    cartTotalWithDiscount,
    discount,
    coupon,
    applyCoupon,
    isAuthenticated,
  } = useStore()
  
  const [couponInput, setCouponInput] = useState('')
  const [couponError, setCouponError] = useState('')
  const [couponSuccess, setCouponSuccess] = useState(false)

  const handleApplyCoupon = () => {
    setCouponError('')
    setCouponSuccess(false)
    
    if (applyCoupon(couponInput)) {
      setCouponSuccess(true)
    } else {
      setCouponError('Cupom invalido')
    }
  }

  const handleCheckout = () => {
    if (!isAuthenticated) {
      router.push('/login?redirect=/checkout')
    } else {
      router.push('/checkout')
    }
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Link href="/">
            <Button variant="ghost" className="mb-8 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar a Loja
            </Button>
          </Link>
          
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <ShoppingBag className="h-24 w-24 text-muted-foreground/30" />
            <h2 className="mt-6 text-2xl font-bold text-foreground">
              Seu carrinho esta vazio
            </h2>
            <p className="mt-2 text-muted-foreground">
              Adicione produtos ao carrinho para continuar comprando
            </p>
            <Link href="/">
              <Button className="mt-6">
                Explorar Produtos
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Continuar Comprando
          </Button>
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="border-border/50 bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                  Carrinho de Compras
                  <Badge variant="secondary" className="ml-2">
                    {cart.length} {cart.length === 1 ? 'item' : 'itens'}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="divide-y divide-border/50">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {item.description}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <span className="font-bold text-primary">
                            R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-border/50 bg-card">
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Campo de Cupom */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Tag className="h-4 w-4 text-primary" />
                    Cupom de Desconto
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Digite o codigo do cupom"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="flex-1 uppercase"
                      disabled={!!coupon}
                    />
                    <Button 
                      variant="outline" 
                      onClick={handleApplyCoupon}
                      disabled={!!coupon || !couponInput}
                      className="border-primary/50 hover:border-primary"
                    >
                      Aplicar
                    </Button>
                  </div>
                </div>
                
                {couponError && (
                  <p className="text-sm text-destructive">{couponError}</p>
                )}
                
                {(couponSuccess || coupon) && (
                  <div className="flex items-center gap-2 rounded-lg bg-primary/10 p-3 border border-primary/30">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span className="text-sm text-primary font-medium">
                      Cupom {coupon.toUpperCase()} aplicado! -15% de desconto
                    </span>
                  </div>
                )}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">
                      R$ {cartTotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Desconto ({discount}%)</span>
                      <span className="text-primary">
                        -R$ {(cartTotal - cartTotalWithDiscount).toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  )}
                  
                  <Separator />
                  
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-primary">
                      R$ {cartTotalWithDiscount.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={handleCheckout}
                >
                  {isAuthenticated ? 'Finalizar Compra' : 'Entrar para Finalizar'}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
