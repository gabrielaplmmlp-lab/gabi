'use client'

import Image from 'next/image'
import { Phone, MapPin, Clock } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-secondary/30 py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3">
              <div className="relative h-16 w-16">
                <Image
                  src="/images/logo.jpeg"
                  alt="ForteCell Logo"
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary">ForteCell</h3>
                <p className="text-sm text-muted-foreground">Atacado e Varejo</p>
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground md:text-left">
              Sua loja de confiança para celulares e acessórios com os melhores preços do mercado.
            </p>
          </div>

          <div className="text-center md:text-left">
            <h4 className="mb-4 font-semibold text-foreground">Contato</h4>
            <div className="flex flex-col gap-3">
              <a 
                href="https://wa.me/5521978818879" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors md:justify-start"
              >
                <Phone className="h-4 w-4" />
                (21) 97881-8879
              </a>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground md:justify-start">
                <MapPin className="h-4 w-4" />
                São Gonçalo - RJ
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground md:justify-start">
                <Clock className="h-4 w-4" />
                Seg - Sáb: 9h às 18h
              </div>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h4 className="mb-4 font-semibold text-foreground">Pagamento</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <p>Aceitamos PIX</p>
              <p className="text-primary font-medium">Cupom: FORTECELLSG = 15% OFF</p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border/50 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ForteCell. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
