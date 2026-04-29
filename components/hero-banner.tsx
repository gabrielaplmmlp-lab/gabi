'use client'

import Image from 'next/image'
import { Badge } from '@/components/ui/badge'

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/20 to-background py-12 md:py-20">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      </div>
      
      <div className="container relative mx-auto px-4">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="flex-1 text-center md:text-left">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              Atacado e Varejo
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              <span className="text-primary">ForteCell</span>
              <br />
              <span className="text-balance">Os Melhores Preços em Celulares e Acessórios</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground text-pretty">
              Qualidade e economia em um só lugar. Confira nossa seleção de smartphones, 
              capinhas, películas e muito mais!
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <Badge variant="outline" className="border-primary/50 px-4 py-2 text-sm">
                Frete Grátis acima de R$200
              </Badge>
              <Badge variant="outline" className="border-primary/50 px-4 py-2 text-sm">
                Cupom: FORTECELLSG = 15% OFF
              </Badge>
            </div>
          </div>
          
          <div className="relative flex-shrink-0">
            <div className="relative h-64 w-64 md:h-80 md:w-80 animate-float">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-transparent blur-2xl" />
              <Image
                src="/images/logo.jpeg"
                alt="ForteCell - Leão"
                fill
                className="animate-glow rounded-2xl object-cover shadow-2xl shadow-primary/30"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
