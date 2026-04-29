'use client'

import { useState, Suspense } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowLeft, Eye, EyeOff, User, Mail, Phone, MapPin, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { useStore } from '@/lib/store-context'

function LoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect') || '/'
  const { login, register } = useStore()
  
  const [showPassword, setShowPassword] = useState(false)
  const [activeTab, setActiveTab] = useState('login')
  
  // Login state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  
  // Register state
  const [registerName, setRegisterName] = useState('')
  const [registerEmail, setRegisterEmail] = useState('')
  const [registerPhone, setRegisterPhone] = useState('')
  const [registerAddress, setRegisterAddress] = useState('')
  const [registerPassword, setRegisterPassword] = useState('')
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('')
  const [registerError, setRegisterError] = useState('')

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 2) return numbers
    if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    
    if (!loginEmail || !loginPassword) {
      setLoginError('Preencha todos os campos')
      return
    }
    
    if (login(loginEmail, loginPassword)) {
      router.push(redirect)
    } else {
      setLoginError('Email ou senha incorretos')
    }
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setRegisterError('')
    
    if (!registerName || !registerEmail || !registerPhone || !registerAddress || !registerPassword) {
      setRegisterError('Preencha todos os campos')
      return
    }
    
    if (registerPassword !== registerConfirmPassword) {
      setRegisterError('As senhas não coincidem')
      return
    }
    
    if (registerPassword.length < 6) {
      setRegisterError('A senha deve ter pelo menos 6 caracteres')
      return
    }
    
    if (register(registerEmail, registerPassword, registerName, registerPhone, registerAddress)) {
      router.push(redirect)
    } else {
      setRegisterError('Este email já está cadastrado')
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="container mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Voltar à Loja
          </Button>
        </Link>

        <div className="mx-auto max-w-md">
          <div className="mb-8 flex flex-col items-center">
            <div className="relative h-24 w-24 animate-glow">
              <Image
                src="/images/logo.jpeg"
                alt="ForteCell Logo"
                fill
                className="rounded-full object-cover"
              />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-primary">ForteCell</h1>
            <p className="text-sm text-muted-foreground">Atacado e Varejo</p>
          </div>

          <Card className="border-border/50 bg-card">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <CardHeader>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Entrar</TabsTrigger>
                  <TabsTrigger value="register">Criar Conta</TabsTrigger>
                </TabsList>
              </CardHeader>
              
              <CardContent>
                <TabsContent value="login" className="mt-0">
                  <form onSubmit={handleLogin}>
                    <FieldGroup>
                      <Field>
                        <FieldLabel>Email</FieldLabel>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="email"
                            placeholder="seu@email.com"
                            className="pl-10"
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                          />
                        </div>
                      </Field>
                      
                      <Field>
                        <FieldLabel>Senha</FieldLabel>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Sua senha"
                            className="pl-10 pr-10"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <Eye className="h-4 w-4 text-muted-foreground" />
                            )}
                          </Button>
                        </div>
                      </Field>
                    </FieldGroup>

                    {loginError && (
                      <p className="mt-4 text-sm text-destructive">{loginError}</p>
                    )}

                    <Button type="submit" className="mt-6 w-full">
                      Entrar
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="register" className="mt-0">
                  <form onSubmit={handleRegister}>
                    <FieldGroup>
                      <Field>
                        <FieldLabel>Nome Completo</FieldLabel>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="text"
                            placeholder="Seu nome"
                            className="pl-10"
                            value={registerName}
                            onChange={(e) => setRegisterName(e.target.value)}
                          />
                        </div>
                      </Field>

                      <Field>
                        <FieldLabel>Email</FieldLabel>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="email"
                            placeholder="seu@email.com"
                            className="pl-10"
                            value={registerEmail}
                            onChange={(e) => setRegisterEmail(e.target.value)}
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
                            value={registerPhone}
                            onChange={(e) => setRegisterPhone(formatPhone(e.target.value))}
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
                            value={registerAddress}
                            onChange={(e) => setRegisterAddress(e.target.value)}
                          />
                        </div>
                      </Field>

                      <Field>
                        <FieldLabel>Senha</FieldLabel>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Mínimo 6 caracteres"
                            className="pl-10 pr-10"
                            value={registerPassword}
                            onChange={(e) => setRegisterPassword(e.target.value)}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <Eye className="h-4 w-4 text-muted-foreground" />
                            )}
                          </Button>
                        </div>
                      </Field>

                      <Field>
                        <FieldLabel>Confirmar Senha</FieldLabel>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Repita a senha"
                            className="pl-10"
                            value={registerConfirmPassword}
                            onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                          />
                        </div>
                      </Field>
                    </FieldGroup>

                    {registerError && (
                      <p className="mt-4 text-sm text-destructive">{registerError}</p>
                    )}

                    <Button type="submit" className="mt-6 w-full">
                      Criar Conta
                    </Button>
                  </form>
                </TabsContent>
              </CardContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <LoginContent />
    </Suspense>
  )
}
