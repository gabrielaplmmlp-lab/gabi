'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, User, Phone, MapPin, Edit2, Check, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { useStore } from '@/lib/store-context'

export default function CheckoutPage() {
  const router = useRouter()
  const { 
    cart, 
    cartTotal, 
    cartTotalWithDiscount, 
    discount, 
    coupon,
    isAuthenticated, 
    user,
    customerInfo,
    setCustomerInfo 
  } = useStore()
  
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login?redirect=/checkout')
      return
    }
    
    if (cart.length === 0) {
      router.push('/carrinho')
      return
    }

    if (user) {
      setName(user.name)
      setPhone(user.phone)
      setAddress(user.address)
    }
  }, [isAuthenticated, cart.length, router, user])

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 2) return numbers
    if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`
  }

  const handleSaveInfo = () => {
    setError('')
    
    if (!name || !phone || !address) {
      setError('Preencha todos os campos')
      return
    }
    
    setCustomerInfo({ name, phone, address })
    setIsEditing(false)
  }

  const handleSendToWhatsApp = () => {
    if (!name || !phone || !address) {
      setIsEditing(true)
      setError('Preencha seus dados antes de continuar')
      return
    }
    
    setCustomerInfo({ name, phone, address })
    
    // Monta a mensagem do pedido
    const itemsText = cart.map(item => 
      `- ${item.name} (Qtd: ${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}`
    ).join('\n')
    
    let message = `*NOVO PEDIDO - FORTECELL*\n\n`
    message += `*Cliente:* ${name}\n`
    message += `*Telefone:* ${phone}\n`
    message += `*Endereço:* ${address}\n\n`
    message += `*ITENS DO PEDIDO:*\n${itemsText}\n\n`
    message += `*Subtotal:* R$ ${cartTotal.toFixed(2).replace('.', ',')}\n`
    
    if (discount > 0) {
      message += `*Cupom (${coupon.toUpperCase()}):* -${discount}%\n`
      message += `*Desconto:* -R$ ${(cartTotal - cartTotalWithDiscount).toFixed(2).replace('.', ',')}\n`
    }
    
    message += `\n*TOTAL: R$ ${cartTotalWithDiscount.toFixed(2).replace('.', ',')}*`
    
    // Número do WhatsApp da ForteCell
    const whatsappNumber = '5521978818879'
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
    
    window.open(whatsappUrl, '_blank')
  }

  if (!isAuthenticated || cart.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
          <p className="mt-4 text-muted-foreground">Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Link href="/carrinho">
          <Button variant="ghost" className="mb-8 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Voltar ao Carrinho
          </Button>
        </Link>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground">Finalizar Compra</h1>
          <p className="mt-2 text-muted-foreground">
            Confirme seus dados antes de prosseguir para o pagamento
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <Card className="border-border/50 bg-card">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Dados de Entrega
                </CardTitle>
                {!isEditing && (
                  <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
                    <Edit2 className="h-4 w-4 mr-2" />
                    Editar
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <form onSubmit={(e) => { e.preventDefault(); handleSaveInfo(); }}>
                    <FieldGroup>
                      <Field>
                        <FieldLabel>Nome Completo</FieldLabel>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="text"
                            placeholder="Seu nome"
                            className="pl-10"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </div>
                      </Field>

                      <Field>
                        <FieldLabel>Telefone (WhatsApp)</FieldLabel>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="tel"
                            placeholder="(21) 99999-9999"
                            className="pl-10"
                            value={phone}
                            onChange={(e) => setPhone(formatPhone(e.target.value))}
                            maxLength={15}
                          />
                        </div>
                      </Field>

                      <Field>
                        <FieldLabel>Endereço de Entrega</FieldLabel>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            type="text"
                            placeholder="Rua, número, bairro, cidade"
                            className="pl-10"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                          />
                        </div>
                      </Field>
                    </FieldGroup>

                    {error && (
                      <p className="mt-4 text-sm text-destructive">{error}</p>
                    )}

                    <div className="mt-6 flex gap-2">
                      <Button type="submit" className="flex-1">
                        <Check className="h-4 w-4 mr-2" />
                        Salvar
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setIsEditing(false)}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <User className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Nome</p>
                        <p className="font-medium text-foreground">{name || 'Não informado'}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Telefone</p>
                        <p className="font-medium text-foreground">{phone || 'Não informado'}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Endereço</p>
                        <p className="font-medium text-foreground">{address || 'Não informado'}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                  Itens do Pedido
                </CardTitle>
              </CardHeader>
              <CardContent className="divide-y divide-border/50">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 justify-between">
                      <div>
                        <h4 className="font-medium text-foreground line-clamp-1">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">Qtd: {item.quantity}</p>
                      </div>
                      <span className="font-semibold text-primary">
                        R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="sticky top-24 border-border/50 bg-card">
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal ({cart.length} itens)</span>
                    <span className="text-foreground">
                      R$ {cartTotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Desconto ({coupon.toUpperCase()}) -{discount}%
                      </span>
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

                <Badge variant="outline" className="w-full justify-center py-2 border-green-500/50 text-green-500">
                  Finalize pelo WhatsApp
                </Badge>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700" 
                  size="lg"
                  onClick={handleSendToWhatsApp}
                >
                  <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Enviar Pedido pelo WhatsApp
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}


